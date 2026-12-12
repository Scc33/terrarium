/** Representation, bloc power and how far the statute book takes effect. */

import {
  COMPETITION_CAPTURE_RELIEF,
  CORRIDOR_HALF_WIDTH,
  ELITE_CAPTURE_NEUTRAL,
  ELITE_VETO_ABSORB,
  ELITE_ABSORB_CLAMP,
  MINIMUM_WAGE_ANCHOR,
  SOCIETY_CHECK,
  STATE_CAPACITY_WEIGHT,
  STATE_REPRESSION_WEIGHT,
  STATUTE_COMPLIANCE_ADMIN,
  STATUTE_COMPLIANCE_CEILING,
  STATUTE_COMPLIANCE_COURTS,
  STATUTE_COMPLIANCE_FLOOR,
  STATUTE_CONGESTION,
  STATUTE_EVASION_GAIN,
  STATUTE_LEVELS,
  STATUTE_STANCE,
  STATUTE_PHASE_IN_QTRS,
  adminEffectiveness,
} from '../../constants'
import { clamp } from '../../math'
import {
  BLOC_IDS,
  CAPACITY_IDS,
  RETIREMENT_BAND,
  STATUTE_IDS,
  type BlocId,
  type StatuteId,
  type TrueState,
} from '../../state/schema'

/** The money interest's effective hostility: anger only has force when the
 * bloc holding the paper also has the power to stay away from the auction. */
export function financierAnger(state: TrueState): number {
  return (
    Math.max(0, -state.institutions.blocs.financiers.favor) *
    effectiveBlocPower(state, 'financiers')
  )
}

/** Enfranchisement-weighted approval — the electorate as the ballot box
 * (and an honest pollster) would count it. */
export function approvalIndex(state: TrueState): number {
  let weightSum = 0
  let weightedApproval = 0
  for (const c of state.cohorts) {
    const w = c.enfranchisement * c.size
    weightSum += w
    weightedApproval += w * c.approval
  }
  // no enfranchised weight to average: neutral midpoint, a degenerate-case
  // guard rather than a tunable
  // eslint-disable-next-line @typescript-eslint/no-magic-numbers
  return weightSum > 0 ? weightedApproval / weightSum : 0.5
}

// ---------- the Narrow Corridor and the veto players ----------

/** Population-weighted share of the country that holds a ballot. Suffrage
 * reform moves the cohort weights, so this is also the number that decides
 * WHOSE approval the political-capital formula is scoring — the objective function the
 * player can edit. */
export function enfranchisementIndex(state: TrueState): number {
  let people = 0
  let voters = 0
  for (const c of state.cohorts) {
    people += c.size
    voters += c.size * c.enfranchisement
  }
  return people > 1e-9 ? voters / people : 0
}

/**
 * How unhappy the country is, and how much of that unhappiness has nowhere to
 * go. Two population-weighted sums — note *population*, not enfranchisement:
 * the electorate is who votes, but the street is everybody.
 *
 * `discontent` is the whole country's dissatisfaction. `voiceless` is the part
 * of it held by people with no ballot, and it is the one that matters most for
 * revolutionary pressure: a citizen who can vote you out does that instead.
 * That asymmetry is what makes extending the franchise genuinely double-edged
 * — it converts revolutionary pressure into electoral pressure, which
 * is precisely the historical bargain suffrage extension was.
 */
export function discontentIndex(state: TrueState): { discontent: number; voiceless: number } {
  let people = 0
  let unhappy = 0
  let unheard = 0
  for (const c of state.cohorts) {
    const d = 1 - c.approval
    people += c.size
    unhappy += c.size * d
    unheard += c.size * d * (1 - c.enfranchisement)
  }
  if (people <= 1e-9) return { discontent: 0, voiceless: 0 }
  return { discontent: unhappy / people, voiceless: unheard / people }
}

