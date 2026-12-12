/**
 * What a cabinet can do about foreign direct investment, and what it is worth
 * (issue #146):
 *
 *   pnpm fdi -- --runs 20 --ticks 400
 *
 * ADR-0018 gave FDI no dial on purpose. The flow is a product of eleven
 * multipliers, so the real question is not "is there a policy" but "which of
 * the eleven can an order reach, how far, and does the century move".
 *
 * Six sections, in three measurements, because they answer different questions
 * and disagree with each other:
 *
 * 1. WHERE THE FLOW COMES FROM. Each factor's realized value at a reference
 *    state, obtained by re-running the pure `foreignInvestment` step with that
 *    one input neutralized and dividing. Nothing here re-implements the
 *    formula: a factor that moves in `foreignInvestment.ts` moves here too.
 * 2. WHAT ONE ORDER IS WORTH ON THE MARGIN. The same counterfactual, but with
 *    player-legal dial values rather than neutral ones. This is an instantaneous
 *    reading with every other quantity held still — an upper bound on the
 *    order, not a prediction about the century.
 * 3. WHAT THE CENTURY IS WORTH. Paired seeds against a passive control, with
 *    the general equilibrium switched back on, truncated at deposition. This is
 *    the number to quote when asked what a lever is worth in play.
 *
 * Parts 4 to 6 exist because the first three each hide something. The passive
 * terrain (4) falls by half across a century on its own, which is the scale
 * every policy result has to be read against. The two safety terms (5) read
 * 1.000 at any reference tick a decent government reaches, so they have to be
 * measured every quarter or they look inert. And the factor an order aimed at
 * (6) is the only way to tell a lever that did nothing from a lever the
 * economy undid.
 *
 * The ownership and remittance columns are in part 3 because raising the flow
 * is not the goal: FDI is owned capital, so the same policy that raises the
 * inflow raises the foreign-owned share of the capital stock and the profits
 * remitted out of household income.
 */

import {
  createCountryParams,
  CURATED_COUNTRY_IDS,
  fdiStructuralAttraction,
  init,
  type CountryScenarioId,
  type TrueState,
} from '../../packages/engine/src/index'
import { FDI_REFERENCE_POPULATION } from '../../packages/engine/src/constants'
import { summarize } from '../../packages/runner/src/metrics'
import { runOne } from '../../packages/runner/src/run'
import { fdiStepInput, fdiShare, FACTORS, MARGINAL_ORDERS, type Reach } from './fdi/factors'
import { scenarios, type Scenario } from './fdi/scenarios'

function arg(name: string, fallback: string): string {
  const prefix = `--${name}=`
  const inline = process.argv.find((value) => value.startsWith(prefix))
  if (inline) return inline.slice(prefix.length)
  const index = process.argv.indexOf(`--${name}`)
  return index >= 0 ? (process.argv[index + 1] ?? fallback) : fallback
}

const RUNS = Number(arg('runs', '20'))
const TICKS = Number(arg('ticks', '160'))
const WINDOW = 8
const HORIZONS = [...new Set([20, 80, 160, TICKS].filter((tick) => tick <= TICKS))].sort(
  (a, b) => a - b,
)
/** Quarters at which a reference state is kept for parts 1 and 2. The flow's
 * own terrain terms move with development, so one snapshot would describe the
 * 1956 country and be quoted about the 2026 one. */
const REFERENCE_TICKS = [40, 120, 320].filter((tick) => tick <= TICKS)
/** Whole `TrueState` snapshots are what parts 1 and 2 counterfactual against,
 * and each carries the office's entire archive — so they are kept for a few
 * seeds per country rather than all of them. */
const REFERENCE_RUNS = Math.min(RUNS, 4)

if (!Number.isInteger(RUNS) || RUNS <= 0) throw new Error('--runs must be a positive integer')
if (!Number.isInteger(TICKS) || TICKS < WINDOW) {
  throw new Error(`--ticks must be an integer at least ${WINDOW}`)
}

interface Point {
  tick: number
  inPower: boolean
  fdiShare: number
  foreignOwnedShare: number
  remittanceShare: number
  capital: number
  realGdpPerHead: number
  /** Realized factors, measured every quarter rather than at a reference
   * tick. Two of them a government reaches only by accident, so a snapshot
   * reports 1.000 and says nothing about what they are worth when they bind;
   * the other three are the ones policy is supposed to move, and the whole
   * question is whether the century leaves them moved. */
  factors: Record<TrackedFactor, number>
  /** Annualized, SIGNED, as the step read it. The instability drag is charged
   * on `Math.abs`, so a deflation is as repellent as an inflation of the same
   * size — and which side a century actually spends its unstable quarters on
   * is a fact about the economy rather than about this term. */
  inflationAnnual: number
}

