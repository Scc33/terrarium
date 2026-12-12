/** Bounds, scales and immutable updates shared by quotes and enacted orders. */
import {
  ASSET_PURCHASE_RATE_DIAL_SCALE,
  ASSET_PURCHASE_RATE_MAX,
  CAPITAL_REQUIREMENT_DIAL_SCALE,
  CAPITAL_REQUIREMENT_MAX,
  CAPITAL_REQUIREMENT_MIN,
  DEBT_MATURITY_DIAL_SCALE,
  FX_INTERVENTION_DIAL_SCALE,
  FX_INTERVENTION_MAX,
  IMMIGRATION_LIMIT_DIAL_SCALE,
  IMMIGRATION_LIMIT_MAX,
  POLICY_RATE_DIAL_MAX,
  POLICY_RATE_DIAL_SCALE,
  SPENDING_DIAL_MAX_GDP_SHARE,
  SPENDING_DIAL_SCALE_GDP_SHARE,
  SUBSIDY_DIAL_MAX_GDP_SHARE,
  SUBSIDY_DIAL_SCALE_GDP_SHARE,
  SURPLUS_PAYOUT_DIAL_SCALE,
  TAX_RATE_CORPORATE_MAX,
  TAX_RATE_FUEL_MAX,
  TAX_RATE_INCOME_MAX,
  TAX_RATE_TARIFF_MAX,
} from '../constants'
import { SECTOR_IDS, type SectorId, type TrueState } from '../state/schema'
import type { DialPath } from './types'

interface DialSpec {
  get(s: TrueState): number
  set(s: TrueState, v: number): TrueState
  min: number
  max(s: TrueState): number
  /** denominator for the PC cost of a change */
  scale(s: TrueState): number
}

const rate = (key: 'income' | 'corporate' | 'tariff' | 'fuel', max: number): DialSpec => ({
  get: (s) => s.gov.dials.taxRates[key],
  set: (s, v) => ({
    ...s,
    gov: { ...s.gov, dials: { ...s.gov.dials, taxRates: { ...s.gov.dials.taxRates, [key]: v } } },
  }),
  min: 0,
  max: () => max,
  scale: () => 1,
})

const spend = (key: 'transfers' | 'procurement' | 'investment' | 'research'): DialSpec => ({
  get: (s) => s.gov.dials.spending[key],
  set: (s, v) => ({
    ...s,
    gov: {
      ...s.gov,
      dials: { ...s.gov.dials, spending: { ...s.gov.dials.spending, [key]: v } },
      // Legacy `setDial` spending actions remain valid save inputs. Their
      // semantics are exactly the old semantics: vote a fixed cash amount.
      spendingRules: {
        ...s.gov.spendingRules,
        [key]: { kind: 'fixed', amount: v, votedAt: s.meta.tick },
      },
    },
  }),
  min: 0,
  // you can announce a UBI your tax base can't support — the game never says no
  max: (s) => s.flows.nominalGdp * SPENDING_DIAL_MAX_GDP_SHARE,
  scale: (s) => SPENDING_DIAL_SCALE_GDP_SHARE * s.flows.nominalGdp,
})

const subsidy = (sid: SectorId): DialSpec => ({
  get: (s) => s.gov.dials.subsidies[sid] ?? 0,
  set: (s, v) => ({
    ...s,
    gov: { ...s.gov, dials: { ...s.gov.dials, subsidies: { ...s.gov.dials.subsidies, [sid]: v } } },
  }),
  min: 0,
  max: (s) => SUBSIDY_DIAL_MAX_GDP_SHARE * s.flows.nominalGdp,
  scale: (s) => SUBSIDY_DIAL_SCALE_GDP_SHARE * s.flows.nominalGdp,
})

export const DIALS: Record<DialPath, DialSpec> = {
  debtMaturity: {
    get: (s) => s.gov.dials.debtMaturity,
    set: (s, v) => ({ ...s, gov: { ...s.gov, dials: { ...s.gov.dials, debtMaturity: v } } }),
    min: 0,
    max: () => 1,
    scale: () => DEBT_MATURITY_DIAL_SCALE,
  },
  'taxRates.income': rate('income', TAX_RATE_INCOME_MAX),
  'taxRates.corporate': rate('corporate', TAX_RATE_CORPORATE_MAX),
  'taxRates.tariff': rate('tariff', TAX_RATE_TARIFF_MAX),
  'taxRates.fuel': rate('fuel', TAX_RATE_FUEL_MAX),
  'spending.transfers': spend('transfers'),
  'spending.procurement': spend('procurement'),
  'spending.investment': spend('investment'),
  'spending.research': spend('research'),
  immigrationLimit: {
    get: (s) => s.gov.dials.immigrationLimit,
    set: (s, v) => ({
      ...s,
      gov: { ...s.gov, dials: { ...s.gov.dials, immigrationLimit: v } },
    }),
    min: 0,
    max: () => IMMIGRATION_LIMIT_MAX,
    scale: () => IMMIGRATION_LIMIT_DIAL_SCALE,
  },
  policyRate: {
    get: (s) => s.gov.dials.policyRate,
    set: (s, v) => ({ ...s, gov: { ...s.gov, dials: { ...s.gov.dials, policyRate: v } } }),
    min: 0,
    max: () => POLICY_RATE_DIAL_MAX,
    scale: () => POLICY_RATE_DIAL_SCALE,
  },
  assetPurchaseRate: {
    get: (s) => s.gov.dials.assetPurchaseRate,
    set: (s, v) => ({
      ...s,
      gov: { ...s.gov, dials: { ...s.gov.dials, assetPurchaseRate: v } },
    }),
    min: 0,
    max: () => ASSET_PURCHASE_RATE_MAX,
    scale: () => ASSET_PURCHASE_RATE_DIAL_SCALE,
  },
  fxIntervention: {
    get: (s) => s.gov.dials.fxIntervention,
    set: (s, v) => ({ ...s, gov: { ...s.gov, dials: { ...s.gov.dials, fxIntervention: v } } }),
    // The only signed dial on the desk, and the sign is the lever: buy the
    // currency down, or sell reserves to hold it up.
    min: -FX_INTERVENTION_MAX,
    max: () => FX_INTERVENTION_MAX,
    scale: () => FX_INTERVENTION_DIAL_SCALE,
  },
  surplusPayout: {
    get: (s) => s.gov.dials.surplusPayout,
    set: (s, v) => ({ ...s, gov: { ...s.gov, dials: { ...s.gov.dials, surplusPayout: v } } }),
    min: 0,
    max: () => 1,
    scale: () => SURPLUS_PAYOUT_DIAL_SCALE,
  },
  capitalRequirement: {
    get: (s) => s.gov.dials.capitalRequirement,
    set: (s, v) => ({
      ...s,
      gov: { ...s.gov, dials: { ...s.gov.dials, capitalRequirement: v } },
    }),
    min: CAPITAL_REQUIREMENT_MIN,
    max: () => CAPITAL_REQUIREMENT_MAX,
    scale: () => CAPITAL_REQUIREMENT_DIAL_SCALE,
  },
  ...(Object.fromEntries(SECTOR_IDS.map((sid) => [`subsidies.${sid}`, subsidy(sid)])) as Record<
    `subsidies.${SectorId}`,
    DialSpec
  >),
}