/** the share of the non-retired population living an urban life — cities are
 * where a society organizes, which is why the transition moves the y-axis */
export function urbanShare(state: TrueState): number {
  const s = state.demography.classShares
  return clamp(s.urban_workers + s.professionals + s.business_owners, 0, 1)
}

/**
 * Where the counted population lives, in millions of heads.
 *
 * The residence question a census form asks — and deliberately NOT the
 * occupational structure sitting next to it in the same record. `classShares`
 * splits people four ways, and how many of them are professionals rather than
 * owners is an ESTIMATE: it is what a labour-force survey exists to find out,
 * which is why it stays behind the fog with the industrial census. Where
 * somebody sleeps is a head you can count without an office, so it is exact,
 * like the pyramid it is counted off.
 *
 * `rural + urban` is the population the register classifies, which is the
 * UNDER-60s: the engine gives an occupation — and with it somewhere to live —
 * to everyone below the retirement band and to nobody above it. The 60+ are
 * left out rather than split at the working-age rate, because during exactly
 * the transition this figure exists to show, today's pensioners were young
 * when the country was more rural: that assumption would be wrong, and wrong
 * in one direction, for the whole century.
 *
 * The split reads `urbanShare` rather than `classShares.rural_workers`, so
 * what "urban" means has one home and the two halves always sum to the
 * classified head count.
 */
export function residence(state: TrueState): { rural: number; urban: number } {
  const pyramid = state.demography.pyramid
  let classified = 0
  for (let band = 0; band < RETIREMENT_BAND; band++) classified += pyramid[band] ?? 0
  const urban = urbanShare(state)
  return { rural: classified * (1 - urban), urban: classified * urban }
}

/** The corridor's x-axis: the Leviathan. What the ministries can do, plus the
 * coercive arm — a police state is a CAPABLE state, which is exactly why
 * despotism is a corner of this map rather than a synonym for failure. */
export function statePower(state: TrueState): number {
  const caps = CAPACITY_IDS.reduce((s, id) => s + state.gov.capacity[id], 0) / CAPACITY_IDS.length
  return clamp(
    STATE_CAPACITY_WEIGHT * caps + STATE_REPRESSION_WEIGHT * state.institutions.stocks.repression,
    0,
    1,
  )
}

/** Signed distance from the corridor's centre line. Positive = the state has
 * outrun its society (toward despotism); negative = society has outrun its
 * state (toward anarchy). Zero is the middle of the road. */
export function corridorOffset(state: TrueState): number {
  return statePower(state) - state.institutions.societalPower
}

/** How far outside the corridor you are, on each side. Both zero while you
 * are in it — this is the number every consequence of leaving reads. */
export function corridorStrain(state: TrueState): { despotic: number; anarchic: number } {
  const off = corridorOffset(state)
  return {
    despotic: Math.max(0, off - CORRIDOR_HALF_WIDTH),
    anarchic: Math.max(0, -off - CORRIDOR_HALF_WIDTH),
  }
}

export function inCorridor(state: TrueState): boolean {
  return Math.abs(corridorOffset(state)) <= CORRIDOR_HALF_WIDTH
}

/** A bloc's power as it actually bears on the government: its clout, less
 * whatever an organized society is able to check. This is the corridor's
 * central claim in one expression — the same elites are far less able to veto
 * you when the people can print, meet, sue and vote. */
export function effectiveBlocPower(state: TrueState, id: BlocId): number {
  const raw = state.institutions.blocs[id].power
  return clamp(raw * (1 - SOCIETY_CHECK * state.institutions.societalPower), 0, 1)
}

/** How hostile the room is, weighted by who is actually in it. Only the
 * incumbents count here: organized labor can strike, but it does not stage
 * palace coups. */
