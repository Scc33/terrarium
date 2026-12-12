/** Shared derived quantities used by several steps. Pure reads, no mutation. */

import {
  CAPITAL_ELASTICITY,
  EXPORT_BASE_SHARE,
  FX_PARITY_PASSTHROUGH,
  IMPORT_BASE_SHARE,
  LABOR_ELASTICITY,
  LABOR_SOURCE,
  MORT_BASE_ANNUAL,
  OVERQUALIFIED_HIRING_PREFERENCE,
  PARTICIPATION,
  SCHOOLING_LABOR_WITHDRAWAL,
  TECH_EXPOSURE,
} from '../constants'
import {
  AGE_BANDS,
  COHORT_IDS,
  SECTOR_IDS,
  WORKING_BANDS,
  type CohortId,
  type Sector,
  type SectorId,
  type TrueState,
} from '../state/schema'
import { allocateStaffing } from './staffing'
import { statuteForce } from './derived/governance'

export * from './derived/governance'
export * from './derived/households'

/**
 * Period life expectancy at birth implied by an annual mortality schedule.
 *
 * Each entry covers one five-year age band; the final 80+ band is open-ended.
 * We integrate survival quarter by quarter because those are the hazards the
 * demography step actually applies. This is a synthetic cohort under TODAY'S
 * rates, not the average age at death in the current (possibly old) population.
 */
export function periodLifeExpectancy(annualMortality: readonly number[]): number {
  if (annualMortality.length !== AGE_BANDS) {
    throw new RangeError(`life table needs ${AGE_BANDS} age bands`)
  }

  let survivors = 1
  let personYears = 0
  // A band is 5 years of 4 quarters each, and each quarter contributes 1/4
  // (0.25) of a person-year below — both are the band width, not an
  // independent tunable, hence the disable comments rather than a name.
  for (let band = 0; band < AGE_BANDS - 1; band++) {
    const quarterlyHazard = annualMortality[band] / 4
    if (!Number.isFinite(quarterlyHazard) || quarterlyHazard < 0 || quarterlyHazard > 1) {
      throw new RangeError('annual mortality must be finite and between 0 and 4')
    }
    // eslint-disable-next-line @typescript-eslint/no-magic-numbers -- see above
    for (let quarter = 0; quarter < 20; quarter++) {
      // eslint-disable-next-line @typescript-eslint/no-magic-numbers -- see above
      personYears += 0.25 * survivors
      survivors *= 1 - quarterlyHazard
    }
  }

  const terminalHazard = annualMortality[AGE_BANDS - 1] / 4
  if (!Number.isFinite(terminalHazard) || terminalHazard <= 0 || terminalHazard > 1) {
    throw new RangeError('the open-ended age band needs positive annual mortality at most 4')
  }
  // eslint-disable-next-line @typescript-eslint/no-magic-numbers -- see above
  return personYears + (0.25 * survivors) / terminalHazard
}

/** Current period life expectancy, using the same age hazards as demography. */
export function lifeExpectancyAtBirth(state: TrueState): number {
  return periodLifeExpectancy(
    MORT_BASE_ANNUAL.map((annualMortality) => annualMortality * state.demography.mortalityIndex),
  )
}

export function potentialOutput(s: Sector): number {
  return s.tfp * Math.pow(Math.max(s.capital, 1e-9), CAPITAL_ELASTICITY) * Math.pow(Math.max(s.employment, 1e-9), LABOR_ELASTICITY)
}

/**
 * Real value added by industry, at base prices — GDP read down the production
 * side. A column of the I/O table sums to the intermediate input each unit of
 * that industry's gross output consumes, so `1 − Σᵢ coeff[i][j]` is the
 * industry's technical value-added ratio and this vector sums to
 * `flows.realGdp` EXACTLY, by the same arithmetic `production` uses for the
 * headline.
 *
 * Base prices, not current, and that is the whole reason it is worth
 * publishing: a commodity boom raises energy's share of nominal output without
 * anybody producing more energy, and the question a player asks of this figure
 * ("am I industrializing?") is about volumes. The coefficients are technical
 * constants, so nothing here depends on which step last moved a price —
 * `statistics` recomputes the same number `production` did.
 */
