import type { Action, CapacityId, DialPath, TrueState } from '../../../packages/engine/src/index'
import { IMMIGRATION_LIMIT_MAX } from '../../../packages/engine/src/constants'
import { developmentalPolicy, randomPolicy, type RunnerPolicy } from '../../../packages/runner/src/policies'

// ---------- played centuries ----------

export interface Scenario {
  id: string
  policy?: RunnerPolicy
  /** True once the order this arm exists to test is actually in force.
   * Recorded per run, because a refused order makes an arm measure nothing
   * while still printing a plausible row of near-zero differences. */
  landed?: (state: TrueState) => boolean
}

/** Re-attempt the order every quarter until the engine accepts it. A single
 * scripted attempt is refused whenever the bill exceeds the political capital
 * the cabinet happens to be holding — `setSpendingRule` at 15% of GDP is
 * priced near 30 PC against the ~23 a fourth-quarter government has — and
 * `runOne` is lenient about exactly that. */
const insist = (make: (state: TrueState) => Action, landed: (state: TrueState) => boolean): RunnerPolicy =>
  (state) => (landed(state) ? [] : [make(state)])

const dialAt = (path: DialPath, read: (state: TrueState) => number, value: number): RunnerPolicy =>
  insist(
    () => ({ kind: 'setDial', path, value }),
    (state) => Math.abs(read(state) - value) < 1e-9,
  )

const taxRate = (key: 'corporate' | 'tariff') => (state: TrueState) => state.gov.dials.taxRates[key]

const capacityPolicy = (ids: readonly CapacityId[]): RunnerPolicy =>
  (_state, _rng, tick) =>
    tick % 8 === 0 ? ids.map((target) => ({ kind: 'investCapacity', target, amount: 2 })) : []

const both = (...policies: readonly RunnerPolicy[]): RunnerPolicy =>
  (state, rng, tick) => policies.flatMap((policy) => policy(state, rng, tick))

const transfersRule: RunnerPolicy = insist(
  () => ({ kind: 'setSpendingRule', programme: 'transfers', mode: 'gdpShare', value: 0.15 }),
  (state) => state.gov.spendingRules.transfers.kind === 'gdpShare',
)

/** Every order pointing the same way, held for the century: the closest thing
 * to an investment-promotion programme the existing cabinet can write. */
const openForBusiness: RunnerPolicy = both(
  dialAt('taxRates.tariff', taxRate('tariff'), 0),
  dialAt('taxRates.corporate', taxRate('corporate'), 0.05),
  capacityPolicy(['administrative']),
)

export const scenarios: readonly Scenario[] = [
  { id: 'passive' },
  {
    id: 'zero-tariff',
    policy: dialAt('taxRates.tariff', taxRate('tariff'), 0),
    landed: (state) => state.gov.dials.taxRates.tariff === 0,
  },
  {
    id: 'tariff-40%',
    policy: dialAt('taxRates.tariff', taxRate('tariff'), 0.4),
    landed: (state) => state.gov.dials.taxRates.tariff === 0.4,
  },
  {
    id: 'corporate-tax-0',
    policy: dialAt('taxRates.corporate', taxRate('corporate'), 0),
    landed: (state) => state.gov.dials.taxRates.corporate === 0,
  },
  {
    id: 'corporate-tax-50%',
    policy: dialAt('taxRates.corporate', taxRate('corporate'), 0.5),
    landed: (state) => state.gov.dials.taxRates.corporate === 0.5,
  },
  {
    id: 'zero-policy-rate',
    policy: dialAt('policyRate', (state) => state.gov.dials.policyRate, 0),
    landed: (state) => state.gov.dials.policyRate === 0,
  },
  {
    id: 'transfers-15%GDP',
    policy: transfersRule,
    landed: (state) => state.gov.spendingRules.transfers.kind === 'gdpShare',
  },
  {
    id: 'research-5%GDP',
    // The catch-up term is terrain to an order but not to a programme: closing
    // the technique gap is what research is FOR, and the flow reads the gap.
    policy: insist(
      () => ({ kind: 'setSpendingRule', programme: 'research', mode: 'gdpShare', value: 0.05 }),
      (state) => state.gov.spendingRules.research.kind === 'gdpShare',
    ),
    landed: (state) => state.gov.spendingRules.research.kind === 'gdpShare',
  },
  {
    id: 'open-border',
    // The size term is a population elasticity, and the border is a dial.
    policy: dialAt('immigrationLimit', (state) => state.gov.dials.immigrationLimit, IMMIGRATION_LIMIT_MAX),
    landed: (state) => state.gov.dials.immigrationLimit === IMMIGRATION_LIMIT_MAX,
  },
  {
    id: 'closed-border',
    policy: dialAt('immigrationLimit', (state) => state.gov.dials.immigrationLimit, 0),
    landed: (state) => state.gov.dials.immigrationLimit === 0,
  },
  {
    id: 'bank-capital-15%',
    // The crisis multiplier is the flow's sharpest term; the macroprudential
    // floor is the only order that changes how often it is reached.
    policy: dialAt('capitalRequirement', (state) => state.gov.dials.capitalRequirement, 0.15),
    landed: (state) => state.gov.dials.capitalRequirement === 0.15,
  },
  { id: 'admin-capacity', policy: capacityPolicy(['administrative']) },
  { id: 'tax-capacity', policy: capacityPolicy(['tax']) },
  { id: 'all-capacities', policy: developmentalPolicy },
  {
    id: 'open-for-business',
    policy: openForBusiness,
    landed: (state) =>
      state.gov.dials.taxRates.tariff === 0 && state.gov.dials.taxRates.corporate === 0.05,
  },
  { id: 'random-policy', policy: randomPolicy },
]