export function eliteHostility(state: TrueState): number {
  let weight = 0
  let hostile = 0
  for (const id of BLOC_IDS) {
    if (id === 'unions') continue
    const p = effectiveBlocPower(state, id)
    weight += p
    hostile += p * Math.max(0, -state.institutions.blocs[id].favor)
  }
  return weight > 1e-9 ? hostile / weight : 0
}

/**
 * The extractive ceiling. The strongest incumbent, unchecked, is the one
 * who vetoes creative destruction — so this reads the MAX, not the mean: it
 * only takes one entrenched interest to keep the newcomers out.
 *
 * **The competition statute's one channel** (ADR-0027). A merger review or a
 * trust-busting programme is the only order in the game aimed at incumbency
 * itself, and this is the number incumbency is: it relieves the ceiling, and
 * everything that follows — faster absorption of the frontier, more yield on
 * the same research money — follows through `creativeDestruction` exactly as
 * it would if the incumbents had been weakened by a slump instead.
 *
 * Note what it deliberately does NOT touch: `effectiveBlocPower` itself, which
 * prices every order on the desk and also carries the capital strike, the wage
 * push and the sovereign risk premium. A competition law arguably weakens the
 * veto too, but a statute that moved that number would move six channels at
 * once and its economics review would be unreadable. Start where the claim is
 * precise; extend on evidence.
 */
export function eliteCapture(state: TrueState): number {
  let max = 0
  for (const id of BLOC_IDS) {
    if (id === 'unions') continue
    max = Math.max(max, effectiveBlocPower(state, id))
  }
  return max * (1 - COMPETITION_CAPTURE_RELIEF * statuteForce(state, 'competition'))
}

/** The multiplier the extractive ceiling puts on absorptive capacity. Above 1
 * for a country whose incumbents are checked, below 1 for one whose are not —
 * calibrated so the 1946 opening is neutral, because this is a divergence
 * mechanism and not a tax levied on everybody at the start. */
export function creativeDestruction(state: TrueState): number {
  return clamp(
    1 + ELITE_VETO_ABSORB * (ELITE_CAPTURE_NEUTRAL - eliteCapture(state)),
    ELITE_ABSORB_CLAMP[0],
    ELITE_ABSORB_CLAMP[1],
  )
}

// ---------- the statute book (ADR-0027) ----------

/** How many statutes are on the books at all. One civil service enforces a
 * long book worse than a short one, so this is the congestion term's input. */
export function statutesInForce(state: TrueState): number {
  let n = 0
  for (const id of STATUTE_IDS) if (state.gov.statutes[id].level > 0) n++
  return n
}

/**
 * How much of a posted statute the country actually obeys, 0..1.
 *
 * The third instance of the gap this game is about. `taxEfficiency` is the
 * distance between a posted rate and collected revenue; `adminEffectiveness`
 * is the distance between a voted appropriation and delivered money; this is
 * the distance between a rule that is written and a rule that is obeyed. What
 * makes it the interesting one is that the party doing the evading has a name:
 * a powerful, hostile bloc does not veto a factory act, it ignores one.
 *
 * Nothing here is stored, and nothing here is fogged, for the same reason:
 * every input is already published exactly — the civil service, the courts,
 * and each bloc's power and favour are all on the desk unfogged — so a player
 * with a pencil could compute this figure from what the game already shows.
 * That equivalence is the boundary: the moment a term here reads something the
 * player cannot see, this becomes an inspectorate survey with a lag and a band
 * rather than an exact figure. See ADR-0027.
 */
