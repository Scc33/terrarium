/** Consumption baskets, purchasing power and the household income distribution. */

import {
  CONSUMPTION_WEIGHT_FLOOR,
  ENGEL_ELASTICITY,
  ENGEL_INCOME_RATIO_MAX,
  ENGEL_INCOME_RATIO_MIN,
  FARM_GATE_ELASTICITY,
  FOOD_MARGIN_SECTORS,
  HOUSEHOLD_SUBSTITUTION,
  LIVING_STANDARD_1946,
  MEAN_LOG_CONSUMPTION_FLOOR,
  POVERTY_LINE_REAL,
  taxEfficiency,
} from '../../constants'
import { clamp } from '../../math'
import {
  INCOME_QUINTILE_IDS,
  SECTOR_IDS,
  type CohortId,
  type IncomeQuintileId,
  type SectorId,
  type TrueState,
} from '../../state/schema'

/** Price a buyer actually faces: fuel excise lands on energy purchases. */
export function effectivePrice(state: TrueState, id: SectorId): number {
  const p = state.market.prices[id]
  return id === 'energy' ? p * (1 + state.gov.dials.taxRates.fuel) : p
}

/** Population-weighted mean log real consumption per capita this quarter —
 * the welfare integrand, shared with demography (fertility and
 * mortality respond to the same lived standard the historians grade). */
export function meanLogConsumption(state: TrueState): number {
  let logSum = 0
  let popSum = 0
  for (const c of state.cohorts) {
    const cpc = state.flows.cohortSpend[c.id] / cohortCpi(state, c.id) / Math.max(c.size, 1e-9)
    logSum += c.size * Math.log(Math.max(cpc, MEAN_LOG_CONSUMPTION_FLOOR))
    popSum += c.size
  }
  return popSum > 1e-9 ? logSum / popSum : 0
}

/** Annualized real household consumption per person. Each cohort's nominal
 * spend is deflated by its own basket before aggregation, so a fuel shock
 * reaches the people who actually buy fuel rather than an invented average
 * consumer. Population and cohort sizes are both in millions, so the scale
 * cancels to the model's real output units per person. */
export function realConsumptionPerCapita(state: TrueState): number {
  let realConsumption = 0
  let population = 0
  for (const c of state.cohorts) {
    realConsumption += state.flows.cohortSpend[c.id] / cohortCpi(state, c.id)
    population += c.size
  }
  return population > 1e-9 ? (4 * realConsumption) / population : 0
}

/** Household saving as a share of current disposable income. Principal
 * redemptions are excluded: exchanging a bond for a deposit changes the
 * portfolio but is not income. A negative rate is genuine dissaving. */
export function householdSavingRate(state: TrueState): number {
  const incomeTaxEff = state.gov.dials.taxRates.income * taxEfficiency(state.gov.capacity.tax)
  const disposableIncome = state.cohorts.reduce(
    (sum, c) =>
      sum +
      c.wageIncome * (1 - incomeTaxEff) +
      c.profitIncome +
      c.transferIncome +
      c.rebateIncome,
    0,
  )
  const consumption = state.cohorts.reduce(
    (sum, c) => sum + state.flows.cohortSpend[c.id],
    0,
  )
  return disposableIncome > 1e-9 ? (disposableIncome - consumption) / disposableIncome : 0
}

/** The living standard as a LEVEL, against the standard 1946 country —
 * demographic behavior responds to how rich people are, not how rich they
 * are compared to their own grandparents. 1 until the first quarter books,
 * because `demography` runs ahead of `cohorts` and quarter zero's flows are
 * still init's.
 *
 * That bootstrap reads the TICK and must never read `score.baselineWelfare`,
 * even though the two agreed exactly while every run began in 1946. They are
 * the two anchors docs/tuning-lessons.md warns not to conflate: this one is an income
 * LEVEL the vital rates respond to, that one is the yardstick a player is
 * graded against, and ADR-0021 moved the second to the appointment quarter.
 * Sharing the sentinel meant a 1973 posting spent its whole interregnum at
 * `living = 1` — measured: births 35.3 per 1000 against 26.0, and a
 * population 7.4% too large by the handover, with the demographic transition
 * simply not happening. */
export function livingStandard(state: TrueState): number {
  if (state.meta.tick === 0) return 1
  return Math.exp(meanLogConsumption(state)) / LIVING_STANDARD_1946
}

export interface HouseholdIncomeGroup {
  id: CohortId
  population: number
  /** disposable income per person after effective personal income tax,
   * deflated by this group's own household basket */
  realPerHead: number
}