/** Cheap enough to re-run every quarter for every arm; the step is pure and
 * one of thirty. */
const TRACKED_FACTORS = [
  'corporate return',
  'administration',
  'ownership saturation',
  'price stability',
  'banking crisis',
] as const
type TrackedFactor = (typeof TRACKED_FACTORS)[number]

function point(state: TrueState, input: TrueState): Point {
  const capital = state.sectors.reduce((sum, sector) => sum + sector.capital, 0)
  const population = state.demography.pyramid.reduce((sum, people) => sum + people, 0)
  const nominalGdp = Math.max(state.flows.nominalGdp, 1e-9)
  return {
    tick: state.meta.tick,
    inPower: state.politics.inPower,
    // The office's own definition (`recordOf`): the value the step produced
    // over THIS quarter's nominal GDP, so part 3 reads the same number the
    // published instrument does...
    fdiShare: state.flows.foreignDirectInvestmentValue / nominalGdp,
    foreignOwnedShare: state.external.foreignOwnedCapital / Math.max(capital, 1e-9),
    remittanceShare: state.flows.foreignProfitRemittances / nominalGdp,
    capital,
    realGdpPerHead: state.flows.realGdp / Math.max(population, 1e-9),
    // ...but the factors come from the step's own input, not from here.
    factors: Object.fromEntries(
      TRACKED_FACTORS.map((id) => [id, factorOf(input, id)]),
    ) as Record<TrackedFactor, number>,
    inflationAnnual: input.flows.inflationQ * 4,
  }
}

const FACTOR_BY_ID = new Map(FACTORS.map((factor) => [factor.id, factor]))

/** One factor's realized value, read by dividing the step's own output by the
 * same step with that input neutralized. */
function factorOf(state: TrueState, id: string): number {
  const factor = FACTOR_BY_ID.get(id)!
  return (fdiShare(state) / Math.max(fdiShare(factor.neutralize(state)), 1e-12)) * factor.pinned
}

interface Reading {
  alive: boolean
  fdiShare: number
  foreignOwnedShare: number
  remittanceShare: number
  capital: number
  realGdpPerHead: number
  factors: Record<TrackedFactor, number>
}

/** A reference quarter kept whole for parts 1 and 2: the state the step read,
 * beside the share the office went on to publish for it. */
interface Reference {
  input: TrueState
  publishedShare: number
}

interface Sample {
  readings: Map<number, Reading>
  references: Map<number, Reference>
  points: Point[]
  /** the quarter the arm's own order came into force, or null if it never did */
  landedAt: number | null
}

const mean = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0) / Math.max(values.length, 1)

function reading(points: readonly Point[], horizon: number): Reading {
  const window = points.slice(Math.max(0, horizon - WINDOW), horizon)
  const last = window[window.length - 1] ?? points[points.length - 1]
  return {
    alive: window.every((entry) => entry.inPower),
    fdiShare: mean(window.map((entry) => entry.fdiShare)),
    foreignOwnedShare: last.foreignOwnedShare,
    remittanceShare: mean(window.map((entry) => entry.remittanceShare)),
    capital: last.capital,
    realGdpPerHead: mean(window.map((entry) => entry.realGdpPerHead)),
    factors: Object.fromEntries(
      TRACKED_FACTORS.map((id) => [id, mean(window.map((entry) => entry.factors[id]))]),
    ) as Record<TrackedFactor, number>,
  }
}

function sample(seed: string, country: CountryScenarioId, scenario: Scenario, keepReferences: boolean): Sample {
  const points: Point[] = []
  const references = new Map<number, Reference>()
  let landedAt: number | null = null
  let input: TrueState | null = null
  runOne({
    seed,
    country,
    ticks: TICKS,
    policy: scenario.policy,
    includeStateHash: false,
    observer: {
      afterActions(state) {
        input = fdiStepInput(state)
      },
      afterStep(state) {
        const measured = point(state, input!)
        points.push(measured)
        if (landedAt === null && scenario.landed?.(state) === true) landedAt = state.meta.tick
        if (keepReferences && REFERENCE_TICKS.includes(state.meta.tick)) {
          references.set(state.meta.tick, {
            input: input!,
            publishedShare: measured.fdiShare,
          })
        }
      },
    },
  })
  return {
    readings: new Map(HORIZONS.map((horizon) => [horizon, reading(points, horizon)])),
    references,
    points,
    landedAt,
  }
}