export function sectorValueAdded(state: TrueState): Record<SectorId, number> {
  const out = {} as Record<SectorId, number>
  for (let j = 0; j < SECTOR_IDS.length; j++) {
    const sid = SECTOR_IDS[j]
    let intermediate = 0
    for (let i = 0; i < SECTOR_IDS.length; i++) intermediate += state.io.coeff[i][j]
    out[sid] = state.sectors[j].output * (1 - intermediate)
  }
  return out
}

/** How much of the currently reachable world technique is operating at home.
 * Each sector is compared with its own exposure-adjusted frontier, then
 * weighted by current output. Unlike a 1946-base productivity index this can
 * fall while domestic technique still rises: that means the world frontier
 * is pulling away, which is precisely the development fact the player needs
 * the technology instrument to reveal. */
export function technologyAttainment(state: TrueState): number {
  let weighted = 0
  let weightSum = 0
  for (const sector of state.sectors) {
    const target = Math.pow(state.tech.frontier, TECH_EXPOSURE[sector.id])
    const weight = Math.max(0, sector.output)
    weighted += weight * (state.tech.attained[sector.id] / Math.max(target, 1e-9))
    weightSum += weight
  }
  if (weightSum > 1e-9) return weighted / weightSum
  return (
    SECTOR_IDS.reduce((sum, id) => {
      const target = Math.pow(state.tech.frontier, TECH_EXPOSURE[id])
      return sum + state.tech.attained[id] / Math.max(target, 1e-9)
    }, 0) / SECTOR_IDS.length
  )
}

/** Labor needed to produce q given current tfp and capital. */
export function laborForOutput(s: Sector, q: number): number {
  const base = s.tfp * Math.pow(Math.max(s.capital, 1e-9), CAPITAL_ELASTICITY)
  return Math.pow(Math.max(q, 0) / base, 1 / LABOR_ELASTICITY)
}

/**
 * The share of the labour force a school-leaving age takes out of it — the
 * FAST half of the compulsory-schooling statute (ADR-0027), and the reason
 * that statute is a genuine choice rather than a growth button.
 *
 * Children who stay in school stop supplying labour, and they do it the
 * quarter the law bites, while what they learn arrives over the seventeen-year
 * half-life of the human-capital stock. A country that legislates in 1950 is
 * poorer in 1955 and unrecognisable in 1990.
 *
 * The size of the bite is read off the PYRAMID, not authored: it is the
 * youngest working band's share of working-age people, so the same law costs a
 * young agrarian country far more labour than an ageing industrial one — which
 * is exactly right, and falls out for free rather than being written down.
 */
export function schoolingWithdrawal(state: TrueState): number {
  const force = statuteForce(state, 'compulsory_schooling')
  if (force <= 0) return 0
  const pyramid = state.demography.pyramid
  let workingAge = 0
  for (let band = WORKING_BANDS[0]; band <= WORKING_BANDS[1]; band++) {
    workingAge += pyramid[band] ?? 0
  }
  if (workingAge <= 1e-9) return 0
  const youngest = pyramid[WORKING_BANDS[0]] ?? 0
  return SCHOOLING_LABOR_WITHDRAWAL * force * (youngest / workingAge)
}

export function laborForce(state: TrueState): Record<CohortId, number> {
  // participation was calibrated on the 1946 pyramid; workerShareMult is the
  // pyramid's current working-age share against that baseline — the
  // demographic dividend (and later the aging squeeze) enters here, once
  const mult = state.demography.workerShareMult
  // …and a school-leaving age takes the youngest of them back out again
  const schooled = 1 - schoolingWithdrawal(state)
  const out = {} as Record<CohortId, number>
  for (const c of state.cohorts) out[c.id] = c.size * PARTICIPATION[c.id] * mult * schooled
  return out
}

