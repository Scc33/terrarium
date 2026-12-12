import { rngFor, TICK_ORDER, type CapacityId, type TrueState } from '../../../packages/engine/src/index'
import {
  CONF_NEUTRAL,
  FDI_CATCHUP_FLOOR,
  FDI_NORMAL_AFTER_TAX_PROFIT_SHARE,
} from '../../../packages/engine/src/constants'
import { SECTOR_IDS } from '../../../packages/engine/src/state/schema'

// ---------- the pure step, re-run under a counterfactual ----------

const FDI_INDEX = TICK_ORDER.findIndex((candidate) => candidate.name === 'foreignInvestment')
const FDI_STEP = TICK_ORDER[FDI_INDEX]

/**
 * The exact state `foreignInvestment` will read this quarter.
 *
 * Every counterfactual below is a ratio between the step run on one state and
 * the step run on a neutralized copy of it, so the state has to be the step's
 * own INPUT. The end-of-tick state is not: `production` and `prices` have
 * since recomputed profits, nominal GDP and inflation, and `labor` has already
 * added this quarter's inflow to the foreign-owned stock — which would have
 * the saturation term reading its own output.
 *
 * `RunObserver` has no per-step hook, so the prefix of the versioned tick is
 * re-run here from the post-order state. That is exact rather than
 * approximate: the steps are pure and each draws from a substream keyed by
 * (seed, step name, tick), so this reproduces what `step` is about to compute.
 * The prefix is taken from `TICK_ORDER` itself, so a step inserted ahead of
 * foreign investment joins it without an edit here.
 */
export function fdiStepInput(state: TrueState): TrueState {
  let current = state
  for (let index = 0; index < FDI_INDEX; index++) {
    const pipelineStep = TICK_ORDER[index]
    current = pipelineStep.run(
      current,
      rngFor(current.meta.seed, pipelineStep.name, current.meta.tick),
    )
  }
  return current
}

/** Inward FDI as a share of nominal GDP, as the office's own worksheet takes
 * it: both sides quarterly, so the ratio is already the annual convention. */
export function fdiShare(state: TrueState): number {
  const after = FDI_STEP.run(state, rngFor(state.meta.seed, FDI_STEP.name, state.meta.tick))
  return after.flows.foreignDirectInvestmentValue / Math.max(after.flows.nominalGdp, 1e-9)
}

type Edit = (state: TrueState) => TrueState

const withDial = (path: 'corporate' | 'tariff', value: number): Edit =>
  (state) => ({
    ...state,
    gov: {
      ...state.gov,
      dials: {
        ...state.gov.dials,
        taxRates: { ...state.gov.dials.taxRates, [path]: value },
      },
    },
  })

const withCapacity = (target: CapacityId, value: number): Edit =>
  (state) => ({
    ...state,
    gov: { ...state.gov, capacity: { ...state.gov.capacity, [target]: value } },
  })

/** Scale every sector's export order so the value share of nominal GDP lands
 * on the flow's own neutral point. Reads state; re-derives no FDI arithmetic. */
const withExportShare = (target: number): Edit => (state) => {
  const value = SECTOR_IDS.reduce(
    (sum, id) => sum + state.market.prices[id] * state.flows.exportsReal[id],
    0,
  )
  const scale = (target * Math.max(state.flows.nominalGdp, 1e-9)) / Math.max(value, 1e-9)
  return {
    ...state,
    flows: {
      ...state.flows,
      exportsReal: Object.fromEntries(
        SECTOR_IDS.map((id) => [id, state.flows.exportsReal[id] * scale]),
      ) as TrueState['flows']['exportsReal'],
    },
  }
}

/** Close every sector's technique gap, which puts the catch-up term on its
 * floor rather than on 1 — hence the FDI_CATCHUP_FLOOR in the reading below. */
const closeTechGap: Edit = (state) => ({
  ...state,
  tech: {
    ...state.tech,
    attained: Object.fromEntries(
      SECTOR_IDS.map((id) => [id, Number.POSITIVE_INFINITY]),
    ) as TrueState['tech']['attained'],
  },
})

/**
 * What an order can do about a term. Deliberately three-way rather than a
 * terrain/not-terrain boolean: catch-up room and ownership saturation look
 * sealed from the cabinet desk and are not — research closes the technique gap
 * the flow is reading, which is why funding it LOWERS the inflow, and every
 * policy that attracts capital fills the saturation term that then repels it.
 * Calling those terrain would answer this study's central question wrongly.
 */
export type Reach =
  /** a dial or a capacity order moves this term and nothing else */
  | 'ordered'
  /** only reachable as a by-product of some other policy */
  | 'indirect'
  /** no order reaches it at all */
  | 'sealed'