// ---------- run ----------

const samples = new Map<string, Sample[]>(scenarios.map((scenario) => [scenario.id, []]))
const started = performance.now()
for (const country of CURATED_COUNTRY_IDS) {
  for (let index = 0; index < RUNS; index++) {
    const seed = `fdi-${country}-${index}`
    for (const scenario of scenarios) {
      samples
        .get(scenario.id)!
        .push(sample(seed, country, scenario, scenario.id === 'all-capacities' && index < REFERENCE_RUNS))
    }
  }
}

const median = (values: number[]): number => summarize(values).p50
const signed = (value: number, suffix = ''): string =>
  `${value >= 0 ? '+' : ''}${value.toFixed(2)}${suffix}`

console.log(
  `foreign direct investment: ${RUNS} paired seeds x ${CURATED_COUNTRY_IDS.length} countries x ${scenarios.length} scenarios x ${TICKS} ticks`,
)
console.log(`wall time: ${((performance.now() - started) / 1000).toFixed(1)}s`)

// PART 1 — where the flow comes from
console.log('\nPART 1 - REALIZED FACTORS OF THE INFLOW (all-capacities arm, median over runs)')
console.log('a factor of 1.00 is neutral. REACH: what an order can do about it —')
console.log('  ordered  = a dial or a capacity order moves this term and nothing else;')
console.log('  indirect = only reachable as a by-product of some other policy;')
console.log('  sealed   = no order reaches it at all.')
const referenceSamples = samples.get('all-capacities')!
const referencesAt = (tick: number): Reference[] =>
  referenceSamples
    .map((entry) => entry.references.get(tick))
    .filter((entry): entry is Reference => entry !== undefined)

for (const tick of REFERENCE_TICKS) {
  const references = referencesAt(tick)
  if (references.length === 0) continue
  const states = references.map((entry) => entry.input)
  console.log(`\n  Q${tick} (${1946 + Math.floor(tick / 4)})`)
  console.log(['    factor'.padEnd(28), 'median'.padStart(8), 'p05'.padStart(8), 'p95'.padStart(8), 'reach'].join(' '))
  // The structural draw is split rather than reported whole, because its
  // three inputs have different reach: openness and development are sealed
  // into the country recipe, while POPULATION is moved by the immigration
  // limit — a dial. Both halves are read by calling the exported
  // `fdiStructuralAttraction` at two populations and dividing, so neither
  // re-implements the size elasticity. At the reference population the size
  // term is 1 by construction, which is what makes the quotient exact.
  const structuralAt = (state: TrueState, population: number) =>
    fdiStructuralAttraction(population, state.params.development, state.params.openness)
  const headcount = (state: TrueState) =>
    state.demography.pyramid.reduce((sum, people) => sum + people, 0)
  const rows: { id: string; values: number[]; reach: Reach }[] = [
    {
      id: 'trade access x development',
      reach: 'sealed',
      values: states.map((state) => structuralAt(state, FDI_REFERENCE_POPULATION)),
    },
    {
      id: 'country size',
      // the border is a dial, so this is reachable — measured at +-0.1% of the
      // flow across the immigration limit's whole legal range, which is the
      // result, not a reason to call it sealed
      reach: 'indirect',
      values: states.map(
        (state) =>
          structuralAt(state, headcount(state)) /
          Math.max(structuralAt(state, FDI_REFERENCE_POPULATION), 1e-12),
      ),
    },
    ...FACTORS.map((factor) => ({
      id: factor.id,
      reach: factor.reach,
      values: states.map(
        (state) => (fdiShare(state) / Math.max(fdiShare(factor.neutralize(state)), 1e-12)) * factor.pinned,
      ),
    })),
  ]
  for (const row of rows) {
    const stats = summarize(row.values)
    console.log(
      [
        `    ${row.id}`.padEnd(28),
        stats.p50.toFixed(3).padStart(8),
        stats.p05.toFixed(3).padStart(8),
        stats.p95.toFixed(3).padStart(8),
        row.reach,
      ].join(' '),
    )
  }
  console.log(
    `    published inflow: ${(100 * median(references.map((entry) => entry.publishedShare))).toFixed(2)}% of GDP`,
  )
}