export function totalLaborForce(state: TrueState): number {
  return COHORT_IDS.reduce((s, id) => s + laborForce(state)[id], 0)
}

/**
 * Who actually ends up in each sector's jobs, once the posts `LABOR_SOURCE`
 * advertises are rationed against the people who exist (ADR-0035).
 *
 * Two constraints, and they are NOT peers — the order matters when a country
 * has fewer hands than jobs:
 *
 *   Σ_c heads[s][c] === sector.employment    every post is filled — ALWAYS
 *   Σ_s heads[s][c] ≤  laborForce[c]         nobody works two jobs — whenever
 *                                            Σ_s employment ≤ Σ_c laborForce
 *
 * The first is not a nicety. `production` charges each sector a wage bill of
 * `wages[sid] × employment[sid]`, so a post the allocation leaves empty is
 * money that left the firm and reached no household — the same hole as a bond
 * coupon that vanishes, and the reason this function cannot simply cap each
 * cohort and stop.
 *
 * The second holds exactly whenever its precondition does, and in the pipeline
 * the precondition always does: `labor` holds total employment under
 * `EMPLOYMENT_CEILING × lf` every quarter, so the hands are always somewhere.
 * `init` applies no such ceiling and 39% of opening vectors breach it, so at
 * tick zero the wage bill wins and people are counted twice — pro rata, so the
 * overdraft is one legible fact about the country. See the block at the foot of
 * `allocateStaffing` and investigation 0021; it clears on the first tick.
 *
 * The method is a ladder walk, one distance at a time. At each distance every
 * unfilled block of posts claims from the eligible cohorts in proportion to
 * who is spare, and every oversubscribed cohort rations pro rata among its
 * claimants — so the result does not depend on the order sectors are listed
 * in, which a greedy first-come fill would. Distance 0 is own-skill hiring and
 * clears in one pass; the outer loop is bounded because each iteration either
 * exhausts a cohort or clears a block.
 *
 * Once own-skill hiring settles, surplus applicants may also bump matched
 * workers from the immediately lower rung. That phase is high-to-low so the
 * displaced worker can carry the joblessness down one rung in turn, and it is
 * skipped entirely when `OVERQUALIFIED_HIRING_PREFERENCE` is zero (ADR-0036).
 *
 * What this does NOT do is decide how many people a sector employs. That is
 * `labor`, from demanded output, and it is untouched: `LABOR_SOURCE` has never
 * reached production, so rationing changes who holds a job and what they earn
 * and nothing about how much is made.
 */
export function staffing(state: TrueState): Record<SectorId, Record<CohortId, number>> {
  return allocateStaffing(state.sectors, laborForce(state), OVERQUALIFIED_HIRING_PREFERENCE)
}

export { allocateStaffing } from './staffing'

/**
 * How short the economy is of each cohort's KIND of work: the jobs the
 * staffing table ASKS OF a cohort, against the people in it.
 *
 * Deliberately the unrationed ratio, and it must stay that way now that
 * `staffing` exists: this is a demand signal, not an outcome. Post-allocation
 * every cohort is fully employed or has slack, so a version of this read off
 * `staffing` could never exceed 1 — and ADR-0032's class transition gates the
 * crossing into the professions on exactly the excess above 1. Re-expressing
 * it on the allocation would silently kill that leg.
 *
 * Measured, it exceeds 1 badly: a developmental Meridia asks for 1.7
 * professionals for every professional it has by 2046 while leaving a fifth of
 * its urban workers unaccounted for. That imbalance is the shortage the second
 * leg of the class transition answers, and it is the honest signal to read,
 * because the wage table cannot express a skill premium INSIDE a sector:
 * professionals and urban workers both earn `wages.services`, and services is
 * the low-wage sector for the first sixty years of every century the catalogue
 * runs.
 *
 * Cohorts nobody employs (owners, retirees) report 0.
 */