export interface HouseholdIncomeDistribution {
  groups: HouseholdIncomeGroup[]
  mean: number
  median: number
  /** grouped lower bound: the engine holds no within-cohort dispersion */
  gini: number
  povertyRate: number
  povertyGap: number
  /** mean real income in each equal fifth of the population */
  incomeQuintileReal: Record<IncomeQuintileId, number>
  /** share of all real household income received by each fifth */
  incomeQuintileShare: Record<IncomeQuintileId, number>
}

const emptyQuintiles = (): Record<IncomeQuintileId, number> =>
  Object.fromEntries(INCOME_QUINTILE_IDS.map((id) => [id, 0])) as Record<
    IncomeQuintileId,
    number
  >

/**
 * The one household-income basis. `cohorts.ts` has always judged approval on
 * income after the effective personal income tax; the old Gini and mean
 * quietly used gross wages instead. Poverty made that mismatch impossible to
 * leave implicit, because a tax-and-transfer programme must appear in the
 * survey the same way it lands in a household budget.
 *
 * The surplus rebate (ADR-0037) is in here for exactly that reason. It is money
 * a household receives, so it reaches consumption and approval; a survey that
 * left it out would report the Gini, the quintiles and the poverty line of a
 * country that never paid it, and the distributional cost of the payout dial —
 * which follows the wage bill and so misses the retired — would be invisible in
 * every published figure while being visible in the politics.
 */
export function householdIncomeGroups(state: TrueState): HouseholdIncomeGroup[] {
  const incomeTaxEff = state.gov.dials.taxRates.income * taxEfficiency(state.gov.capacity.tax)
  return state.cohorts
    .filter((c) => c.size > 1e-9)
    .map((c) => {
      const disposable =
        c.wageIncome * (1 - incomeTaxEff) +
        c.transferIncome +
        c.profitIncome +
        c.rebateIncome
      const realPerHead =
        disposable /
        Math.max(cohortCpi(state, c.id), 1e-9) /
        c.size
      return {
        id: c.id,
        population: c.size,
        // Negative household income cannot buy a negative basket. The old
        // Gini already floored negative group income at zero; keeping the
        // floor here also bounds the normalized poverty gap at one.
        realPerHead: Math.max(0, Number.isFinite(realPerHead) ? realPerHead : 0),
      }
    })
    .sort((a, b) => a.realPerHead - b.realPerHead)
}

/** Poverty, inequality and quintiles from the same sorted household returns.
 * Quintiles are equal POPULATION bins, not aliases for the five model
 * cohorts. A cohort crossing a boundary is split at one unchanged income,
 * which is the only honest interpolation when within-cohort spread is absent. */
export function householdIncomeDistribution(state: TrueState): HouseholdIncomeDistribution {
  const groups = householdIncomeGroups(state)
  const population = groups.reduce((sum, group) => sum + group.population, 0)
  const income = groups.reduce(
    (sum, group) => sum + group.population * group.realPerHead,
    0,
  )
  const incomeQuintileReal = emptyQuintiles()
  const incomeQuintileShare = emptyQuintiles()
  if (population <= 1e-9) {
    return {
      groups,
      mean: 0,
      median: 0,
      gini: 0,
      povertyRate: 0,
      povertyGap: 0,
      incomeQuintileReal,
      incomeQuintileShare,
    }
  }

  let cumulativePopulation = 0
  let cumulativeIncomeShare = 0
  let areaTwice = 0
  let poorPopulation = 0
  let povertyShortfall = 0
  let median = groups[groups.length - 1]?.realPerHead ?? 0
  const quintilePopulation = population / INCOME_QUINTILE_IDS.length

  for (const group of groups) {
    const start = cumulativePopulation
    const end = start + group.population
    if (start < population / 2 && end >= population / 2) median = group.realPerHead

    if (group.realPerHead < POVERTY_LINE_REAL) {
      poorPopulation += group.population
      povertyShortfall +=
        group.population * (POVERTY_LINE_REAL - group.realPerHead) / POVERTY_LINE_REAL
    }

    for (let i = 0; i < INCOME_QUINTILE_IDS.length; i++) {
      const lo = i * quintilePopulation
      const hi = (i + 1) * quintilePopulation
      const overlap = Math.max(0, Math.min(end, hi) - Math.max(start, lo))
      incomeQuintileReal[INCOME_QUINTILE_IDS[i]] += overlap * group.realPerHead
    }

    if (income > 1e-9) {
      const fraction = group.population / population
      const previous = cumulativeIncomeShare
      cumulativeIncomeShare += group.population * group.realPerHead / income
      areaTwice += fraction * (previous + cumulativeIncomeShare)
    }
    cumulativePopulation = end
  }

  for (const id of INCOME_QUINTILE_IDS) {
    const total = incomeQuintileReal[id]
    incomeQuintileReal[id] = quintilePopulation > 1e-9 ? total / quintilePopulation : 0
    incomeQuintileShare[id] = income > 1e-9 ? total / income : 0
  }

  return {
    groups,
    mean: income / population,
    median,
    gini: income > 1e-9 ? Math.max(0, 1 - areaTwice) : 0,
    povertyRate: poorPopulation / population,
    povertyGap: povertyShortfall / population,
    incomeQuintileReal,
    incomeQuintileShare,
  }
}