// PART 2 — the marginal order
console.log('\nPART 2 - ONE ORDER, EVERYTHING ELSE HELD STILL (% change in the quarter it lands)')
console.log(
  ['  order'.padEnd(40), ...REFERENCE_TICKS.map((tick) => `Q${tick}`.padStart(10))].join(' '),
)
for (const entry of MARGINAL_ORDERS) {
  const cells = REFERENCE_TICKS.map((tick) => {
    const states = referencesAt(tick).map((reference) => reference.input)
    if (states.length === 0) return '-'.padStart(10)
    return signed(
      median(states.map((state) => 100 * (fdiShare(entry.edit(state)) / Math.max(fdiShare(state), 1e-12) - 1))),
      '%',
    ).padStart(10)
  })
  console.log([`  ${entry.id}${entry.order ? '' : ' *'}`.padEnd(40), ...cells].join(' '))
}
console.log('  * not an order: a capacity is bought a fraction of a point at a time.')

/**
 * Was this run's own order actually in force for the whole window being read?
 *
 * Not decoration. An order that is refused for a century, or that lands at
 * Q155 of a window running Q152-Q160, contributes a quarter that measured no
 * intervention — and it lands in the median beside the ones that did,
 * shrinking the very effect the arm exists to measure. That is the same
 * failure the `insist` helper exists to prevent, one step further along: the
 * order is no longer silently skipped, it is silently untreated.
 *
 * Arms with no landing predicate (the capacity paths, passive, random) are a
 * programme rather than an event and are always included.
 */
function treated(scenario: Scenario, entry: Sample, horizon: number): boolean {
  if (scenario.landed === undefined) return true
  return entry.landedAt !== null && entry.landedAt <= horizon - WINDOW
}

/** The quarter the arm's order came into force. An arm whose order never
 * landed is not a quiet result — it is a row measuring nothing, so it says so
 * rather than printing a plausible column of near-zeros. */
function landedLabel(scenario: Scenario, entries: readonly Sample[]): string {
  if (scenario.landed === undefined) return '-'
  const landed = entries.map((entry) => entry.landedAt).filter((tick): tick is number => tick !== null)
  if (landed.length === 0) return 'NEVER'
  const label = `Q${median(landed).toFixed(0)}`
  return landed.length < entries.length ? `${label}*` : label
}

// PART 3 — the century
for (const horizon of HORIZONS) {
  console.log(`\nPART 3 - LAST ${Math.min(WINDOW, horizon)} QUARTERS THROUGH Q${horizon}`)
  console.log(
    [
      '  scenario'.padEnd(22),
      'treated'.padStart(9),
      'landed'.padStart(8),
      'FDI/GDP'.padStart(9),
      'd FDI'.padStart(9),
      'd owned'.padStart(9),
      'd remit'.padStart(9),
      'd FDI %'.padStart(9),
      'd capital'.padStart(10),
      'd GDP/head'.padStart(11),
    ].join(' '),
  )
  const passive = samples.get('passive')!
  for (const scenario of scenarios) {
    const entries = samples.get(scenario.id)!
    const paired = entries.flatMap((entry, index) => {
      const current = entry.readings.get(horizon)!
      const control = passive[index].readings.get(horizon)!
      return current.alive && control.alive && treated(scenario, entry, horizon)
        ? [{ current, control }]
        : []
    })
    const relative = (pick: (r: Reading) => number): number =>
      median(paired.map(({ current, control }) => 100 * (pick(current) / Math.max(pick(control), 1e-12) - 1)))
    console.log(
      [
        `  ${scenario.id}`.padEnd(22),
        `${paired.length}/${entries.length}`.padStart(9),
        landedLabel(scenario, entries).padStart(8),
        `${(100 * median(paired.map(({ current }) => current.fdiShare))).toFixed(2)}%`.padStart(9),
        signed(
          median(paired.map(({ current, control }) => 100 * (current.fdiShare - control.fdiShare))),
          'pp',
        ).padStart(9),
        signed(
          median(
            paired.map(
              ({ current, control }) => 100 * (current.foreignOwnedShare - control.foreignOwnedShare),
            ),
          ),
          'pp',
        ).padStart(9),
        signed(
          median(
            paired.map(
              ({ current, control }) => 100 * (current.remittanceShare - control.remittanceShare),
            ),
          ),
          'pp',
        ).padStart(9),
        signed(relative((r) => r.fdiShare), '%').padStart(9),
        signed(relative((r) => r.capital), '%').padStart(10),
        signed(relative((r) => r.realGdpPerHead), '%').padStart(11),
      ].join(' '),
    )
  }
}