export function skillTightness(state: TrueState): Record<CohortId, number> {
  const lf = laborForce(state)
  const out = {} as Record<CohortId, number>
  for (const id of COHORT_IDS) out[id] = 0
  for (const sector of state.sectors) {
    for (const id of COHORT_IDS) {
      const share = LABOR_SOURCE[sector.id][id] ?? 0
      if (share > 0) out[id] += sector.employment * share
    }
  }
  for (const id of COHORT_IDS) {
    out[id] = lf[id] > 1e-9 ? out[id] / lf[id] : 0
  }
  return out
}

/**
 * The price of the traded basket at home, and the same basket abroad.
 *
 * One weighting for both, and it is the basket the country actually trades:
 * export shares plus import shares, sector by sector. Weighting the two sides
 * differently would make the ratio a terms-of-trade reading rather than a
 * competitiveness one, and `termsOfTrade` below already is that.
 */
function tradedBasket(state: TrueState): { home: number; world: number } {
  let home = 0
  let world = 0
  for (const sid of SECTOR_IDS) {
    const w = EXPORT_BASE_SHARE[sid] + IMPORT_BASE_SHARE[sid]
    home += w * state.market.prices[sid]
    world += w * state.external.worldPrices[sid]
  }
  return { home, world }
}

/**
 * The nominal exchange rate at which this country would be exactly as
 * competitive as the day it opened — its parity (ADR-0034).
 *
 * This is the fundamental the rate reverts to, and it is why domestic
 * inflation depreciates the currency and domestic deflation raises it without
 * anybody writing that arrow down: it is the same arithmetic, read forward.
 *
 * `external.fxParityAnchor` is the REAL rate the country inherited, sealed by
 * `init`. It is 1.00 for every recipe in the catalogue because `init`
 * normalises both price vectors to 1 — but it is measured rather than assumed,
 * for the reason ADR-0028 learned the expensive way: a global constant standing
 * in for a country's own inheritance is invisible in a baseline measured on the
 * one country where the two agree.
 */
export function exchangeRateParity(state: TrueState): number {
  const { home, world } = tradedBasket(state)
  const ratio = Math.max(home, 1e-9) / Math.max(world, 1e-9)
  return state.external.fxParityAnchor * Math.pow(ratio, FX_PARITY_PASSTHROUGH)
}

/**
 * How competitive the country actually is right now, against what it inherited.
 * Above 1 the currency is cheap and its goods sell; below 1 it is dear. This is
 * the reading the wire and the ledger show, because the NOMINAL rate on its own
 * says nothing — a country whose prices doubled and whose currency halved is
 * exactly where it started.
 */
export function realExchangeRate(state: TrueState): number {
  const { home, world } = tradedBasket(state)
  return (state.external.exchangeRate * world) / Math.max(home * state.external.fxParityAnchor, 1e-9)
}


/** Terms of trade: the world price of your export basket relative to your
 * import basket, indexed to 1946 (=100). Falls when the things you buy
 * abroad (energy, machinery) outrun the things you sell. */
export function termsOfTrade(state: TrueState): number {
  const wp = state.external.worldPrices
  let exp = 0
  let imp = 0
  let exp0 = 0
  let imp0 = 0
  for (const sid of SECTOR_IDS) {
    exp += EXPORT_BASE_SHARE[sid] * wp[sid]
    imp += IMPORT_BASE_SHARE[sid] * wp[sid]
    exp0 += EXPORT_BASE_SHARE[sid]
    imp0 += IMPORT_BASE_SHARE[sid]
  }
  if (imp <= 1e-9 || imp0 <= 1e-9 || exp0 <= 1e-9) return 100
  return (100 * (exp / imp)) / (exp0 / imp0)
}