interface Factor {
  id: string
  /** what the neutralizing edit sets the factor to; the realized value is
   * `base / neutralized × pinned` */
  pinned: number
  neutralize: Edit
  reach: Reach
}

export const FACTORS: readonly Factor[] = [
  {
    id: 'tariff',
    pinned: 1,
    reach: 'ordered',
    neutralize: withDial('tariff', 0),
  },
  {
    id: 'corporate return',
    pinned: 1,
    reach: 'ordered',
    // The return term is 1 at the normal after-tax profit share, so it is
    // neutralized by moving the profits rather than the rate: the rate the
    // government sets is only half of what an investor is looking at.
    neutralize: (state) => {
      const positive = SECTOR_IDS.reduce((sum, id) => sum + Math.max(0, state.flows.profits[id]), 0)
      const target =
        (FDI_NORMAL_AFTER_TAX_PROFIT_SHARE * Math.max(state.flows.nominalGdp, 1e-9)) /
        Math.max(1 - state.gov.dials.taxRates.corporate, 1e-9)
      const scale = target / Math.max(positive, 1e-9)
      return {
        ...state,
        gov: {
          ...state.gov,
          // taxEfficiency(1) = 1, so the posted rate is the collected rate and
          // the algebra above is exact.
          capacity: { ...state.gov.capacity, tax: 1 },
        },
        flows: {
          ...state.flows,
          profits: Object.fromEntries(
            SECTOR_IDS.map((id) => [id, Math.max(0, state.flows.profits[id]) * scale]),
          ) as TrueState['flows']['profits'],
        },
      }
    },
  },
  { id: 'administration', pinned: 1, reach: 'ordered', neutralize: withCapacity('administrative', 1) },
  { id: 'export intensity', pinned: 1, reach: 'indirect', neutralize: withExportShare(0.15) },
  {
    id: 'business confidence',
    pinned: 1,
    reach: 'indirect',
    neutralize: (state) => ({
      ...state,
      ledger: {
        ...state.ledger,
        confidence: { ...state.ledger.confidence, business: CONF_NEUTRAL },
      },
    }),
  },
  {
    id: 'price stability',
    pinned: 1,
    reach: 'indirect',
    neutralize: (state) => ({ ...state, flows: { ...state.flows, inflationQ: 0 } }),
  },
  {
    id: 'banking crisis',
    pinned: 1,
    // the bank-capital floor is a dial, but it reaches this term only by
    // changing how often a crisis happens at all
    reach: 'indirect',
    neutralize: (state) => ({ ...state, finance: { ...state.finance, crisisQtrsLeft: 0 } }),
  },
  {
    id: 'catch-up room',
    pinned: FDI_CATCHUP_FLOOR,
    // research closes this gap; that is what the research arm measures
    reach: 'indirect',
    neutralize: closeTechGap,
  },
  {
    id: 'ownership saturation',
    pinned: 1,
    // filled by the inflow every successful FDI policy produces
    reach: 'indirect',
    neutralize: (state) => ({
      ...state,
      external: { ...state.external, foreignOwnedCapital: 0 },
    }),
  },
  {
    id: 'foreign cycle',
    pinned: 1,
    reach: 'sealed',
    neutralize: (state) => ({
      ...state,
      external: {
        ...state.external,
        world: {
          ...state.external.world,
          partners: state.external.world.partners.map((partner) => ({ ...partner, activity: 1 })),
        },
      },
    }),
  },
]

/** Player-legal single orders, priced instantaneously against the state as it
 * stands. `capacity` entries are not orders — `investCapacity` buys a fraction
 * of a point per quarter — so they are labelled as the channel's bound. */
interface MarginalOrder {
  id: string
  edit: Edit
  order: boolean
}

export const MARGINAL_ORDERS: readonly MarginalOrder[] = [
  { id: 'tariff -> 0 (from 10%)', edit: withDial('tariff', 0), order: true },
  { id: 'tariff -> 40%', edit: withDial('tariff', 0.4), order: true },
  { id: 'tariff -> 100% (max)', edit: withDial('tariff', 1), order: true },
  { id: 'corporate tax -> 0 (from 20%)', edit: withDial('corporate', 0), order: true },
  { id: 'corporate tax -> 50%', edit: withDial('corporate', 0.5), order: true },
  { id: 'corporate tax -> 80% (max)', edit: withDial('corporate', 0.8), order: true },
  { id: 'administration -> 1.00', edit: withCapacity('administrative', 1), order: false },
  { id: 'administration -> 0.05', edit: withCapacity('administrative', 0.05), order: false },
  { id: 'tax office -> 1.00', edit: withCapacity('tax', 1), order: false },
  {
    id: 'tariff 0 + corporate 5% + admin 1.00',
    edit: (state) =>
      withCapacity('administrative', 1)(withDial('corporate', 0.05)(withDial('tariff', 0)(state))),
    order: false,
  },
]