/** Income Gini across the shared real-disposable household groups. */
export function giniIndex(state: TrueState): number {
  return householdIncomeDistribution(state).gini
}

/**
 * Real household income per head, two ways: the average, and the household in
 * the middle. Same income definition the Gini tabulates (post-effective-tax
 * wages + transfers + profits), deflated by each cohort's OWN basket — the same real-income notion
 * `pipeline/cohorts.ts` judges approval against, so the instrument and the
 * political response are measuring one quantity rather than two.
 *
 * Only the MEAN is published (`income_real`). It carries the level a Gini
 * cannot: a shape statistic reports the same 42 points for a country three
 * times richer than it was.
 *
 * The median is computed here — it is the same traversal — but is deliberately
 * NOT an indicator, and the reason is worth keeping next to the code. Median
 * over mean looks like the obvious companion gauge and measures the wrong
 * thing: raising transfers to the poorest cohorts lowers it (80.4 → 77.4 on a
 * measured 60-quarter run) while the Gini correctly falls, because the
 * multiplier lifts the top in absolute terms faster than it lifts the middle
 * household. A dial that worsens when the player redistributes is worse than
 * no dial. Distribution belongs in the household budget survey, as cohort
 * levels, where nothing has to be compressed into one directional number.
 *
 * The median is a GROUPED one — the cohort the 50th population percentile
 * falls in — for the same reason `giniIndex` is a grouped lower bound: the
 * model holds no within-cohort dispersion, so interpolating inside the
 * containing cohort would invent a spread that does not exist.
 */
export function realIncomePerHead(state: TrueState): { mean: number; median: number } {
  const { mean, median } = householdIncomeDistribution(state)
  return { mean, median }
}

/** A cohort's real income per head against the one it inherited, bounded —
 * what both the Engel term and the farm-gate share answer to. */
function engelRatio(c: TrueState['cohorts'][number]): number {
  return clamp(
    c.engelIncome / Math.max(c.engelReference, 1e-9),
    ENGEL_INCOME_RATIO_MIN,
    ENGEL_INCOME_RATIO_MAX,
  )
}

/**
 * What a cohort spends its budget ON, by category (ADR-0030): the `agri` key
 * is the whole food bill, margins included. `cohort.consumptionWeights` is the
 * recipe it was authored with, and reading THAT is reading the announcement
 * instead of the effect — the same rule as `statuteForce` against
 * `gov.statutes`. What the economy is subject to is the next step on,
 * `effectiveConsumptionWeights`, which says which sector the money reaches.
 *
 * Two multiplicative terms on the authored weight, renormalised once:
 *
 *   raw[i] = base[i] × (y / y_ref) ^ ENGEL_ELASTICITY[i]
 *                    × effectivePrice(i) ^ (1 − HOUSEHOLD_SUBSTITUTION)
 *
 * The first is Engel: as a cohort's real income per head rises above the one
 * it inherited, necessities lose share and luxuries gain it. The second is the
 * CES nest: at σ = 1 the exponent is zero and this is Cobb-Douglas, which is
 * where the engine started and why no price lever could steer composition
 * (investigation 0013); above 1 a cheaper sector gains share of spending.
 *
 * Both are neutral at their neutral constants BY CONSTRUCTION — anything to
 * the power zero is one — which is what let the mechanism ship inert and the
 * two recalibrations be reviewed one at a time.
 *
 * Income is `engelIncome`, a PER-HEAD EMA of real income, so the basket moves
 * with the trend rather than one quarter's pay packet and no simultaneity is
 * created: the weights this quarter are a function of last quarter's income
 * and this quarter's opening prices, both already on the state. It is its own
 * field rather than `lastRealIncome / size` because that mixes a lagging
 * aggregate with a current headcount — see the note on `Cohort.engelIncome`.
 */