export function statuteCompliance(state: TrueState, id: StatuteId): number {
  const capability =
    STATUTE_COMPLIANCE_ADMIN * adminEffectiveness(state.gov.capacity.administrative) +
    STATUTE_COMPLIANCE_COURTS * state.institutions.stocks.courts
  // The same table that priced the enactment says who declines to comply.
  // Anger only has force when the bloc holding it also has the power to act
  // on it, which is the reading `financierAnger` above already uses.
  let resistance = 0
  for (const bloc of BLOC_IDS) {
    const minds = Math.max(0, STATUTE_STANCE[id][bloc] ?? 0)
    if (minds <= 0) continue
    resistance +=
      minds *
      effectiveBlocPower(state, bloc) *
      Math.max(0, -state.institutions.blocs[bloc].favor)
  }
  // One civil service, many laws. A statute that is NOT yet in force is
  // counted as if it were, so the figure answers the question the desk
  // actually asks of a dormant law — "what could I enforce if I wrote this
  // today?" — rather than quoting an enforcement level that enacting it would
  // immediately undercut. This cannot reach the economy: `statuteForce`
  // returns zero on a dormant statute before it ever asks for compliance.
  const book = statutesInForce(state) + (state.gov.statutes[id].level > 0 ? 0 : 1)
  const congestion = 1 + STATUTE_CONGESTION * Math.max(0, book - 1)
  return clamp(
    (capability / congestion) * (1 - STATUTE_EVASION_GAIN * clamp(resistance, 0, 1)),
    STATUTE_COMPLIANCE_FLOOR,
    STATUTE_COMPLIANCE_CEILING,
  )
}

/**
 * What the economy is actually subject to: the posted strength, times what is
 * enforced, times how far the change has phased in. **Every pipeline step that
 * reads a statute reads this and nothing else** — reading `gov.statutes`
 * directly is reading the announcement instead of the effect, which is exactly
 * the mistake the register exists to make impossible.
 *
 * Zero on rung 0 whatever the compliance, so an un-enacted statute is inert by
 * construction rather than by a constant that could be retuned.
 */
export function statuteForce(state: TrueState, id: StatuteId): number {
  const { level, enactedAt } = state.gov.statutes[id]
  const strength = STATUTE_LEVELS[id][level]?.strength ?? 0
  if (strength <= 0) return 0
  const phase = clamp((state.meta.tick - enactedAt) / STATUTE_PHASE_IN_QTRS, 0, 1)
  return strength * statuteCompliance(state, id) * phase
}

/**
 * The wage floor a minimum-wage statute puts under every sector — the
 * statute's ONE channel, read by `pipeline/labor` and nothing else
 * (ADR-0027). Zero when no statute is written.
 *
 * Anchored to the prevailing WAGE, not to the price level, and the choice is
 * load-bearing rather than stylistic. Measured over a capacity-building
 * century, real wages roughly triple: agriculture's wage runs from 1.8× the
 * consumer price level in 1946 to 4.8× by 2006 on Costona and 9.0× on Meridia.
 * A floor pinned to prices would therefore bind hard for a decade and then be
 * left behind by real wage growth, quietly ceasing to be a policy at all —
 * the same silent-irrelevance failure a nominal floor has, arriving by the
 * opposite route. A floor expressed against what people actually earn stays a
 * policy for as long as it is on the books.
 *
 * The mean is EMPLOYMENT-weighted because the sectors differ by an order of
 * magnitude in wage and by more than that in headcount: energy pays roughly
 * seven times agriculture and employs almost nobody, so an unweighted mean
 * would set the floor by the wage of a sector the floor cannot reach. Weighted
 * by heads, this is the wage of the average worker, which is what a minimum
 * wage has always been argued about as a fraction of.
 *
 * It reads the wages standing at the start of the quarter, so the floor and
 * the raise it forces are not solved simultaneously; the feedback from a
 * higher floor to a higher mean arrives next quarter, damped by the ordinary
 * wage-move caps.
 */
export function minimumWageFloor(state: TrueState): number {
  const force = statuteForce(state, 'minimum_wage')
  if (force <= 0) return 0
  let bill = 0
  let heads = 0
  for (const sector of state.sectors) {
    bill += state.market.wages[sector.id] * sector.employment
    heads += sector.employment
  }
  if (heads <= 1e-9) return 0
  return MINIMUM_WAGE_ANCHOR * force * (bill / heads)
}