// PART 4 — the terrain the cabinet inherits
console.log('\nPART 4 - PASSIVE FDI/GDP BY COUNTRY (median, % of GDP)')
console.log(
  ['  country'.padEnd(12), 'openness'.padStart(9), ...HORIZONS.map((horizon) => `Q${horizon}`.padStart(8))].join(' '),
)
for (let countryIndex = 0; countryIndex < CURATED_COUNTRY_IDS.length; countryIndex++) {
  const country = CURATED_COUNTRY_IDS[countryIndex]
  const offset = countryIndex * RUNS
  const entries = samples.get('passive')!.slice(offset, offset + RUNS)
  const openness = init(createCountryParams(country, 'fdi-terrain'), 'fdi-terrain').params.openness
  console.log(
    [
      `  ${country}`.padEnd(12),
      openness.toFixed(2).padStart(9),
      ...HORIZONS.map((horizon) => {
        const alive = entries
          .map((entry) => entry.readings.get(horizon)!)
          .filter((entry) => entry.alive)
        return `${(100 * median(alive.map((entry) => entry.fdiShare))).toFixed(2)}%`.padStart(8)
      }),
    ].join(' '),
  )
}

// PART 5 — the two terms a cabinet reaches only by accident
console.log('\nPART 5 - THE SAFETY TERMS, MEASURED EVERY GOVERNED QUARTER')
console.log('  a quarter "binds" when the factor is below 0.999. The drag is charged on the')
console.log('  ABSOLUTE annualized rate, so the binding quarters are split by which side.')
console.log(
  [
    '  scenario'.padEnd(22),
    'price binds'.padStart(12),
    'of which defl'.padStart(14),
    'when it does'.padStart(13),
    'crisis binds'.padStart(13),
    'when it does'.padStart(13),
    'mean drag'.padStart(9),
  ].join(' '),
)
for (const scenario of scenarios) {
  const governed = samples
    .get(scenario.id)!
    .flatMap((entry) => entry.points.filter((entry) => entry.inPower))
  const share = (pick: (point: Point) => number): string =>
    `${((100 * governed.filter((point) => pick(point) < 0.999).length) / Math.max(governed.length, 1)).toFixed(1)}%`
  const depth = (pick: (point: Point) => number): string => {
    const binding = governed.filter((point) => pick(point) < 0.999).map(pick)
    return binding.length === 0 ? '-' : median(binding).toFixed(3)
  }
  /** Of the quarters where the price term bit, how many were falling prices
   * rather than rising ones. */
  const deflationShare = (): string => {
    const binding = governed.filter((point) => point.factors['price stability'] < 0.999)
    if (binding.length === 0) return '-'
    const falling = binding.filter((point) => point.inflationAnnual < 0).length
    return `${((100 * falling) / binding.length).toFixed(0)}%`
  }
  console.log(
    [
      `  ${scenario.id}`.padEnd(22),
      share((point) => point.factors['price stability']).padStart(12),
      deflationShare().padStart(14),
      depth((point) => point.factors['price stability']).padStart(13),
      share((point) => point.factors['banking crisis']).padStart(13),
      depth((point) => point.factors['banking crisis']).padStart(13),
      mean(
        governed.map(
          (point) => point.factors['price stability'] * point.factors['banking crisis'],
        ),
      ).toFixed(3).padStart(9),
    ].join(' '),
  )
}

// PART 6 — does the century leave the factor moved?
console.log('\nPART 6 - THE FACTOR THE ORDER AIMED AT, ONCE THE ECONOMY HAS ANSWERED')
console.log(`  median realized factor over the last ${WINDOW} quarters, governed pairs only.`)
console.log(
  [
    '  scenario'.padEnd(22),
    ...HORIZONS.map((horizon) => `Q${horizon}`.padStart(9)),
  ].join(' '),
)
const passiveSamples = samples.get('passive')!
function factorRow(id: TrackedFactor): void {
  console.log(`\n  factor: ${id}`)
  for (const scenario of scenarios) {
    const entries = samples.get(scenario.id)!
    console.log(
      [
        `  ${scenario.id}`.padEnd(22),
        ...HORIZONS.map((horizon) => {
          const paired = entries.flatMap((entry, index) => {
            const current = entry.readings.get(horizon)!
            const control = passiveSamples[index].readings.get(horizon)!
            return current.alive && control.alive && treated(scenario, entry, horizon)
              ? [current]
              : []
          })
          return median(paired.map((entry) => entry.factors[id])).toFixed(3).padStart(9)
        }),
      ].join(' '),
    )
  }
}
for (const id of ['corporate return', 'administration', 'ownership saturation'] as const) {
  factorRow(id)
}