export function householdBasket(
  state: TrueState,
  cohortId: CohortId,
): Record<SectorId, number> {
  const c = state.cohorts.find((x) => x.id === cohortId)!
  const ratio = engelRatio(c)
  const priceExponent = 1 - HOUSEHOLD_SUBSTITUTION
  const out = {} as Record<SectorId, number>
  let total = 0
  for (const sid of SECTOR_IDS) {
    const engel = ENGEL_ELASTICITY[sid] === 0 ? 1 : Math.pow(ratio, ENGEL_ELASTICITY[sid])
    const price = priceExponent === 0 ? 1 : Math.pow(effectivePrice(state, sid), priceExponent)
    const raw = c.consumptionWeights[sid] * engel * price
    // A non-finite raw falls back to the authored recipe WHOLESALE, and the
    // test is on the value rather than `raw > 0`. Coercing it to zero instead
    // does not fail loudly and does not fail safe: a sector whose elasticity
    // is exactly zero keeps a finite weight through the same corruption, so
    // the total stays above the guard, and the vector normalises to that one
    // sector — measured, a NaN income put 96% of the household budget into
    // transport, and every downstream finite check passed.
    if (!Number.isFinite(raw)) return { ...c.consumptionWeights }
    out[sid] = raw > 0 ? raw : 0
    total += out[sid]
  }
  if (!Number.isFinite(total) || total <= 1e-9) return { ...c.consumptionWeights }
  // The floor is applied AFTER normalising and only rebalances when it
  // actually binds, so at the neutral constants this returns the authored
  // weights bit for bit — which is what makes the inert proof available.
  let floored = 0
  let bound = false
  for (const sid of SECTOR_IDS) {
    out[sid] /= total
    if (out[sid] < CONSUMPTION_WEIGHT_FLOOR) {
      out[sid] = CONSUMPTION_WEIGHT_FLOOR
      bound = true
    }
    floored += out[sid]
  }
  if (bound) for (const sid of SECTOR_IDS) out[sid] /= floored
  return out
}

/** The share of a cohort's food bill paid at the farm gate (#289): 1 at the
 * income it inherited, falling as it gets richer, never above 1. A corrupt
 * income reads as 1, the authored routing, for the reason `householdBasket`
 * falls back to its recipe. */
export function farmGateShare(state: TrueState, cohortId: CohortId): number {
  const c = state.cohorts.find((x) => x.id === cohortId)!
  const share = Math.pow(engelRatio(c), FARM_GATE_ELASTICITY)
  return Number.isFinite(share) ? Math.min(1, share) : 1
}

/**
 * What a cohort buys, as shares of its budget BY SECTOR — the vector demand,
 * the household price index and felt shortages all read. It is
 * `householdBasket` with the food margin moved off the farm: of the food bill,
 * `farmGateShare` stays with agriculture and the rest goes to
 * `FOOD_MARGIN_SECTORS`. At a share of 1 it is the basket bit for bit.
 */
export function effectiveConsumptionWeights(
  state: TrueState,
  cohortId: CohortId,
): Record<SectorId, number> {
  const basket = householdBasket(state, cohortId)
  const gate = farmGateShare(state, cohortId)
  if (gate === 1) return basket
  const margin = basket.agri * (1 - gate)
  const out = {} as Record<SectorId, number>
  for (const sid of SECTOR_IDS) out[sid] = basket[sid] + margin * FOOD_MARGIN_SECTORS[sid]
  out.agri = basket.agri * gate
  return out
}

/**
 * The price of the food bill as households pay it (#289): the farm price on
 * what `production` routed to the farm gate, the `FOOD_MARGIN_SECTORS` prices
 * on the margin. Where no one buys food it is the farm price, which is also
 * what it reads wherever the whole bill still reaches the farm.
 */
export function householdFoodPrice(state: TrueState): number {
  const farm = effectivePrice(state, 'agri')
  const { farmGate, margin } = state.flows.foodBill
  const bill = farmGate + margin
  if (!(bill > 1e-9)) return farm
  let marginPrice = 0
  for (const sid of SECTOR_IDS) marginPrice += FOOD_MARGIN_SECTORS[sid] * effectivePrice(state, sid)
  return (farmGate * farm + margin * marginPrice) / bill
}

/**
 * Household own-basket price level for a cohort (base = 1).
 *
 * Arithmetic over the CURRENT basket, not the CES exact cost-of-living index.
 * The exact index is geometric at σ = 1, so adopting it would move every real
 * income in the game on a change that is supposed to be inert — and this is
 * anyway the index a statistical office reweighting its basket would publish,
 * substitution bias and all.
 */
export function cohortCpi(state: TrueState, cohortId: CohortId): number {
  const weights = effectiveConsumptionWeights(state, cohortId)
  let cpi = 0
  for (const sid of SECTOR_IDS) cpi += weights[sid] * effectivePrice(state, sid)
  return cpi
}
