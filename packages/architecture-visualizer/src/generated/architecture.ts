import type { ArchitectureSnapshot } from '../model'

// Generated from the repository by scripts/generate.ts. Do not edit by hand.
export const architecture = {
  "version": 1,
  "revision": "e92c69f",
  "repoRoot": "../..",
  "packages": [
    {
      "id": "engine",
      "name": "@terrarium/engine",
      "description": "Pure deterministic simulation, action legality, state, and the ordered quarterly tick.",
      "moduleCount": 67,
      "lines": 17660
    },
    {
      "id": "fixtures",
      "name": "@terrarium/fixtures",
      "description": "Shared country recipes and named action scripts used by tests and the runner.",
      "moduleCount": 3,
      "lines": 60
    },
    {
      "id": "observation",
      "name": "@terrarium/observation",
      "description": "Presentation-only projection from engine prints to the player-visible contract.",
      "moduleCount": 5,
      "lines": 1210
    },
    {
      "id": "runner",
      "name": "@terrarium/runner",
      "description": "Headless execution and balance sweeps over the same public engine API.",
      "moduleCount": 16,
      "lines": 3207
    },
    {
      "id": "ui",
      "name": "@terrarium/ui",
      "description": "War-room interface; the worker is its only engine host and components consume published state.",
      "moduleCount": 131,
      "lines": 21094
    }
  ],
  "modules": [
    {
      "id": "packages/engine/src/actions/apply.ts",
      "label": "apply",
      "packageId": "engine",
      "category": "Actions",
      "summary": "Action application. Validates legality (dial bounds, PC affordability) and rejects loudly — an illegal action in a replay means a bug or a version mismatch, never a silent skip (§5).",
      "lines": 554,
      "exports": [
        {
          "name": "IllegalActionError",
          "kind": "class",
          "path": "packages/engine/src/actions/apply.ts",
          "line": 74
        },
        {
          "name": "reformWindowOpen",
          "kind": "function",
          "path": "packages/engine/src/actions/apply.ts",
          "line": 78
        },
        {
          "name": "vetoMultiplier",
          "kind": "function",
          "path": "packages/engine/src/actions/apply.ts",
          "line": 96
        },
        {
          "name": "politicalCostOfAction",
          "kind": "function",
          "path": "packages/engine/src/actions/apply.ts",
          "line": 275
        },
        {
          "name": "applyAction",
          "kind": "function",
          "path": "packages/engine/src/actions/apply.ts",
          "line": 372
        }
      ],
      "imports": [
        "packages/engine/src/actions/dials.ts",
        "packages/engine/src/actions/dispatch.ts",
        "packages/engine/src/actions/types.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/spending.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/interregnum.ts"
      ],
      "path": "packages/engine/src/actions/apply.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/actions/dials.ts",
      "label": "dials",
      "packageId": "engine",
      "category": "Actions",
      "summary": "Bounds, scales and immutable updates shared by quotes and enacted orders.",
      "lines": 154,
      "exports": [
        {
          "name": "DIALS",
          "kind": "constant",
          "path": "packages/engine/src/actions/dials.ts",
          "line": 80
        }
      ],
      "imports": [
        "packages/engine/src/actions/types.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts"
      ],
      "path": "packages/engine/src/actions/dials.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/actions/dispatch.ts",
      "label": "dispatch",
      "packageId": "engine",
      "category": "Actions",
      "summary": "",
      "lines": 58,
      "exports": [
        {
          "name": "withDispatch",
          "kind": "function",
          "path": "packages/engine/src/actions/dispatch.ts",
          "line": 20
        },
        {
          "name": "REFORM_EVENTS",
          "kind": "constant",
          "path": "packages/engine/src/actions/dispatch.ts",
          "line": 30
        },
        {
          "name": "STATUTE_EVENTS",
          "kind": "constant",
          "path": "packages/engine/src/actions/dispatch.ts",
          "line": 40
        }
      ],
      "imports": [
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts"
      ],
      "path": "packages/engine/src/actions/dispatch.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/actions/types.ts",
      "label": "types",
      "packageId": "engine",
      "category": "Actions",
      "summary": "",
      "lines": 54,
      "exports": [
        {
          "name": "DialPath",
          "kind": "type",
          "path": "packages/engine/src/actions/types.ts",
          "line": 14
        },
        {
          "name": "Action",
          "kind": "type",
          "path": "packages/engine/src/actions/types.ts",
          "line": 32
        },
        {
          "name": "TurnActions",
          "kind": "interface",
          "path": "packages/engine/src/actions/types.ts",
          "line": 48
        },
        {
          "name": "ActionLog",
          "kind": "type",
          "path": "packages/engine/src/actions/types.ts",
          "line": 53
        }
      ],
      "imports": [
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/actions/dials.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/interregnum.ts"
      ],
      "path": "packages/engine/src/actions/types.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/constants.ts",
      "label": "constants",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "Tuning knobs. Every behavioral constant in the sim lives here so balance work happens in one file. Values target a stable passive run for a mid-poor 1946 economy (the long-run stability criterion).",
      "lines": 2110,
      "exports": [
        {
          "name": "NORMAL_UNIFORM_DRAWS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 24
        },
        {
          "name": "NORMAL_UNIFORM_BITS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 26
        },
        {
          "name": "NORMAL_UNIFORM_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 27
        },
        {
          "name": "CAPITAL_ELASTICITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 29
        },
        {
          "name": "LABOR_ELASTICITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 30
        },
        {
          "name": "DEPRECIATION_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 31
        },
        {
          "name": "UTILIZATION_AT_INIT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 32
        },
        {
          "name": "NORMAL_UTILIZATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 34
        },
        {
          "name": "GOV_PROCUREMENT_MANUF_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 36
        },
        {
          "name": "GOV_PROCUREMENT_SERVICES_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 37
        },
        {
          "name": "GOV_RESEARCH_MANUF_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 39
        },
        {
          "name": "GOV_RESEARCH_SERVICES_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 40
        },
        {
          "name": "INVESTMENT_DEMAND_MANUF_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 42
        },
        {
          "name": "INVESTMENT_DEMAND_SERVICES_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 43
        },
        {
          "name": "NOMINAL_GDP_FLOOR_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 45
        },
        {
          "name": "INVESTMENT_ALLOCATION_NEUTRAL_UTILIZATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 50
        },
        {
          "name": "INVESTMENT_ALLOCATION_PRESSURE_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 53
        },
        {
          "name": "IO_COEFF",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 57
        },
        {
          "name": "TATONNEMENT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 66
        },
        {
          "name": "SLACK_GAIN_RATIO",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 73
        },
        {
          "name": "UNIT_COST_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 76
        },
        {
          "name": "PRICE_DRIFT_EXPECTATIONS_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 79
        },
        {
          "name": "PRICE_NOISE_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 81
        },
        {
          "name": "PRICE_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 83
        },
        {
          "name": "EMPLOYMENT_ADJUST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 86
        },
        {
          "name": "HIRING_DEMAND_CAP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 90
        },
        {
          "name": "EMPLOYMENT_CEILING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 102
        },
        {
          "name": "OVERQUALIFIED_HIRING_PREFERENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 104
        },
        {
          "name": "WAGE_DEMAND_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 105
        },
        {
          "name": "WAGE_INFLATION_PASSTHROUGH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 106
        },
        {
          "name": "NATURAL_UNEMPLOYMENT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 109
        },
        {
          "name": "WAGE_SLACK_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 110
        },
        {
          "name": "TFP_SLACK_GATE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 114
        },
        {
          "name": "WAGE_MAX_UP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 117
        },
        {
          "name": "WAGE_MAX_DOWN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 118
        },
        {
          "name": "WAGE_ABSOLUTE_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 121
        },
        {
          "name": "LABOR_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 122
        },
        {
          "name": "PARTICIPATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 124
        },
        {
          "name": "LABOR_SOURCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 144
        },
        {
          "name": "SKILL_RANK",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 171
        },
        {
          "name": "MPC",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 180
        },
        {
          "name": "SAVINGS_DRAWDOWN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 187
        },
        {
          "name": "CONSUMPTION_CURRENT_INCOME_WEIGHT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 191
        },
        {
          "name": "CONSUMPTION_HABIT_WEIGHT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 192
        },
        {
          "name": "CONSUMPTION_WEIGHTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 196
        },
        {
          "name": "ENGEL_ELASTICITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 233
        },
        {
          "name": "HOUSEHOLD_SUBSTITUTION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 259
        },
        {
          "name": "ENGEL_INCOME_RATIO_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 263
        },
        {
          "name": "ENGEL_INCOME_RATIO_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 264
        },
        {
          "name": "CONSUMPTION_WEIGHT_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 269
        },
        {
          "name": "FARM_GATE_ELASTICITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 278
        },
        {
          "name": "FOOD_MARGIN_SECTORS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 279
        },
        {
          "name": "PROFIT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 288
        },
        {
          "name": "BOND_HOLDING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 297
        },
        {
          "name": "TRANSFER_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 306
        },
        {
          "name": "HABITUAL_INCOME_EMA_PERSISTENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 318
        },
        {
          "name": "HABITUAL_INCOME_EMA_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 319
        },
        {
          "name": "POVERTY_LINE_REAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 325
        },
        {
          "name": "taxEfficiency",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 329
        },
        {
          "name": "adminEffectiveness",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 331
        },
        {
          "name": "TARIFF_EFF_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 334
        },
        {
          "name": "TARIFF_EFF_CAPACITY_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 335
        },
        {
          "name": "FUEL_EFF_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 338
        },
        {
          "name": "FUEL_EFF_CAPACITY_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 339
        },
        {
          "name": "BOND_MARKET_DEPTH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 341
        },
        {
          "name": "DEBT_CEILING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 343
        },
        {
          "name": "DEBT_RISK_PREMIUM_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 345
        },
        {
          "name": "RISK_PREMIUM_SLOPE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 346
        },
        {
          "name": "SOVEREIGN_PRIVATE_PREMIUM_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 348
        },
        {
          "name": "FUND_YIELD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 363
        },
        {
          "name": "BOND_CROWDING_RATE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 366
        },
        {
          "name": "YIELD_MATURITY_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 368
        },
        {
          "name": "YIELD_POLICY_MEMORY_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 372
        },
        {
          "name": "YIELD_POLICY_REVERSION_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 373
        },
        {
          "name": "YIELD_TERM_PREMIUM_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 374
        },
        {
          "name": "YIELD_TERM_PREMIUM_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 375
        },
        {
          "name": "QE_HOLDING_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 376
        },
        {
          "name": "QE_ANNOUNCEMENT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 377
        },
        {
          "name": "SHORT_QE_TRANSMISSION_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 378
        },
        {
          "name": "DEBT_MATURITY_DEFAULT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 379
        },
        {
          "name": "DEBT_BALANCED_SHORT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 380
        },
        {
          "name": "DEBT_BALANCED_MEDIUM_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 381
        },
        {
          "name": "DEBT_BALANCED_LONG_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 382
        },
        {
          "name": "DEBT_MATURITY_DIAL_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 383
        },
        {
          "name": "domesticBondFundingShare",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 384
        },
        {
          "name": "CAPACITY_COST_PER_POINT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 388
        },
        {
          "name": "CAPACITY_BUILD_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 389
        },
        {
          "name": "HOUSEHOLD_SURVEY_FUNDED_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 394
        },
        {
          "name": "WEALTH_SURVEY_FUNDED_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 394
        },
        {
          "name": "WEALTH_SURVEY_RELATIVE_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 394
        },
        {
          "name": "LABOUR_SURVEY_FUNDED_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 395
        },
        {
          "name": "HUMAN_DEVELOPMENT_LIFE_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 401
        },
        {
          "name": "HUMAN_DEVELOPMENT_LIFE_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 402
        },
        {
          "name": "HUMAN_DEVELOPMENT_INCOME_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 403
        },
        {
          "name": "HUMAN_DEVELOPMENT_INCOME_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 404
        },
        {
          "name": "INDICATOR_FUNDED_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 408
        },
        {
          "name": "INDUSTRY_CENSUS_FUNDED_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 497
        },
        {
          "name": "INDUSTRY_VALUE_ADDED_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 505
        },
        {
          "name": "INDUSTRY_EMPLOYMENT_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 507
        },
        {
          "name": "LABOUR_JOBLESS_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 508
        },
        {
          "name": "LABOUR_UNDEREMPLOYED_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 509
        },
        {
          "name": "HOUSEHOLD_INCOME_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 512
        },
        {
          "name": "HOUSEHOLD_POVERTY_GAP_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 516
        },
        {
          "name": "STAT_REVISION_SETTLING_RATE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 524
        },
        {
          "name": "STAT_NOISE_CAPACITY_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 529
        },
        {
          "name": "STAT_FAST_LAG_CAPACITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 532
        },
        {
          "name": "STAT_ERROR_BAND_CAPACITY_GATE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 536
        },
        {
          "name": "STAT_ERROR_BAND_Z",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 539
        },
        {
          "name": "STAT_GDP_LEVEL_RELATIVE_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 543
        },
        {
          "name": "STAT_REVISION_DELAYS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 546
        },
        {
          "name": "STAT_LAGS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 548
        },
        {
          "name": "CAPACITY_DECAY_BY_ID",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 552
        },
        {
          "name": "CONF_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 560
        },
        {
          "name": "CONF_ADAPT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 561
        },
        {
          "name": "CONF_MPC_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 562
        },
        {
          "name": "CONF_INV_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 563
        },
        {
          "name": "CONF_CONSUMER_TREND_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 566
        },
        {
          "name": "CONF_CONSUMER_UNEMPLOYMENT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 567
        },
        {
          "name": "CONF_BUSINESS_UTILIZATION_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 570
        },
        {
          "name": "CONF_BUSINESS_PROFIT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 571
        },
        {
          "name": "CONF_BUSINESS_PROFIT_REFERENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 572
        },
        {
          "name": "EXPECTATION_ADAPT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 575
        },
        {
          "name": "PRINT_PRICE_PRESSURE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 576
        },
        {
          "name": "INFLATION_EXPECTATIONS_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 577
        },
        {
          "name": "INFLATION_EXPECTATIONS_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 578
        },
        {
          "name": "INVESTMENT_RATE_SENSITIVITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 579
        },
        {
          "name": "NATURAL_REAL_RATE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 580
        },
        {
          "name": "INVESTMENT_SLACK_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 584
        },
        {
          "name": "INVESTMENT_NORMAL_UTILIZATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 588
        },
        {
          "name": "INVESTMENT_UTIL_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 589
        },
        {
          "name": "INVESTMENT_FACTOR_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 590
        },
        {
          "name": "INVESTMENT_FACTOR_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 591
        },
        {
          "name": "FDI_BASE_ANNUAL_GDP_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 598
        },
        {
          "name": "FDI_REFERENCE_POPULATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 602
        },
        {
          "name": "FDI_SIZE_ELASTICITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 603
        },
        {
          "name": "FDI_OPENNESS_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 605
        },
        {
          "name": "FDI_OPENNESS_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 606
        },
        {
          "name": "FDI_CATCHUP_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 607
        },
        {
          "name": "FDI_CATCHUP_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 608
        },
        {
          "name": "FDI_CATCHUP_FACTOR_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 610
        },
        {
          "name": "FDI_CATCHUP_FACTOR_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 611
        },
        {
          "name": "FDI_NORMAL_AFTER_TAX_PROFIT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 614
        },
        {
          "name": "FDI_RETURN_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 615
        },
        {
          "name": "FDI_RETURN_FACTOR_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 617
        },
        {
          "name": "FDI_RETURN_FACTOR_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 618
        },
        {
          "name": "FDI_CONFIDENCE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 619
        },
        {
          "name": "FDI_CONFIDENCE_FACTOR_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 621
        },
        {
          "name": "FDI_CONFIDENCE_FACTOR_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 622
        },
        {
          "name": "FDI_EXPORT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 623
        },
        {
          "name": "FDI_REFERENCE_EXPORT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 626
        },
        {
          "name": "FDI_EXPORT_FACTOR_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 627
        },
        {
          "name": "FDI_EXPORT_FACTOR_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 628
        },
        {
          "name": "FDI_IMPORTED_CAPITAL_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 631
        },
        {
          "name": "FDI_PRICE_INSTABILITY_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 635
        },
        {
          "name": "FDI_PRICE_INSTABILITY_DRAG",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 636
        },
        {
          "name": "FDI_MACRO_STABILITY_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 638
        },
        {
          "name": "FDI_OWNERSHIP_SATURATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 641
        },
        {
          "name": "FDI_OPENING_OWNERSHIP_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 642
        },
        {
          "name": "FDI_CRISIS_MULTIPLIER",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 645
        },
        {
          "name": "FDI_PROFIT_REMIT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 648
        },
        {
          "name": "FDI_ADMIN_FACTOR_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 651
        },
        {
          "name": "FDI_ADMIN_FACTOR_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 652
        },
        {
          "name": "FDI_TARIFF_DRAG",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 655
        },
        {
          "name": "FDI_TARIFF_FACTOR_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 656
        },
        {
          "name": "FDI_CYCLE_WEIGHT_FINANCIAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 660
        },
        {
          "name": "FDI_CYCLE_WEIGHT_MANUFACTURING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 661
        },
        {
          "name": "FDI_CYCLE_WEIGHT_REGIONAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 662
        },
        {
          "name": "FDI_CYCLE_FACTOR_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 663
        },
        {
          "name": "FDI_CYCLE_FACTOR_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 664
        },
        {
          "name": "fdiStructuralAttraction",
          "kind": "function",
          "path": "packages/engine/src/constants.ts",
          "line": 670
        },
        {
          "name": "EMISSION_INTENSITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 696
        },
        {
          "name": "EMISSION_TECH_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 707
        },
        {
          "name": "POLLUTION_REFERENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 715
        },
        {
          "name": "POLLUTION_ADJUST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 722
        },
        {
          "name": "POLLUTION_MORTALITY_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 727
        },
        {
          "name": "POLLUTION_DROUGHT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 735
        },
        {
          "name": "POLLUTION_DROUGHT_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 737
        },
        {
          "name": "TURBULENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 747
        },
        {
          "name": "ENERGY_SHOCK_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 755
        },
        {
          "name": "ENERGY_SHOCK_JUMP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 756
        },
        {
          "name": "DROUGHT_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 758
        },
        {
          "name": "DROUGHT_SEVERITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 759
        },
        {
          "name": "DROUGHT_EXTRA_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 760
        },
        {
          "name": "WORLD_PRICE_REVERT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 763
        },
        {
          "name": "FRONTIER_ERAS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 769
        },
        {
          "name": "TECH_EXPOSURE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 778
        },
        {
          "name": "CATCHUP_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 786
        },
        {
          "name": "ABSORB_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 790
        },
        {
          "name": "ABSORB_EDU_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 791
        },
        {
          "name": "ABSORB_OPENNESS_WEIGHT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 792
        },
        {
          "name": "ABSORB_OPENNESS_CAP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 794
        },
        {
          "name": "FRONTIER_OWN_DRIFT_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 796
        },
        {
          "name": "TECH_ATTAINED_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 800
        },
        {
          "name": "TECH_ATTAINED_DEV_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 801
        },
        {
          "name": "RESEARCH_EFFECTIVE_SHARE_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 807
        },
        {
          "name": "RESEARCH_SKILL_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 808
        },
        {
          "name": "RESEARCH_CATCHUP_GAIN_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 812
        },
        {
          "name": "RESEARCH_FRONTIER_GAIN_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 817
        },
        {
          "name": "RESEARCH_FRONTIER_START",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 823
        },
        {
          "name": "RESEARCH_STOCK_DECAY_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 835
        },
        {
          "name": "BREAKTHROUGH_SIZE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 847
        },
        {
          "name": "BREAKTHROUGH_HAZARD_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 848
        },
        {
          "name": "FERT_EDU_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 853
        },
        {
          "name": "EDUCATION_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 854
        },
        {
          "name": "HUMAN_CAPITAL_ADJUST_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 858
        },
        {
          "name": "LIVING_STANDARD_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 864
        },
        {
          "name": "LIVING_STANDARD_LOG_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 869
        },
        {
          "name": "MEAN_LOG_CONSUMPTION_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 873
        },
        {
          "name": "MORT_BASE_ANNUAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 877
        },
        {
          "name": "MORT_INCOME_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 882
        },
        {
          "name": "MORT_SECULAR_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 884
        },
        {
          "name": "MORT_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 885
        },
        {
          "name": "MORT_CEILING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 888
        },
        {
          "name": "FERT_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 892
        },
        {
          "name": "FERT_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 893
        },
        {
          "name": "FERT_INCOME_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 894
        },
        {
          "name": "FERT_URBAN_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 895
        },
        {
          "name": "FERT_URBAN_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 898
        },
        {
          "name": "FERT_SURVIVAL_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 901
        },
        {
          "name": "FERT_SECULAR_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 902
        },
        {
          "name": "FERTILE_YEARS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 903
        },
        {
          "name": "MIG_WORLD_FRONTIER_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 910
        },
        {
          "name": "MIG_PERFORMANCE_GAIN_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 912
        },
        {
          "name": "MIG_PERFORMANCE_GAP_CAP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 914
        },
        {
          "name": "MIG_LABOR_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 916
        },
        {
          "name": "MIG_EMIGRATION_CAP_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 919
        },
        {
          "name": "IMMIGRATION_LIMIT_DEFAULT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 922
        },
        {
          "name": "IMMIGRATION_LIMIT_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 923
        },
        {
          "name": "MIG_LAND_FAVOR_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 928
        },
        {
          "name": "MIG_INDUSTRIAL_FAVOR_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 929
        },
        {
          "name": "MIG_UNION_FAVOR_LOSS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 930
        },
        {
          "name": "MIG_UNREST_FREE_RATE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 931
        },
        {
          "name": "UNREST_IMMIGRATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 932
        },
        {
          "name": "SUBSISTENCE_ABSORPTION_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 939
        },
        {
          "name": "SUBSISTENCE_CAP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 942
        },
        {
          "name": "URBANIZATION_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 945
        },
        {
          "name": "JOBS_PULL_UNEMPLOYMENT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 950
        },
        {
          "name": "PROFESSIONAL_SCHOOLING_ELASTICITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 972
        },
        {
          "name": "PROFESSIONAL_SHARE_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 985
        },
        {
          "name": "SCHOOLING_BASELINE_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 997
        },
        {
          "name": "PROFESSIONALIZATION_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1002
        },
        {
          "name": "BASE_WORKER_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1005
        },
        {
          "name": "WELFARE_DISCOUNT_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1009
        },
        {
          "name": "PROSPERITY_GRADE_CUTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1018
        },
        {
          "name": "LEGITIMACY_GRADE_ELECTIONS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1027
        },
        {
          "name": "LEGITIMACY_SUPPRESSION_CAPS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1034
        },
        {
          "name": "WORLD_WORKFORCE_ERAS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1049
        },
        {
          "name": "TRADE_ELASTICITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1056
        },
        {
          "name": "EXPORT_CAP_SHARE_OF_POTENTIAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1059
        },
        {
          "name": "EXPORT_BASE_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1065
        },
        {
          "name": "IMPORT_BASE_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1072
        },
        {
          "name": "RESERVES_INIT_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1079
        },
        {
          "name": "DEBT_TO_GDP_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1083
        },
        {
          "name": "INCOME_TAX_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1090
        },
        {
          "name": "CORPORATE_TAX_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1091
        },
        {
          "name": "TARIFF_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1092
        },
        {
          "name": "DEPRECIATION_WHEN_BROKE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1093
        },
        {
          "name": "INIT_TRANSFERS_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1098
        },
        {
          "name": "INIT_PROCUREMENT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1099
        },
        {
          "name": "INIT_INVESTMENT_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1100
        },
        {
          "name": "INIT_BUDGET_DEFICIT_FACTOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1102
        },
        {
          "name": "INIT_TARIFF_CAPACITY_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1105
        },
        {
          "name": "INIT_TARIFF_CAPACITY_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1106
        },
        {
          "name": "FDI_OPENING_OWNERSHIP_CAP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1109
        },
        {
          "name": "INIT_RETIREE_SAVINGS_MULTIPLE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1112
        },
        {
          "name": "INIT_HABIT_INCOME_DISCOUNT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1119
        },
        {
          "name": "INIT_APPROVAL_HONEYMOON",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1120
        },
        {
          "name": "INIT_INFLATION_EXPECTATIONS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1121
        },
        {
          "name": "INIT_UNEMPLOYMENT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1122
        },
        {
          "name": "FX_TARGET_ADJUST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1145
        },
        {
          "name": "FX_PARITY_PASSTHROUGH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1162
        },
        {
          "name": "FX_BALANCE_TILT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1184
        },
        {
          "name": "FX_BALANCE_NORM_ADAPT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1193
        },
        {
          "name": "FX_BALANCE_NORM_REVERT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1200
        },
        {
          "name": "FX_CARRY_TILT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1222
        },
        {
          "name": "POLICY_RATE_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1229
        },
        {
          "name": "FX_TILT_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1234
        },
        {
          "name": "FX_TILT_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1235
        },
        {
          "name": "FX_WOBBLE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1240
        },
        {
          "name": "FX_COVER_ADJUST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1252
        },
        {
          "name": "FX_RATE_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1261
        },
        {
          "name": "FX_RATE_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1262
        },
        {
          "name": "FX_INTERVENTION_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1268
        },
        {
          "name": "WORLD_PRICE_VOL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1270
        },
        {
          "name": "PARTNER_CYCLE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1284
        },
        {
          "name": "PARTNER_ACTIVITY_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1297
        },
        {
          "name": "PARTNER_ACTIVITY_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1298
        },
        {
          "name": "PARTNER_BOOM_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1299
        },
        {
          "name": "PARTNER_SLUMP_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1300
        },
        {
          "name": "EXPORT_DEMAND_WEIGHTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1304
        },
        {
          "name": "WORLD_SUPPLY_WEIGHTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1314
        },
        {
          "name": "WORLD_SUPPLY_PRICE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1323
        },
        {
          "name": "WORLD_PRICE_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1325
        },
        {
          "name": "WORLD_PRICE_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1326
        },
        {
          "name": "ASSET_REVERT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1343
        },
        {
          "name": "ASSET_FUND_PROFIT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1344
        },
        {
          "name": "ASSET_NORMAL_PROFIT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1345
        },
        {
          "name": "ASSET_FUND_RATE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1346
        },
        {
          "name": "ASSET_FUND_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1349
        },
        {
          "name": "ASSET_FUND_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1350
        },
        {
          "name": "ASSET_CREDIT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1355
        },
        {
          "name": "ASSET_SPIRITS_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1356
        },
        {
          "name": "ASSET_VOL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1357
        },
        {
          "name": "ASSET_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1358
        },
        {
          "name": "ASSET_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1359
        },
        {
          "name": "ASSET_BUBBLE_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1360
        },
        {
          "name": "CREDIT_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1363
        },
        {
          "name": "CREDIT_RATE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1364
        },
        {
          "name": "CREDIT_COLLATERAL_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1365
        },
        {
          "name": "CREDIT_SPIRITS_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1366
        },
        {
          "name": "CREDIT_ADJUST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1367
        },
        {
          "name": "CREDIT_RATIO_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1370
        },
        {
          "name": "CREDIT_RATIO_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1371
        },
        {
          "name": "CAPITAL_REQUIREMENT_DEFAULT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1375
        },
        {
          "name": "CAPITAL_REQUIREMENT_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1376
        },
        {
          "name": "CAPITAL_REQUIREMENT_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1377
        },
        {
          "name": "BANK_TARGET_RATIO",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1378
        },
        {
          "name": "BANK_MARGIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1379
        },
        {
          "name": "BANK_SPREAD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1380
        },
        {
          "name": "LOAN_LOSS_BASE_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1381
        },
        {
          "name": "BANK_DIVIDEND_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1382
        },
        {
          "name": "ASSET_PURCHASE_RATE_DEFAULT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1387
        },
        {
          "name": "ASSET_PURCHASE_RATE_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1388
        },
        {
          "name": "ASSET_PURCHASE_PRIVATE_RATE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1389
        },
        {
          "name": "CRISIS_LEVERAGE_SAFE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1394
        },
        {
          "name": "CRISIS_ASSET_SAFE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1395
        },
        {
          "name": "CRISIS_BASE_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1396
        },
        {
          "name": "CRISIS_FRAGILITY_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1397
        },
        {
          "name": "CRISIS_IMPORT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1400
        },
        {
          "name": "FINANCIAL_ACTIVITY_SAFE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1403
        },
        {
          "name": "CRISIS_DURATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1404
        },
        {
          "name": "CRISIS_SEVERITY_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1405
        },
        {
          "name": "CRISIS_SEVERITY_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1406
        },
        {
          "name": "CRISIS_SEVERITY_IMPORT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1407
        },
        {
          "name": "CRISIS_SEVERITY_MIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1408
        },
        {
          "name": "CRISIS_ASSET_CRASH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1409
        },
        {
          "name": "CRISIS_WRITEOFF",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1410
        },
        {
          "name": "BANK_CAPITAL_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1412
        },
        {
          "name": "CRISIS_CREDIT_CRUNCH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1413
        },
        {
          "name": "CRISIS_CONF_SHOCK",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1414
        },
        {
          "name": "CRISIS_SUDDEN_STOP_IMPORT_PRESSURE_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1417
        },
        {
          "name": "FIN_INVEST_Q_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1421
        },
        {
          "name": "FIN_CRUNCH_DRAG",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1422
        },
        {
          "name": "APPROVAL_DRIFT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1425
        },
        {
          "name": "LOSS_AVERSION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1426
        },
        {
          "name": "APPROVAL_TARGET_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1434
        },
        {
          "name": "APPROVAL_GROWTH_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1435
        },
        {
          "name": "APPROVAL_GROWTH_CAP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1436
        },
        {
          "name": "APPROVAL_INFLATION_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1437
        },
        {
          "name": "APPROVAL_INFLATION_REFERENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1438
        },
        {
          "name": "APPROVAL_JOBLESS_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1439
        },
        {
          "name": "APPROVAL_JOBLESS_REFERENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1440
        },
        {
          "name": "APPROVAL_SHORTAGE_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1441
        },
        {
          "name": "PC_INCOME_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1442
        },
        {
          "name": "PC_INCOME_APPROVAL_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1443
        },
        {
          "name": "PC_INCOME_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1444
        },
        {
          "name": "PC_HEADLINE_SALIENCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1447
        },
        {
          "name": "PC_HEADLINE_CAP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1448
        },
        {
          "name": "ELECTION_WIN_THRESHOLD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1449
        },
        {
          "name": "ELECTION_WIN_THRESHOLD_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1451
        },
        {
          "name": "ELECTION_OUTCOME_NOISE_SD",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1453
        },
        {
          "name": "PC_START",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1454
        },
        {
          "name": "PC_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1455
        },
        {
          "name": "PC_REPRESSION_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1459
        },
        {
          "name": "PC_UNREST_DRAG",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1461
        },
        {
          "name": "PC_COST_DIAL_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1464
        },
        {
          "name": "PC_COST_DIAL_SLOPE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1465
        },
        {
          "name": "PC_COST_CAPACITY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1466
        },
        {
          "name": "PC_COST_REFORM",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1469
        },
        {
          "name": "PC_COST_CAMPAIGN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1470
        },
        {
          "name": "TAX_RATE_INCOME_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1477
        },
        {
          "name": "TAX_RATE_CORPORATE_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1478
        },
        {
          "name": "TAX_RATE_TARIFF_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1479
        },
        {
          "name": "TAX_RATE_FUEL_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1480
        },
        {
          "name": "SPENDING_DIAL_MAX_GDP_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1482
        },
        {
          "name": "SPENDING_DIAL_SCALE_GDP_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1483
        },
        {
          "name": "SUBSIDY_DIAL_MAX_GDP_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1484
        },
        {
          "name": "SUBSIDY_DIAL_SCALE_GDP_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1485
        },
        {
          "name": "IMMIGRATION_LIMIT_DIAL_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1486
        },
        {
          "name": "POLICY_RATE_DIAL_MAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1487
        },
        {
          "name": "POLICY_RATE_DIAL_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1488
        },
        {
          "name": "ASSET_PURCHASE_RATE_DIAL_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1489
        },
        {
          "name": "FX_INTERVENTION_DIAL_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1495
        },
        {
          "name": "SURPLUS_PAYOUT_DIAL_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1499
        },
        {
          "name": "CAPITAL_REQUIREMENT_DIAL_SCALE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1500
        },
        {
          "name": "CAPACITY_INVESTMENT_MAX_GDP_SHARE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1502
        },
        {
          "name": "CAPACITY_MINISTRY_FULL_STRENGTH_GATE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1505
        },
        {
          "name": "Stance",
          "kind": "type",
          "path": "packages/engine/src/constants.ts",
          "line": 1511
        },
        {
          "name": "SUBSIDY_STANCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1513
        },
        {
          "name": "DIAL_STANCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1521
        },
        {
          "name": "REFORM_STANCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1565
        },
        {
          "name": "SOC_ADJUST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1580
        },
        {
          "name": "SOC_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1581
        },
        {
          "name": "SOC_FRANCHISE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1582
        },
        {
          "name": "SOC_PRESS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1583
        },
        {
          "name": "SOC_LABOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1584
        },
        {
          "name": "SOC_COURTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1585
        },
        {
          "name": "SOC_EDU",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1586
        },
        {
          "name": "SOC_URBAN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1587
        },
        {
          "name": "SOC_INEQ",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1588
        },
        {
          "name": "SOC_GINI_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1589
        },
        {
          "name": "SOC_REPRESSION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1590
        },
        {
          "name": "STATE_CAPACITY_WEIGHT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1595
        },
        {
          "name": "STATE_REPRESSION_WEIGHT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1596
        },
        {
          "name": "CORRIDOR_HALF_WIDTH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1599
        },
        {
          "name": "REPRESSION_DECAY_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1603
        },
        {
          "name": "INSTITUTION_EROSION_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1604
        },
        {
          "name": "REFORM_STEP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1605
        },
        {
          "name": "REFORM_WINDOW_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1608
        },
        {
          "name": "REFORM_WINDOW_DISCOUNT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1609
        },
        {
          "name": "REFORM_WINDOW_VETO_RELIEF",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1610
        },
        {
          "name": "INSTITUTIONS_1946",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1614
        },
        {
          "name": "UNREST_ADAPT_UP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1630
        },
        {
          "name": "UNREST_ADAPT_DOWN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1631
        },
        {
          "name": "UNREST_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1632
        },
        {
          "name": "UNREST_DISCONTENT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1649
        },
        {
          "name": "UNREST_VOICELESS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1650
        },
        {
          "name": "UNREST_INEQ",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1651
        },
        {
          "name": "UNREST_GINI_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1652
        },
        {
          "name": "UNREST_CRISIS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1653
        },
        {
          "name": "UNREST_REPRESSION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1657
        },
        {
          "name": "UNREST_DESPOTISM",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1662
        },
        {
          "name": "UNREST_ANARCHY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1663
        },
        {
          "name": "REVOLT_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1667
        },
        {
          "name": "REVOLT_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1668
        },
        {
          "name": "COUP_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1671
        },
        {
          "name": "COUP_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1672
        },
        {
          "name": "LAND_POWER_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1678
        },
        {
          "name": "IND_POWER_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1679
        },
        {
          "name": "FIN_POWER_CREDIT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1680
        },
        {
          "name": "FIN_POWER_DEBT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1681
        },
        {
          "name": "UNION_POWER_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1682
        },
        {
          "name": "SOCIETY_CHECK",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1686
        },
        {
          "name": "BLOC_FAVOR_ADAPT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1687
        },
        {
          "name": "BLOC_FAVOR_BASE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1698
        },
        {
          "name": "FAVOR_LANDOWNERS_SUBSIDY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1709
        },
        {
          "name": "FAVOR_LANDOWNERS_TARIFF",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1710
        },
        {
          "name": "FAVOR_LANDOWNERS_INCOME_TAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1711
        },
        {
          "name": "FAVOR_LANDOWNERS_CORPORATE_TAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1712
        },
        {
          "name": "FAVOR_LANDOWNERS_LABOR_RIGHTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1713
        },
        {
          "name": "FAVOR_LANDOWNERS_SUFFRAGE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1714
        },
        {
          "name": "FAVOR_LANDOWNERS_REPRESSION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1715
        },
        {
          "name": "FAVOR_INDUSTRIALISTS_SUBSIDY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1717
        },
        {
          "name": "FAVOR_INDUSTRIALISTS_TARIFF",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1718
        },
        {
          "name": "FAVOR_INDUSTRIALISTS_CORPORATE_TAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1719
        },
        {
          "name": "FAVOR_INDUSTRIALISTS_REAL_RATE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1720
        },
        {
          "name": "FAVOR_INDUSTRIALISTS_LABOR_RIGHTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1721
        },
        {
          "name": "FAVOR_INDUSTRIALISTS_FUEL_TAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1722
        },
        {
          "name": "FAVOR_INDUSTRIALISTS_COURTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1723
        },
        {
          "name": "FAVOR_FINANCIERS_COURTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1725
        },
        {
          "name": "FAVOR_FINANCIERS_REAL_RATE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1726
        },
        {
          "name": "FAVOR_FINANCIERS_REAL_RATE_CLAMP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1729
        },
        {
          "name": "FAVOR_FINANCIERS_INFLATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1730
        },
        {
          "name": "FAVOR_FINANCIERS_INFLATION_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1731
        },
        {
          "name": "FAVOR_FINANCIERS_PRINTING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1732
        },
        {
          "name": "FAVOR_FINANCIERS_DEBT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1733
        },
        {
          "name": "FAVOR_FINANCIERS_DEBT_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1734
        },
        {
          "name": "FAVOR_FINANCIERS_CORPORATE_TAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1735
        },
        {
          "name": "FAVOR_UNIONS_LABOR_RIGHTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1737
        },
        {
          "name": "FAVOR_UNIONS_SUFFRAGE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1738
        },
        {
          "name": "FAVOR_UNIONS_TRANSFERS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1739
        },
        {
          "name": "FAVOR_UNIONS_UNEMPLOYMENT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1740
        },
        {
          "name": "FAVOR_UNIONS_FUEL_TAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1741
        },
        {
          "name": "FAVOR_UNIONS_REPRESSION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1742
        },
        {
          "name": "FAVOR_UNIONS_INFLATION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1743
        },
        {
          "name": "FAVOR_UNIONS_INFLATION_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1744
        },
        {
          "name": "BLOC_DEFIANCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1747
        },
        {
          "name": "VETO_COST_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1749
        },
        {
          "name": "PLEDGE_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1751
        },
        {
          "name": "PLEDGE_VETO_MULT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1752
        },
        {
          "name": "FIN_FAVOR_PREMIUM",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1756
        },
        {
          "name": "FIN_FAVOR_DEPTH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1757
        },
        {
          "name": "IND_FAVOR_INVEST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1758
        },
        {
          "name": "UNION_FAVOR_WAGE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1759
        },
        {
          "name": "LAND_FAVOR_TAX",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1760
        },
        {
          "name": "ELITE_CAPTURE_NEUTRAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1768
        },
        {
          "name": "ELITE_VETO_ABSORB",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1769
        },
        {
          "name": "ELITE_ABSORB_CLAMP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1770
        },
        {
          "name": "StatuteLevel",
          "kind": "interface",
          "path": "packages/engine/src/constants.ts",
          "line": 1795
        },
        {
          "name": "STATUTE_LEVELS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1810
        },
        {
          "name": "STATUTE_STANCE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1843
        },
        {
          "name": "STATUTE_PHASE_IN_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1858
        },
        {
          "name": "STATUTE_COMPLIANCE_ADMIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1863
        },
        {
          "name": "STATUTE_COMPLIANCE_COURTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1864
        },
        {
          "name": "STATUTE_EVASION_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1866
        },
        {
          "name": "STATUTE_COMPLIANCE_FLOOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1871
        },
        {
          "name": "STATUTE_COMPLIANCE_CEILING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1872
        },
        {
          "name": "STATUTE_CONGESTION",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1876
        },
        {
          "name": "COMPETITION_CAPTURE_RELIEF",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1888
        },
        {
          "name": "SCHOOLING_LABOR_WITHDRAWAL",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1902
        },
        {
          "name": "ABATEMENT_COST_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1915
        },
        {
          "name": "SCHOOLING_ATTAINMENT_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1920
        },
        {
          "name": "MINIMUM_WAGE_ANCHOR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1933
        },
        {
          "name": "PC_COST_STATUTE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1937
        },
        {
          "name": "STATUTE_ENTRENCHMENT_QTRS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1941
        },
        {
          "name": "STATUTE_REPEAL_PREMIUM",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1942
        },
        {
          "name": "PLATFORM_SWING",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1946
        },
        {
          "name": "LARGESSE_BUMP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1955
        },
        {
          "name": "LARGESSE_SWING_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1956
        },
        {
          "name": "COALITION_SWING_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1957
        },
        {
          "name": "SUPPRESSION_REPRESSION_STEP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1958
        },
        {
          "name": "FRANCHISE_SUFFRAGE_STEP",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1959
        },
        {
          "name": "REPRESSION_VOTE_EDGE",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1962
        },
        {
          "name": "PLATFORM_BLOC_COST",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1964
        },
        {
          "name": "COALITION_FAVOR_GAIN",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1971
        },
        {
          "name": "COALITION_FAVOR_SNUB",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1972
        },
        {
          "name": "POSITION_GRADE_CUTS",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1977
        },
        {
          "name": "CARETAKER_CAPACITY_EVERY",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1994
        },
        {
          "name": "CARETAKER_CAPACITY_SPEND",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 1995
        },
        {
          "name": "NEWS_REPORT_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2015
        },
        {
          "name": "NEWS_REPORTS_PER_QTR",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2018
        },
        {
          "name": "NEWS_COOLDOWN_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2022
        },
        {
          "name": "NEWS_COOLDOWN_GROWTH",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2040
        },
        {
          "name": "NEWS_COOLDOWN_MAX_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2042
        },
        {
          "name": "WORLD_PHASE_COOLDOWN_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2054
        },
        {
          "name": "NEWS_THIN_PAGE_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2057
        },
        {
          "name": "NEWS_COLOUR_P",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2061
        },
        {
          "name": "NEWS_COLOUR_COOLDOWN_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2064
        },
        {
          "name": "NEWS_PROFESSIONAL_UNDERUSE_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2076
        },
        {
          "name": "NEWS_URBAN_JOBLESS_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2079
        },
        {
          "name": "NEWS_UNEMPLOYMENT_IMPROVEMENT_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2084
        },
        {
          "name": "NEWS_URBAN_TRANSITION_WINDOW_Q",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2087
        },
        {
          "name": "NEWS_PROFESSIONAL_TIGHTNESS_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2092
        },
        {
          "name": "PRESS_CAPTURED_AT",
          "kind": "constant",
          "path": "packages/engine/src/constants.ts",
          "line": 2109
        }
      ],
      "imports": [
        "packages/engine/src/actions/types.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/actions/dials.ts",
        "packages/engine/src/countries.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/rules.ts",
        "packages/engine/src/humanDevelopment.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/interregnum.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/pipeline/cohorts.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/derived/governance.ts",
        "packages/engine/src/pipeline/derived/households.ts",
        "packages/engine/src/pipeline/environment.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/foreignInvestment.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/industrySurvey.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/labor.ts",
        "packages/engine/src/pipeline/labourMarket.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/pipeline/measurement.ts",
        "packages/engine/src/pipeline/monetary.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/prices.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/pipeline/shocks.ts",
        "packages/engine/src/pipeline/staffing.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/termStructure.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts",
        "packages/engine/src/pipeline/world.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/finance.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/openingDemography.ts",
        "packages/engine/src/state/openingFlows.ts",
        "packages/engine/src/state/validate.ts"
      ],
      "path": "packages/engine/src/constants.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/countries.ts",
      "label": "countries",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "Replayable country scenarios.",
      "lines": 566,
      "exports": [
        {
          "name": "CURATED_COUNTRY_IDS",
          "kind": "constant",
          "path": "packages/engine/src/countries.ts",
          "line": 32
        },
        {
          "name": "CuratedCountryId",
          "kind": "type",
          "path": "packages/engine/src/countries.ts",
          "line": 33
        },
        {
          "name": "CountryScenarioId",
          "kind": "type",
          "path": "packages/engine/src/countries.ts",
          "line": 34
        },
        {
          "name": "COUNTRY_ARCHETYPE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/countries.ts",
          "line": 36
        },
        {
          "name": "CountryArchetypeId",
          "kind": "type",
          "path": "packages/engine/src/countries.ts",
          "line": 37
        },
        {
          "name": "CountryDifficulty",
          "kind": "type",
          "path": "packages/engine/src/countries.ts",
          "line": 39
        },
        {
          "name": "CountryDraftRange",
          "kind": "interface",
          "path": "packages/engine/src/countries.ts",
          "line": 41
        },
        {
          "name": "COUNTRY_DRAFT_DOMAIN",
          "kind": "constant",
          "path": "packages/engine/src/countries.ts",
          "line": 56
        },
        {
          "name": "CountryProfile",
          "kind": "interface",
          "path": "packages/engine/src/countries.ts",
          "line": 71
        },
        {
          "name": "COUNTRY_CATALOG",
          "kind": "constant",
          "path": "packages/engine/src/countries.ts",
          "line": 159
        },
        {
          "name": "pyramidFor",
          "kind": "function",
          "path": "packages/engine/src/countries.ts",
          "line": 196
        },
        {
          "name": "MERIDIA_PARAMS",
          "kind": "constant",
          "path": "packages/engine/src/countries.ts",
          "line": 234
        },
        {
          "name": "generateParams",
          "kind": "function",
          "path": "packages/engine/src/countries.ts",
          "line": 336
        },
        {
          "name": "ProceduralCountryOptions",
          "kind": "interface",
          "path": "packages/engine/src/countries.ts",
          "line": 368
        },
        {
          "name": "generateCountryParams",
          "kind": "function",
          "path": "packages/engine/src/countries.ts",
          "line": 408
        },
        {
          "name": "materializeStructure",
          "kind": "function",
          "path": "packages/engine/src/countries.ts",
          "line": 462
        },
        {
          "name": "createCountryParams",
          "kind": "function",
          "path": "packages/engine/src/countries.ts",
          "line": 484
        },
        {
          "name": "countryProfile",
          "kind": "function",
          "path": "packages/engine/src/countries.ts",
          "line": 490
        },
        {
          "name": "InvalidCountryError",
          "kind": "class",
          "path": "packages/engine/src/countries.ts",
          "line": 494
        },
        {
          "name": "validateCountryParams",
          "kind": "function",
          "path": "packages/engine/src/countries.ts",
          "line": 502
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/countryDocument.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/state/init.ts"
      ],
      "path": "packages/engine/src/countries.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/countryDocument.ts",
      "label": "countryDocument",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The country document — a 1946 settlement someone wrote down, in a form they can hand to somebody else.",
      "lines": 286,
      "exports": [
        {
          "name": "COUNTRY_DOCUMENT_FORMAT",
          "kind": "constant",
          "path": "packages/engine/src/countryDocument.ts",
          "line": 48
        },
        {
          "name": "COUNTRY_DOCUMENT_VERSION",
          "kind": "constant",
          "path": "packages/engine/src/countryDocument.ts",
          "line": 51
        },
        {
          "name": "CountryDossier",
          "kind": "interface",
          "path": "packages/engine/src/countryDocument.ts",
          "line": 71
        },
        {
          "name": "CountryDocument",
          "kind": "interface",
          "path": "packages/engine/src/countryDocument.ts",
          "line": 78
        },
        {
          "name": "createCountryDocument",
          "kind": "function",
          "path": "packages/engine/src/countryDocument.ts",
          "line": 133
        },
        {
          "name": "countryFromDocument",
          "kind": "function",
          "path": "packages/engine/src/countryDocument.ts",
          "line": 175
        },
        {
          "name": "parseCountryDocument",
          "kind": "function",
          "path": "packages/engine/src/countryDocument.ts",
          "line": 222
        }
      ],
      "imports": [
        "packages/engine/src/countries.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/countryDocument.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/events/catalogue.ts",
      "label": "catalogue",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The catalogue: what every event is CALLED and how it READS. One entry per `EventId`, compile-enforced total, and the only place in the game where the wire's prose is authored.",
      "lines": 2203,
      "exports": [
        {
          "name": "Dispatch",
          "kind": "interface",
          "path": "packages/engine/src/events/catalogue.ts",
          "line": 58
        },
        {
          "name": "EventDef",
          "kind": "interface",
          "path": "packages/engine/src/events/catalogue.ts",
          "line": 63
        },
        {
          "name": "EVENT_CATALOGUE",
          "kind": "constant",
          "path": "packages/engine/src/events/catalogue.ts",
          "line": 77
        }
      ],
      "imports": [
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/events/catalogue.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/events/conditions.ts",
      "label": "conditions",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The news desk: applies the declarative condition rules to this quarter.",
      "lines": 260,
      "exports": [
        {
          "name": "cooldownFor",
          "kind": "function",
          "path": "packages/engine/src/events/conditions.ts",
          "line": 61
        },
        {
          "name": "reportBudget",
          "kind": "function",
          "path": "packages/engine/src/events/conditions.ts",
          "line": 91
        },
        {
          "name": "buildContext",
          "kind": "function",
          "path": "packages/engine/src/events/conditions.ts",
          "line": 103
        },
        {
          "name": "conditionDispatches",
          "kind": "function",
          "path": "packages/engine/src/events/conditions.ts",
          "line": 148
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/events/rules.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/events/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/events/conditions.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/events/eras.ts",
      "label": "eras",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The century has six presses, and the paper on the desk in 2043 is not the paper that was on it in 1947.",
      "lines": 148,
      "exports": [
        {
          "name": "PRESS_ERA_IDS",
          "kind": "constant",
          "path": "packages/engine/src/events/eras.ts",
          "line": 23
        },
        {
          "name": "PressEraId",
          "kind": "type",
          "path": "packages/engine/src/events/eras.ts",
          "line": 24
        },
        {
          "name": "PressEra",
          "kind": "interface",
          "path": "packages/engine/src/events/eras.ts",
          "line": 26
        },
        {
          "name": "PRESS_ERAS",
          "kind": "constant",
          "path": "packages/engine/src/events/eras.ts",
          "line": 38
        },
        {
          "name": "eraAtYear",
          "kind": "function",
          "path": "packages/engine/src/events/eras.ts",
          "line": 50
        },
        {
          "name": "eraAtTick",
          "kind": "constant",
          "path": "packages/engine/src/events/eras.ts",
          "line": 56
        },
        {
          "name": "eraOrdinal",
          "kind": "function",
          "path": "packages/engine/src/events/eras.ts",
          "line": 59
        },
        {
          "name": "OutletRoster",
          "kind": "interface",
          "path": "packages/engine/src/events/eras.ts",
          "line": 80
        },
        {
          "name": "OUTLETS",
          "kind": "constant",
          "path": "packages/engine/src/events/eras.ts",
          "line": 89
        }
      ],
      "imports": [
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/events/rules.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/events/eras.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/events/file.ts",
      "label": "file",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "Filing: turning an `EventId` into the `NewsItem` that goes into the save.",
      "lines": 140,
      "exports": [
        {
          "name": "dispatchesFor",
          "kind": "function",
          "path": "packages/engine/src/events/file.ts",
          "line": 44
        },
        {
          "name": "outletFor",
          "kind": "function",
          "path": "packages/engine/src/events/file.ts",
          "line": 60
        },
        {
          "name": "dispatchRng",
          "kind": "constant",
          "path": "packages/engine/src/events/file.ts",
          "line": 74
        },
        {
          "name": "fileDispatch",
          "kind": "function",
          "path": "packages/engine/src/events/file.ts",
          "line": 84
        },
        {
          "name": "fileDispatches",
          "kind": "function",
          "path": "packages/engine/src/events/file.ts",
          "line": 106
        },
        {
          "name": "quartersSinceFiled",
          "kind": "function",
          "path": "packages/engine/src/events/file.ts",
          "line": 111
        },
        {
          "name": "fileIfNotRecent",
          "kind": "function",
          "path": "packages/engine/src/events/file.ts",
          "line": 133
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/dispatch.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/shocks.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/world.ts"
      ],
      "path": "packages/engine/src/events/file.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/events/ids.ts",
      "label": "ids",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The event register: every dispatch the wire can ever carry, named once.",
      "lines": 246,
      "exports": [
        {
          "name": "DESK_IDS",
          "kind": "constant",
          "path": "packages/engine/src/events/ids.ts",
          "line": 25
        },
        {
          "name": "DeskId",
          "kind": "type",
          "path": "packages/engine/src/events/ids.ts",
          "line": 43
        },
        {
          "name": "PROMINENCE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/events/ids.ts",
          "line": 51
        },
        {
          "name": "Prominence",
          "kind": "type",
          "path": "packages/engine/src/events/ids.ts",
          "line": 52
        },
        {
          "name": "EVENT_IDS",
          "kind": "constant",
          "path": "packages/engine/src/events/ids.ts",
          "line": 60
        },
        {
          "name": "EventId",
          "kind": "type",
          "path": "packages/engine/src/events/ids.ts",
          "line": 238
        },
        {
          "name": "isEventId",
          "kind": "function",
          "path": "packages/engine/src/events/ids.ts",
          "line": 243
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/engine/src/actions/dispatch.ts",
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/events/rules.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/world.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "path": "packages/engine/src/events/ids.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/events/index.ts",
      "label": "index",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The event system (#160): what the wire can carry, how it is worded, and who decides that it runs.",
      "lines": 43,
      "exports": [],
      "imports": [
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/events/rules.ts",
        "packages/engine/src/events/rules.ts"
      ],
      "importedBy": [],
      "path": "packages/engine/src/events/index.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/events/rules.ts",
      "label": "rules",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The news desk's declarative rulebook: which conditions are worth reporting.",
      "lines": 600,
      "exports": [
        {
          "name": "EventContext",
          "kind": "interface",
          "path": "packages/engine/src/events/rules.ts",
          "line": 26
        },
        {
          "name": "back",
          "kind": "function",
          "path": "packages/engine/src/events/rules.ts",
          "line": 61
        },
        {
          "name": "medianAge",
          "kind": "function",
          "path": "packages/engine/src/events/rules.ts",
          "line": 74
        },
        {
          "name": "RuleClass",
          "kind": "type",
          "path": "packages/engine/src/events/rules.ts",
          "line": 109
        },
        {
          "name": "ConditionRule",
          "kind": "interface",
          "path": "packages/engine/src/events/rules.ts",
          "line": 111
        },
        {
          "name": "CONDITION_RULES",
          "kind": "constant",
          "path": "packages/engine/src/events/rules.ts",
          "line": 123
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/events/index.ts",
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/events/rules.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/hash.ts",
      "label": "hash",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "Deterministic state hashing for golden replays. Numbers are rounded to 10 significant digits before hashing so serialization noise can't flake a test; object key order follows construction order, which the pipeline keeps stable.",
      "lines": 24,
      "exports": [
        {
          "name": "stableStringify",
          "kind": "function",
          "path": "packages/engine/src/hash.ts",
          "line": 8
        },
        {
          "name": "hashState",
          "kind": "function",
          "path": "packages/engine/src/hash.ts",
          "line": 15
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/hash.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/humanDevelopment.ts",
      "label": "humanDevelopment",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "Terrarium's Human Development Index (ADR-0033).",
      "lines": 53,
      "exports": [
        {
          "name": "HumanDevelopmentInputs",
          "kind": "interface",
          "path": "packages/engine/src/humanDevelopment.ts",
          "line": 21
        },
        {
          "name": "humanDevelopmentDimensions",
          "kind": "function",
          "path": "packages/engine/src/humanDevelopment.ts",
          "line": 29
        },
        {
          "name": "humanDevelopmentIndex",
          "kind": "function",
          "path": "packages/engine/src/humanDevelopment.ts",
          "line": 50
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/humanDevelopment.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/index.ts",
      "label": "index",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The whole engine is three functions (§2):",
      "lines": 407,
      "exports": [
        {
          "name": "init",
          "kind": "function",
          "path": "packages/engine/src/index.ts",
          "line": 33
        },
        {
          "name": "applyActions",
          "kind": "function",
          "path": "packages/engine/src/index.ts",
          "line": 43
        },
        {
          "name": "step",
          "kind": "function",
          "path": "packages/engine/src/index.ts",
          "line": 47
        },
        {
          "name": "InvalidSaveError",
          "kind": "class",
          "path": "packages/engine/src/index.ts",
          "line": 54
        },
        {
          "name": "SaveFile",
          "kind": "interface",
          "path": "packages/engine/src/index.ts",
          "line": 61
        },
        {
          "name": "createSave",
          "kind": "function",
          "path": "packages/engine/src/index.ts",
          "line": 83
        },
        {
          "name": "replay",
          "kind": "function",
          "path": "packages/engine/src/index.ts",
          "line": 116
        }
      ],
      "imports": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/actions/types.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/countries.ts",
        "packages/engine/src/countries.ts",
        "packages/engine/src/countryDocument.ts",
        "packages/engine/src/countryDocument.ts",
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/events/rules.ts",
        "packages/engine/src/hash.ts",
        "packages/engine/src/humanDevelopment.ts",
        "packages/engine/src/interregnum.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/environment.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/indicatorSpecs.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/labourMarket.ts",
        "packages/engine/src/pipeline/monetary.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/shocks.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/termStructure.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/readModels.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/accounts.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/labour.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/validate.ts",
        "packages/engine/src/state/wealth.ts",
        "packages/engine/src/state/wealth.ts"
      ],
      "importedBy": [
        "packages/fixtures/countries/standard.ts",
        "packages/fixtures/scripts/scripts.ts",
        "packages/observation/src/dataExport.ts",
        "packages/observation/src/longRun.ts",
        "packages/observation/src/observe.ts",
        "packages/observation/src/published.ts",
        "packages/observation/src/published.ts",
        "packages/runner/src/batch.ts",
        "packages/runner/src/country-fuzz.ts",
        "packages/runner/src/debt.ts",
        "packages/runner/src/export-feedback-cli.ts",
        "packages/runner/src/export-feedback.ts",
        "packages/runner/src/perPerson.ts",
        "packages/runner/src/policies.ts",
        "packages/runner/src/run.ts",
        "packages/runner/src/stability-cli.ts",
        "packages/runner/src/stability.ts",
        "packages/runner/src/survey.ts",
        "packages/ui/src/App.tsx",
        "packages/ui/src/capacityFunding.ts",
        "packages/ui/src/census.ts",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/devScenario.ts",
        "packages/ui/src/domains.ts",
        "packages/ui/src/finance.ts",
        "packages/ui/src/gameRules.ts",
        "packages/ui/src/households.ts",
        "packages/ui/src/incidence.ts",
        "packages/ui/src/industry.ts",
        "packages/ui/src/labour.ts",
        "packages/ui/src/levers.ts",
        "packages/ui/src/manual.ts",
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/monetaryStance.ts",
        "packages/ui/src/newspaper.ts",
        "packages/ui/src/panels/CensusOverlay.tsx",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/CountrySelect.tsx",
        "packages/ui/src/panels/DevConsole.tsx",
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/HeaderBar.tsx",
        "packages/ui/src/panels/HouseholdOverlay.tsx",
        "packages/ui/src/panels/IndustryOverlay.tsx",
        "packages/ui/src/panels/LabourOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/NewsWire.tsx",
        "packages/ui/src/panels/PostingTerms.tsx",
        "packages/ui/src/panels/PublicAssetBook.tsx",
        "packages/ui/src/panels/ReportCardOverlay.tsx",
        "packages/ui/src/panels/SettingsOverlay.tsx",
        "packages/ui/src/panels/WealthOverlay.tsx",
        "packages/ui/src/panels/WireOverlay.tsx",
        "packages/ui/src/panels/YieldCurveBook.tsx",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/panels/cabinet/dials.ts",
        "packages/ui/src/policyRecord.ts",
        "packages/ui/src/saveFile.ts",
        "packages/ui/src/shell/usePostingTerms.ts",
        "packages/ui/src/spendingRules.ts",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/turbulence.ts",
        "packages/ui/src/wealth.ts",
        "packages/ui/src/worker/protocol.ts",
        "packages/ui/src/worker/sim.worker.ts",
        "packages/ui/src/worker/trial.ts",
        "packages/ui/src/yieldCurve.ts"
      ],
      "path": "packages/engine/src/index.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/interregnum.ts",
      "label": "interregnum",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "The years before you (ADR-0021).",
      "lines": 177,
      "exports": [
        {
          "name": "Appointment",
          "kind": "interface",
          "path": "packages/engine/src/interregnum.ts",
          "line": 64
        },
        {
          "name": "APPOINTMENTS",
          "kind": "constant",
          "path": "packages/engine/src/interregnum.ts",
          "line": 80
        },
        {
          "name": "caretakerActions",
          "kind": "function",
          "path": "packages/engine/src/interregnum.ts",
          "line": 133
        },
        {
          "name": "runInterregnum",
          "kind": "function",
          "path": "packages/engine/src/interregnum.ts",
          "line": 153
        }
      ],
      "imports": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/actions/types.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/interregnum.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/math.ts",
      "label": "math",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "",
      "lines": 50,
      "exports": [
        {
          "name": "clamp",
          "kind": "function",
          "path": "packages/engine/src/math.ts",
          "line": 3
        },
        {
          "name": "solveLinear",
          "kind": "function",
          "path": "packages/engine/src/math.ts",
          "line": 8
        },
        {
          "name": "leontiefGross",
          "kind": "function",
          "path": "packages/engine/src/math.ts",
          "line": 29
        },
        {
          "name": "sectorRecord",
          "kind": "function",
          "path": "packages/engine/src/math.ts",
          "line": 37
        },
        {
          "name": "sumRecord",
          "kind": "function",
          "path": "packages/engine/src/math.ts",
          "line": 45
        }
      ],
      "imports": [
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/countries.ts",
        "packages/engine/src/humanDevelopment.ts",
        "packages/engine/src/pipeline/cohorts.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/pipeline/derived/governance.ts",
        "packages/engine/src/pipeline/derived/households.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/foreignInvestment.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/labor.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/pipeline/monetary.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/prices.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/pipeline/staffing.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/world.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/openingFlows.ts",
        "packages/engine/src/state/spending.ts"
      ],
      "path": "packages/engine/src/math.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/bondOwnership.ts",
      "label": "bondOwnership",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Holder-level settlement: a purchase swaps deposits for a security; redemption reverses it, coupons are income, and rollover is neither.",
      "lines": 65,
      "exports": [
        {
          "name": "emptyHoldings",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/bondOwnership.ts",
          "line": 9
        },
        {
          "name": "initialHolders",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bondOwnership.ts",
          "line": 13
        },
        {
          "name": "holdersOf",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/bondOwnership.ts",
          "line": 22
        },
        {
          "name": "settleBondOwnership",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bondOwnership.ts",
          "line": 25
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/wealth.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/openingFlows.ts",
        "packages/engine/src/state/validate.ts"
      ],
      "path": "packages/engine/src/pipeline/bondOwnership.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/bonds.ts",
      "label": "bonds",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Fixed contracts, priced buybacks and net settlement. Rollover is not household income.",
      "lines": 117,
      "exports": [
        {
          "name": "debtMaturityShares",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 15
        },
        {
          "name": "initialBonds",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 28
        },
        {
          "name": "issueBonds",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 45
        },
        {
          "name": "couponBill",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 58
        },
        {
          "name": "governmentYieldAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 62
        },
        {
          "name": "bondPrice",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 69
        },
        {
          "name": "DebtSettlement",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 78
        },
        {
          "name": "settleDebt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 89
        },
        {
          "name": "averageCoupon",
          "kind": "function",
          "path": "packages/engine/src/pipeline/bonds.ts",
          "line": 113
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/termStructure.ts",
        "packages/engine/src/state/bonds.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/state/init.ts"
      ],
      "path": "packages/engine/src/pipeline/bonds.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/cohorts.ts",
      "label": "cohorts",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 7 — cohorts. Incomes land, savings absorb the difference, and approval drifts toward *experienced* conditions: real income growth (loss-averse), own-basket inflation, joblessness, and queues for goods that never arrived. Whatever the statistics office printed, the bread l…",
      "lines": 256,
      "exports": [
        {
          "name": "cohorts",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/cohorts.ts",
          "line": 50
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/cohorts.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/demography.ts",
      "label": "demography",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 1.5 — demography. The century IS the transition window: a young 1946 pyramid ages quarter by quarter under endogenous fertility (falls with income, cities, surviving children, and a slow norms drift), income-driven mortality, and migration as a pressure valve. Cohort size…",
      "lines": 395,
      "exports": [
        {
          "name": "vitalRates",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 80
        },
        {
          "name": "classSizesFrom",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 101
        },
        {
          "name": "professionalCeiling",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 134
        },
        {
          "name": "MigrationFlow",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 153
        },
        {
          "name": "migrationFlow",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 175
        },
        {
          "name": "demography",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 204
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/openingDemography.ts"
      ],
      "path": "packages/engine/src/pipeline/demography.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/derive.ts",
      "label": "derive",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Shared derived quantities used by several steps. Pure reads, no mutation.",
      "lines": 340,
      "exports": [
        {
          "name": "periodLifeExpectancy",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 40
        },
        {
          "name": "lifeExpectancyAtBirth",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 72
        },
        {
          "name": "potentialOutput",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 78
        },
        {
          "name": "sectorValueAdded",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 97
        },
        {
          "name": "technologyAttainment",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 114
        },
        {
          "name": "laborForOutput",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 133
        },
        {
          "name": "schoolingWithdrawal",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 153
        },
        {
          "name": "laborForce",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 166
        },
        {
          "name": "totalLaborForce",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 178
        },
        {
          "name": "staffing",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 225
        },
        {
          "name": "skillTightness",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 253
        },
        {
          "name": "exchangeRateParity",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 303
        },
        {
          "name": "realExchangeRate",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 316
        },
        {
          "name": "termsOfTrade",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derive.ts",
          "line": 325
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/derived/governance.ts",
        "packages/engine/src/pipeline/derived/households.ts",
        "packages/engine/src/pipeline/staffing.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/cohorts.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/pipeline/environment.ts",
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/labor.ts",
        "packages/engine/src/pipeline/labourMarket.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/prices.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/readModels.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/validate.ts"
      ],
      "path": "packages/engine/src/pipeline/derive.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/derived/governance.ts",
      "label": "governance",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Representation, bloc power and how far the statute book takes effect.",
      "lines": 353,
      "exports": [
        {
          "name": "financierAnger",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 37
        },
        {
          "name": "approvalIndex",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 46
        },
        {
          "name": "enfranchisementIndex",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 66
        },
        {
          "name": "discontentIndex",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 88
        },
        {
          "name": "urbanShare",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 104
        },
        {
          "name": "residence",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 132
        },
        {
          "name": "statePower",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 143
        },
        {
          "name": "corridorOffset",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 155
        },
        {
          "name": "corridorStrain",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 161
        },
        {
          "name": "inCorridor",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 169
        },
        {
          "name": "effectiveBlocPower",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 177
        },
        {
          "name": "eliteHostility",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 185
        },
        {
          "name": "eliteCapture",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 216
        },
        {
          "name": "creativeDestruction",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 229
        },
        {
          "name": "statutesInForce",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 241
        },
        {
          "name": "statuteCompliance",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 265
        },
        {
          "name": "statuteForce",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 306
        },
        {
          "name": "minimumWageFloor",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/governance.ts",
          "line": 341
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/derive.ts"
      ],
      "path": "packages/engine/src/pipeline/derived/governance.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/derived/households.ts",
      "label": "households",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Consumption baskets, purchasing power and the household income distribution.",
      "lines": 429,
      "exports": [
        {
          "name": "effectivePrice",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 27
        },
        {
          "name": "meanLogConsumption",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 35
        },
        {
          "name": "realConsumptionPerCapita",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 51
        },
        {
          "name": "householdSavingRate",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 64
        },
        {
          "name": "livingStandard",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 97
        },
        {
          "name": "HouseholdIncomeGroup",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 102
        },
        {
          "name": "HouseholdIncomeDistribution",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 110
        },
        {
          "name": "householdIncomeGroups",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 144
        },
        {
          "name": "householdIncomeDistribution",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 174
        },
        {
          "name": "giniIndex",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 250
        },
        {
          "name": "realIncomePerHead",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 280
        },
        {
          "name": "householdBasket",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 325
        },
        {
          "name": "farmGateShare",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 371
        },
        {
          "name": "effectiveConsumptionWeights",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 384
        },
        {
          "name": "householdFoodPrice",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 404
        },
        {
          "name": "cohortCpi",
          "kind": "function",
          "path": "packages/engine/src/pipeline/derived/households.ts",
          "line": 423
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/derive.ts"
      ],
      "path": "packages/engine/src/pipeline/derived/households.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/environment.ts",
      "label": "environment",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step — the environment. What production costs outside the market (ADR-0028).",
      "lines": 73,
      "exports": [
        {
          "name": "emissionsPerHead",
          "kind": "function",
          "path": "packages/engine/src/pipeline/environment.ts",
          "line": 44
        },
        {
          "name": "environment",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/environment.ts",
          "line": 58
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/init.ts"
      ],
      "path": "packages/engine/src/pipeline/environment.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/finance.ts",
      "label": "finance",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 3.5 — the financial sector. The credit cycle is the amplifier and the crisis clock in one. Each quarter: • banks set a credit target from the real rate, collateral (asset prices), and animal spirits — capped by their capital; credit adjusts toward it; • asset prices (a To…",
      "lines": 249,
      "exports": [
        {
          "name": "finance",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/finance.ts",
          "line": 75
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/spending.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/finance.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/fiscal.ts",
      "label": "fiscal",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 3 — fiscal. Tax collection is capacity-gated: the state taxes what it can see, not true GDP. Spending executes with leakage. Deficits the bond market won't absorb are monetized — the printing press is not a button the player pushes, it's what happens when the arithmetic f…",
      "lines": 198,
      "exports": [
        {
          "name": "fiscal",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/fiscal.ts",
          "line": 40
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/fiscal.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/foreignInvestment.ts",
      "label": "foreignInvestment",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 3.75 — foreign direct investment. Direct investors build productive capital rather than buying a liquid claim, so the flow is sticky and enters the ordinary investment order book. Attraction is systemic: small-country scale, trade access, catch-up room, administration, re…",
      "lines": 165,
      "exports": [
        {
          "name": "foreignInvestment",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/foreignInvestment.ts",
          "line": 52
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/foreignInvestment.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/funding.ts",
      "label": "funding",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "The state's claim on private funding, across short and longer rates.",
      "lines": 157,
      "exports": [
        {
          "name": "sovereignRiskPremiumOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 43
        },
        {
          "name": "sovereignRiskPremium",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 49
        },
        {
          "name": "bondIssuanceShare",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 63
        },
        {
          "name": "privateFundingSpreadOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 69
        },
        {
          "name": "privateFundingSpread",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 84
        },
        {
          "name": "privateRealRateOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 93
        },
        {
          "name": "neutralPolicyRateOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 109
        },
        {
          "name": "privateRealRate",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 123
        },
        {
          "name": "assetPurchaseRateEquivalent",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 135
        },
        {
          "name": "effectivePurchaseRate",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 139
        },
        {
          "name": "longNaturalRealRate",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 144
        },
        {
          "name": "privateLongRealRateOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 148
        },
        {
          "name": "privateLongRealRate",
          "kind": "function",
          "path": "packages/engine/src/pipeline/funding.ts",
          "line": 153
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/termStructure.ts",
        "packages/engine/src/state/accounts.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/spending.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/yields.ts"
      ],
      "path": "packages/engine/src/pipeline/funding.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/indicatorSpecs.ts",
      "label": "indicatorSpecs",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "The measurement catalogue — one specification per published indicator: what the office is trying to measure, and how badly it measures it at zero capacity. Nothing here measures anything. `pipeline/statistics.ts` owns the machinery (funding gates, lags, revisions, the `obs:*`…",
      "lines": 381,
      "exports": [
        {
          "name": "DirectIndicatorSpec",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
          "line": 30
        },
        {
          "name": "HUMAN_DEVELOPMENT_COMPONENT_IDS",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
          "line": 46
        },
        {
          "name": "HumanDevelopmentComponentId",
          "kind": "type",
          "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
          "line": 52
        },
        {
          "name": "ConstructedIndicatorSpec",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
          "line": 54
        },
        {
          "name": "IndicatorSpec",
          "kind": "type",
          "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
          "line": 60
        },
        {
          "name": "isDirectIndicatorSpec",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
          "line": 62
        },
        {
          "name": "INDICATOR_SPECS",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
          "line": 76
        }
      ],
      "imports": [
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/pipeline/indicatorSpecs.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/industrySurvey.ts",
      "label": "industrySurvey",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Fogged industrial-census publication, separate from scalar indicators.",
      "lines": 65,
      "exports": [
        {
          "name": "industryPrintsDue",
          "kind": "function",
          "path": "packages/engine/src/pipeline/industrySurvey.ts",
          "line": 25
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/measurement.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/pipeline/industrySurvey.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/institutions.ts",
      "label": "institutions",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 8 — institutions and the Narrow Corridor. The half of the game that isn't the economy.",
      "lines": 467,
      "exports": [
        {
          "name": "franchiseOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/institutions.ts",
          "line": 138
        },
        {
          "name": "initialInstitutions",
          "kind": "function",
          "path": "packages/engine/src/pipeline/institutions.ts",
          "line": 324
        },
        {
          "name": "institutions",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/institutions.ts",
          "line": 362
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/init.ts"
      ],
      "path": "packages/engine/src/pipeline/institutions.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/labor.ts",
      "label": "labor",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 6 — labor & capital. Employment chases demanded output with friction; wages respond to labor-market tightness plus expected inflation. Investment goods bought this tick become capital, allocated where utilization is pressing against the ceiling.",
      "lines": 161,
      "exports": [
        {
          "name": "labor",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/labor.ts",
          "line": 38
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/labor.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/labourMarket.ts",
      "label": "labourMarket",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Exact worksheet behind the occupational labour survey.",
      "lines": 49,
      "exports": [
        {
          "name": "LabourMarketReading",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/labourMarket.ts",
          "line": 9
        },
        {
          "name": "labourMarket",
          "kind": "function",
          "path": "packages/engine/src/pipeline/labourMarket.ts",
          "line": 21
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/staffing.ts",
        "packages/engine/src/state/labour.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/pipeline/labourMarket.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/labourSurvey.ts",
      "label": "labourSurvey",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Fogged publication of the occupational labour worksheet.",
      "lines": 61,
      "exports": [
        {
          "name": "labourPrintsDue",
          "kind": "function",
          "path": "packages/engine/src/pipeline/labourSurvey.ts",
          "line": 25
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/measurement.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/labour.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/pipeline/labourSurvey.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/measurement.ts",
      "label": "measurement",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "The one publication clock shared by scalar and vector surveys.",
      "lines": 25,
      "exports": [
        {
          "name": "REVISION_DELAYS",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/measurement.ts",
          "line": 13
        },
        {
          "name": "PUBLICATION_LAGS",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/measurement.ts",
          "line": 14
        },
        {
          "name": "lagFor",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/measurement.ts",
          "line": 15
        },
        {
          "name": "noiseScale",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/measurement.ts",
          "line": 16
        },
        {
          "name": "settlingFor",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/measurement.ts",
          "line": 19
        },
        {
          "name": "errorBandFor",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/measurement.ts",
          "line": 23
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/industrySurvey.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts"
      ],
      "path": "packages/engine/src/pipeline/measurement.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/monetary.ts",
      "label": "monetary",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Monetary. Both annualized forecasts adapt to experienced CPI. The nominal forecast also prices money-financed deficits directly; households learn their effects through purchase prices. Finance and production read the nominal forecast through short and longer real funding; labo…",
      "lines": 67,
      "exports": [
        {
          "name": "adaptExpectations",
          "kind": "function",
          "path": "packages/engine/src/pipeline/monetary.ts",
          "line": 26
        },
        {
          "name": "clampExpectations",
          "kind": "function",
          "path": "packages/engine/src/pipeline/monetary.ts",
          "line": 38
        },
        {
          "name": "monetary",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/monetary.ts",
          "line": 42
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/monetary.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/pipeline.ts",
      "label": "pipeline",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "The tick is an ordered fold over pipeline steps (§4). Order is explicit and versioned — reordering is a schema-version event. Steps communicate only through state; each gets its own RNG substream keyed by (seed, step name, tick), so adding a draw in one step never shifts anoth…",
      "lines": 68,
      "exports": [
        {
          "name": "PipelineStep",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/pipeline.ts",
          "line": 13
        },
        {
          "name": "TICK_ORDER",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/pipeline.ts",
          "line": 36
        },
        {
          "name": "runTick",
          "kind": "function",
          "path": "packages/engine/src/pipeline/pipeline.ts",
          "line": 56
        }
      ],
      "imports": [
        "packages/engine/src/pipeline/cohorts.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/pipeline/environment.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/foreignInvestment.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/labor.ts",
        "packages/engine/src/pipeline/monetary.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/prices.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/pipeline/shocks.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/world.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/spending.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/interregnum.ts",
        "packages/engine/src/pipeline/cohorts.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/pipeline/environment.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/foreignInvestment.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/labor.ts",
        "packages/engine/src/pipeline/monetary.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/prices.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/pipeline/shocks.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/world.ts"
      ],
      "path": "packages/engine/src/pipeline/pipeline.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/politics.ts",
      "label": "politics",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 10 — politics. Political capital accrues from enfranchisement-weighted approval; elections every 16 quarters are the forcing function. Salience (ADR-0003): the growth term reads the statistics office's CURRENT headline — credit is banked when the number prints, and a late…",
      "lines": 186,
      "exports": [
        {
          "name": "electionThreshold",
          "kind": "function",
          "path": "packages/engine/src/pipeline/politics.ts",
          "line": 74
        },
        {
          "name": "politics",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/politics.ts",
          "line": 78
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/politics.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/prices.ts",
      "label": "prices",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 5 — prices. Tâtonnement with a cost anchor: excess demand pulls prices up, excess supply down, and prices also drift toward unit cost × markup — that second term is how a fuel tax works its way from the refinery through the trucking industry into bread.",
      "lines": 103,
      "exports": [
        {
          "name": "prices",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/prices.ts",
          "line": 29
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/prices.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/production.ts",
      "label": "production",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 1 — production. Builds this tick's demand from last tick's incomes and prices, solves the Leontief system for required gross output, and produces up to capacity. Excess demand is recorded for the price step; nothing here is a hand-authored effect arrow — a fuel tax reache…",
      "lines": 323,
      "exports": [
        {
          "name": "production",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/production.ts",
          "line": 57
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/init.ts"
      ],
      "path": "packages/engine/src/pipeline/production.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/shocks.ts",
      "label": "shocks",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 0 — shocks. The crisis clock. Rare exogenous ruptures land here, at the head of the tick, so every later step lives in the shocked world: an oil crisis is a jump in the world energy price (imports dear, exports tempting — the tâtonnement and the I/O table do the rest, thr…",
      "lines": 105,
      "exports": [
        {
          "name": "droughtHazardMultiplier",
          "kind": "function",
          "path": "packages/engine/src/pipeline/shocks.ts",
          "line": 28
        },
        {
          "name": "droughtOdds",
          "kind": "function",
          "path": "packages/engine/src/pipeline/shocks.ts",
          "line": 41
        },
        {
          "name": "shocks",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/shocks.ts",
          "line": 46
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/shocks.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/staffing.ts",
      "label": "staffing",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Skill-demand allocation: who actually holds each sector's fixed posts.",
      "lines": 235,
      "exports": [
        {
          "name": "StaffingAllocation",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/staffing.ts",
          "line": 16
        },
        {
          "name": "allocateStaffing",
          "kind": "function",
          "path": "packages/engine/src/pipeline/staffing.ts",
          "line": 217
        },
        {
          "name": "allocateStaffingDetailed",
          "kind": "function",
          "path": "packages/engine/src/pipeline/staffing.ts",
          "line": 228
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/labourMarket.ts"
      ],
      "path": "packages/engine/src/pipeline/staffing.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/statistics.ts",
      "label": "statistics",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 8 — statistics. The office measures the quarter, files the worksheet, and releases whatever falls due: first prints after a lag, revisions at +2 and +5 quarters. Noise draws come from `obs:*` substreams keyed by (indicator, measured quarter, revision) — orthogonal to the…",
      "lines": 510,
      "exports": [
        {
          "name": "humanDevelopmentPrintsDue",
          "kind": "function",
          "path": "packages/engine/src/pipeline/statistics.ts",
          "line": 322
        },
        {
          "name": "statistics",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/statistics.ts",
          "line": 449
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/humanDevelopment.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/indicatorSpecs.ts",
        "packages/engine/src/pipeline/industrySurvey.ts",
        "packages/engine/src/pipeline/labourMarket.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/pipeline/measurement.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/accounts.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/statistics.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/technology.ts",
      "label": "technology",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 2.5 — technology. Two trees: the global frontier advances on a roughly historical schedule whether you exist or not; what you have ATTAINED chases each sector's slice of it at a speed set by absorptive capacity — schools first, openness second. Poor countries close the ga…",
      "lines": 270,
      "exports": [
        {
          "name": "scheduledGrowthAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 40
        },
        {
          "name": "frontierGrowthAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 51
        },
        {
          "name": "absorptiveCapacity",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 67
        },
        {
          "name": "researchIntensity",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 85
        },
        {
          "name": "ResearchAllocation",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 87
        },
        {
          "name": "researchAllocation",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 117
        },
        {
          "name": "breakthroughHazard",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 175
        },
        {
          "name": "technology",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 187
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/world.ts"
      ],
      "path": "packages/engine/src/pipeline/technology.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/termStructure.ts",
      "label": "termStructure",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Shared scalar pricing. The desk can use these on public figures without a second model.",
      "lines": 37,
      "exports": [
        {
          "name": "termPremiumAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/termStructure.ts",
          "line": 11
        },
        {
          "name": "expectedPolicyRateAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/termStructure.ts",
          "line": 15
        },
        {
          "name": "benchmarkYieldAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/termStructure.ts",
          "line": 22
        },
        {
          "name": "effectivePurchaseRateOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/termStructure.ts",
          "line": 31
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/yields.ts"
      ],
      "path": "packages/engine/src/pipeline/termStructure.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/trade.ts",
      "label": "trade",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 4 — trade, and the foreign exchange market that settles it (ADR-0034).",
      "lines": 317,
      "exports": [
        {
          "name": "carryYieldSpread",
          "kind": "function",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 97
        },
        {
          "name": "fillableIntervention",
          "kind": "function",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 136
        },
        {
          "name": "FxSettlement",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 158
        },
        {
          "name": "settleForeignExchange",
          "kind": "function",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 171
        },
        {
          "name": "trade",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 255
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/trade.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/wealth.ts",
      "label": "wealth",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Complete balance sheets within the modeled asset perimeter (ADR-0051). Financial claims cancel against named liabilities. Productive capital is counted once in national wealth, irrespective of how it is financed.",
      "lines": 62,
      "exports": [
        {
          "name": "householdNetWorth",
          "kind": "function",
          "path": "packages/engine/src/pipeline/wealth.ts",
          "line": 10
        },
        {
          "name": "wealthAccounts",
          "kind": "function",
          "path": "packages/engine/src/pipeline/wealth.ts",
          "line": 14
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/wealth.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts",
        "packages/engine/src/state/validate.ts"
      ],
      "path": "packages/engine/src/pipeline/wealth.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/wealthSurvey.ts",
      "label": "wealthSurvey",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Assets and liabilities are surveyed on the ordinary publication clock. Net worth is computed from the same surveyed components, never drawn again.",
      "lines": 41,
      "exports": [
        {
          "name": "wealthPrintsDue",
          "kind": "function",
          "path": "packages/engine/src/pipeline/wealthSurvey.ts",
          "line": 11
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/measurement.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/wealth.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/pipeline/wealthSurvey.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/world.ts",
      "label": "world",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Step 2.5 — the rest of world. Four abstract trading partners, each an economy with its own business cycle, advance one quarter. Their strength sets two things the domestic economy then lives inside: • how much of your exports they buy (a partner in recession buys less); • the…",
      "lines": 169,
      "exports": [
        {
          "name": "exportMarketGrowth",
          "kind": "function",
          "path": "packages/engine/src/pipeline/world.ts",
          "line": 60
        },
        {
          "name": "world",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/world.ts",
          "line": 92
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/pipeline/pipeline.ts"
      ],
      "path": "packages/engine/src/pipeline/world.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/pipeline/yields.ts",
      "label": "yields",
      "packageId": "engine",
      "category": "Pipeline",
      "summary": "Dealers price from released information. Exact coupons must not invert hidden GDP. Expectations are an extrapolation of observed policy, not a reaction rule or prophecy.",
      "lines": 42,
      "exports": [
        {
          "name": "yieldCurveOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/yields.ts",
          "line": 18
        },
        {
          "name": "initialYieldCurve",
          "kind": "function",
          "path": "packages/engine/src/pipeline/yields.ts",
          "line": 28
        },
        {
          "name": "quoteYieldCurve",
          "kind": "function",
          "path": "packages/engine/src/pipeline/yields.ts",
          "line": 32
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/termStructure.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/spending.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/state/finance.ts"
      ],
      "path": "packages/engine/src/pipeline/yields.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/readModels.ts",
      "label": "readModels",
      "packageId": "engine",
      "category": "Engine core",
      "summary": "Public, pure queries over engine state. State runners remain in index.ts.",
      "lines": 46,
      "exports": [],
      "imports": [
        "packages/engine/src/pipeline/derive.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/readModels.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/rng/rng.ts",
      "label": "rng",
      "packageId": "engine",
      "category": "Randomness",
      "summary": "RNG discipline (§6 of the architecture doc): one root seed; every consumer derives a named substream keyed by (seed, label, tick). A step's draws are isolated — adding a draw in one step never shifts another step's sequence.",
      "lines": 103,
      "exports": [
        {
          "name": "Seed",
          "kind": "type",
          "path": "packages/engine/src/rng/rng.ts",
          "line": 13
        },
        {
          "name": "Rng",
          "kind": "interface",
          "path": "packages/engine/src/rng/rng.ts",
          "line": 15
        },
        {
          "name": "rngFor",
          "kind": "function",
          "path": "packages/engine/src/rng/rng.ts",
          "line": 96
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts"
      ],
      "importedBy": [
        "packages/engine/src/countries.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/interregnum.ts",
        "packages/engine/src/pipeline/industrySurvey.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "path": "packages/engine/src/rng/rng.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/accounts.ts",
      "label": "accounts",
      "packageId": "engine",
      "category": "State",
      "summary": "Exact self-accounts. These projections add no economic behavior or surveys.",
      "lines": 43,
      "exports": [
        {
          "name": "treasuryFinancing",
          "kind": "function",
          "path": "packages/engine/src/state/accounts.ts",
          "line": 4
        },
        {
          "name": "publicAccountRecord",
          "kind": "function",
          "path": "packages/engine/src/state/accounts.ts",
          "line": 19
        }
      ],
      "imports": [
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/statistics.ts"
      ],
      "path": "packages/engine/src/state/accounts.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/bonds.ts",
      "label": "bonds",
      "packageId": "engine",
      "category": "State",
      "summary": "Public market prices and the government's own contracts. None are surveys.",
      "lines": 37,
      "exports": [
        {
          "name": "YIELD_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/bonds.ts",
          "line": 5
        },
        {
          "name": "YieldId",
          "kind": "type",
          "path": "packages/engine/src/state/bonds.ts",
          "line": 6
        },
        {
          "name": "YieldCurve",
          "kind": "interface",
          "path": "packages/engine/src/state/bonds.ts",
          "line": 8
        },
        {
          "name": "BondContract",
          "kind": "interface",
          "path": "packages/engine/src/state/bonds.ts",
          "line": 21
        },
        {
          "name": "BondLot",
          "kind": "interface",
          "path": "packages/engine/src/state/bonds.ts",
          "line": 28
        },
        {
          "name": "AssetLot",
          "kind": "interface",
          "path": "packages/engine/src/state/bonds.ts",
          "line": 33
        }
      ],
      "imports": [
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/wealth.ts"
      ],
      "importedBy": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/state/finance.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/validate.ts"
      ],
      "path": "packages/engine/src/state/bonds.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/finance.ts",
      "label": "finance",
      "packageId": "engine",
      "category": "State",
      "summary": "Financial stocks and their opening book.",
      "lines": 43,
      "exports": [
        {
          "name": "FinanceState",
          "kind": "interface",
          "path": "packages/engine/src/state/finance.ts",
          "line": 8
        },
        {
          "name": "initialFinance",
          "kind": "function",
          "path": "packages/engine/src/state/finance.ts",
          "line": 35
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "path": "packages/engine/src/state/finance.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/industry.ts",
      "label": "industry",
      "packageId": "engine",
      "category": "State",
      "summary": "",
      "lines": 51,
      "exports": [
        {
          "name": "INDUSTRY_TABLE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/industry.ts",
          "line": 8
        },
        {
          "name": "IndustryTableId",
          "kind": "type",
          "path": "packages/engine/src/state/industry.ts",
          "line": 9
        },
        {
          "name": "IndustryPrint",
          "kind": "interface",
          "path": "packages/engine/src/state/industry.ts",
          "line": 29
        }
      ],
      "imports": [
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "path": "packages/engine/src/state/industry.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/init.ts",
      "label": "init",
      "packageId": "engine",
      "category": "State",
      "summary": "Country generation. A country is a parameter vector (ADR-0011); init() calibrates a TrueState from it so the economy starts near equilibrium — tfp is solved from target outputs rather than guessed, so tick 1 doesn't open with a shock.",
      "lines": 565,
      "exports": [
        {
          "name": "init",
          "kind": "function",
          "path": "packages/engine/src/state/init.ts",
          "line": 125
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/countries.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/environment.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/finance.ts",
        "packages/engine/src/state/openingDemography.ts",
        "packages/engine/src/state/openingFlows.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/interregnum.ts"
      ],
      "path": "packages/engine/src/state/init.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/labour.ts",
      "label": "labour",
      "packageId": "engine",
      "category": "State",
      "summary": "The occupational labour-survey contract, kept out of the root state schema.",
      "lines": 24,
      "exports": [
        {
          "name": "LABOUR_CLASS_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/labour.ts",
          "line": 3
        },
        {
          "name": "LabourClassId",
          "kind": "type",
          "path": "packages/engine/src/state/labour.ts",
          "line": 4
        },
        {
          "name": "LABOUR_MARKET_TABLE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/labour.ts",
          "line": 6
        },
        {
          "name": "LabourMarketTableId",
          "kind": "type",
          "path": "packages/engine/src/state/labour.ts",
          "line": 7
        },
        {
          "name": "LabourMarketRecord",
          "kind": "type",
          "path": "packages/engine/src/state/labour.ts",
          "line": 9
        },
        {
          "name": "LabourMarketPrint",
          "kind": "interface",
          "path": "packages/engine/src/state/labour.ts",
          "line": 15
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/labourMarket.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "path": "packages/engine/src/state/labour.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/openingDemography.ts",
      "label": "openingDemography",
      "packageId": "engine",
      "category": "State",
      "summary": "",
      "lines": 79,
      "exports": [
        {
          "name": "synthPyramid",
          "kind": "function",
          "path": "packages/engine/src/state/openingDemography.ts",
          "line": 28
        },
        {
          "name": "initialDemography",
          "kind": "function",
          "path": "packages/engine/src/state/openingDemography.ts",
          "line": 42
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/state/init.ts"
      ],
      "path": "packages/engine/src/state/openingDemography.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/openingFlows.ts",
      "label": "openingFlows",
      "packageId": "engine",
      "category": "State",
      "summary": "Opening flow worksheet, kept separate from country calibration.",
      "lines": 75,
      "exports": [
        {
          "name": "openingBankDistribution",
          "kind": "function",
          "path": "packages/engine/src/state/openingFlows.ts",
          "line": 10
        },
        {
          "name": "openingFlows",
          "kind": "function",
          "path": "packages/engine/src/state/openingFlows.ts",
          "line": 16
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/state/init.ts"
      ],
      "path": "packages/engine/src/state/openingFlows.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/schema.ts",
      "label": "schema",
      "packageId": "engine",
      "category": "State",
      "summary": "State schema (§3 of the architecture doc). One root object, plain data — structured-clone-able, hashable, diffable. Reserved fields ship at zero.",
      "lines": 1412,
      "exports": [
        {
          "name": "Qtr",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 16
        },
        {
          "name": "Money",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 17
        },
        {
          "name": "Ratio",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 18
        },
        {
          "name": "GAME_RULE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 31
        },
        {
          "name": "GameRuleId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 32
        },
        {
          "name": "GameRules",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 33
        },
        {
          "name": "STANDARD_RULES",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 36
        },
        {
          "name": "GameMode",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 48
        },
        {
          "name": "gameRules",
          "kind": "function",
          "path": "packages/engine/src/state/schema.ts",
          "line": 52
        },
        {
          "name": "TURBULENCE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 65
        },
        {
          "name": "Turbulence",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 66
        },
        {
          "name": "ORDINARY_TURBULENCE",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 67
        },
        {
          "name": "turbulenceLevel",
          "kind": "function",
          "path": "packages/engine/src/state/schema.ts",
          "line": 73
        },
        {
          "name": "SECTOR_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 77
        },
        {
          "name": "SectorId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 78
        },
        {
          "name": "COHORT_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 80
        },
        {
          "name": "CohortId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 87
        },
        {
          "name": "INCOME_QUINTILE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 92
        },
        {
          "name": "IncomeQuintileId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 93
        },
        {
          "name": "WORKING_CLASS_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 96
        },
        {
          "name": "WorkingClassId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 102
        },
        {
          "name": "CAPACITY_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 104
        },
        {
          "name": "CapacityId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 105
        },
        {
          "name": "REVENUE_SOURCE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 117
        },
        {
          "name": "RevenueSourceId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 118
        },
        {
          "name": "RevenueSplit",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 119
        },
        {
          "name": "TAX_RATE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 131
        },
        {
          "name": "TaxRateId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 133
        },
        {
          "name": "OUTLAY_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 139
        },
        {
          "name": "OutlayId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 148
        },
        {
          "name": "OutlaySplit",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 149
        },
        {
          "name": "SPENDING_PROGRAM_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 153
        },
        {
          "name": "SpendingProgramId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 154
        },
        {
          "name": "SpendingRule",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 165
        },
        {
          "name": "SpendingRuleMode",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 169
        },
        {
          "name": "SpendingRules",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 170
        },
        {
          "name": "STATUTE_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 189
        },
        {
          "name": "StatuteId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 195
        },
        {
          "name": "Statute",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 203
        },
        {
          "name": "StatuteBook",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 209
        },
        {
          "name": "INSTITUTION_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 215
        },
        {
          "name": "InstitutionId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 216
        },
        {
          "name": "BLOC_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 221
        },
        {
          "name": "BlocId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 222
        },
        {
          "name": "PLATFORM_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 228
        },
        {
          "name": "PlatformId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 229
        },
        {
          "name": "INDICATOR_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 231
        },
        {
          "name": "IndicatorId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 323
        },
        {
          "name": "PARTNER_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 326
        },
        {
          "name": "PartnerId",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 327
        },
        {
          "name": "CountryParams",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 330
        },
        {
          "name": "CountryStructure",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 364
        },
        {
          "name": "AGE_BANDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 377
        },
        {
          "name": "RETIREMENT_BAND",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 380
        },
        {
          "name": "WORKING_BANDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 382
        },
        {
          "name": "FERTILE_BANDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 384
        },
        {
          "name": "DemographyState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 386
        },
        {
          "name": "Cohort",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 424
        },
        {
          "name": "Sector",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 470
        },
        {
          "name": "IOTable",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 483
        },
        {
          "name": "MarketState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 489
        },
        {
          "name": "DialState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 502
        },
        {
          "name": "PolicyRecord",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 558
        },
        {
          "name": "CapacityBuild",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 582
        },
        {
          "name": "GovernmentState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 589
        },
        {
          "name": "WorldPartner",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 631
        },
        {
          "name": "WorldState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 636
        },
        {
          "name": "ExternalState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 643
        },
        {
          "name": "EnvironmentState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 749
        },
        {
          "name": "TechState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 775
        },
        {
          "name": "Bloc",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 800
        },
        {
          "name": "InstitutionState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 807
        },
        {
          "name": "ElectionResult",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 829
        },
        {
          "name": "PoliticalState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 845
        },
        {
          "name": "FragilityLedger",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 865
        },
        {
          "name": "StatPrint",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 874
        },
        {
          "name": "HumanDevelopmentDimensions",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 888
        },
        {
          "name": "NEWS_KINDS",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 907
        },
        {
          "name": "NewsKind",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 948
        },
        {
          "name": "NewsTone",
          "kind": "type",
          "path": "packages/engine/src/state/schema.ts",
          "line": 950
        },
        {
          "name": "NewsItem",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 966
        },
        {
          "name": "HouseholdSurveyPrint",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 999
        },
        {
          "name": "StatRecord",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1021
        },
        {
          "name": "StatsOffice",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1193
        },
        {
          "name": "TickFlows",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1210
        },
        {
          "name": "TrueState",
          "kind": "interface",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1312
        },
        {
          "name": "SCHEMA_VERSION",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1366
        },
        {
          "name": "ENGINE_VERSION",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1367
        },
        {
          "name": "ELECTION_PERIOD",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1368
        },
        {
          "name": "CAMPAIGN_WINDOW",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1371
        },
        {
          "name": "END_OF_HISTORY_TICK",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1373
        },
        {
          "name": "FIRST_YEAR",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1378
        },
        {
          "name": "yearOfTick",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1380
        },
        {
          "name": "tickForYear",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1384
        },
        {
          "name": "LAST_APPOINTMENT_TICK",
          "kind": "constant",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1389
        },
        {
          "name": "appointmentTick",
          "kind": "function",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1404
        },
        {
          "name": "sectorIndex",
          "kind": "function",
          "path": "packages/engine/src/state/schema.ts",
          "line": 1409
        }
      ],
      "imports": [
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/finance.ts",
        "packages/engine/src/state/industry.ts",
        "packages/engine/src/state/industry.ts",
        "packages/engine/src/state/labour.ts",
        "packages/engine/src/state/wealth.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/actions/dials.ts",
        "packages/engine/src/actions/dispatch.ts",
        "packages/engine/src/actions/types.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/constants.ts",
        "packages/engine/src/countries.ts",
        "packages/engine/src/countryDocument.ts",
        "packages/engine/src/events/catalogue.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/events/eras.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/rules.ts",
        "packages/engine/src/humanDevelopment.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/interregnum.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/cohorts.ts",
        "packages/engine/src/pipeline/demography.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/derived/governance.ts",
        "packages/engine/src/pipeline/derived/households.ts",
        "packages/engine/src/pipeline/environment.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/fiscal.ts",
        "packages/engine/src/pipeline/foreignInvestment.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/indicatorSpecs.ts",
        "packages/engine/src/pipeline/industrySurvey.ts",
        "packages/engine/src/pipeline/institutions.ts",
        "packages/engine/src/pipeline/labourMarket.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/politics.ts",
        "packages/engine/src/pipeline/prices.ts",
        "packages/engine/src/pipeline/production.ts",
        "packages/engine/src/pipeline/shocks.ts",
        "packages/engine/src/pipeline/staffing.ts",
        "packages/engine/src/pipeline/statistics.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/pipeline/trade.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts",
        "packages/engine/src/pipeline/world.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/state/accounts.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/finance.ts",
        "packages/engine/src/state/industry.ts",
        "packages/engine/src/state/init.ts",
        "packages/engine/src/state/openingDemography.ts",
        "packages/engine/src/state/openingFlows.ts",
        "packages/engine/src/state/spending.ts",
        "packages/engine/src/state/validate.ts",
        "packages/engine/src/state/wealth.ts"
      ],
      "path": "packages/engine/src/state/schema.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/spending.ts",
      "label": "spending",
      "packageId": "engine",
      "category": "State",
      "summary": "Recurring expenditure rules. The economy still consumes one resolved money-per-quarter number per programme; this module is the single place standing rules turn into those numbers.",
      "lines": 162,
      "exports": [
        {
          "name": "officialNominalGdp",
          "kind": "function",
          "path": "packages/engine/src/state/spending.ts",
          "line": 38
        },
        {
          "name": "latestInitialInflationQuarter",
          "kind": "function",
          "path": "packages/engine/src/state/spending.ts",
          "line": 51
        },
        {
          "name": "spendingRuleTarget",
          "kind": "function",
          "path": "packages/engine/src/state/spending.ts",
          "line": 57
        },
        {
          "name": "createSpendingRule",
          "kind": "function",
          "path": "packages/engine/src/state/spending.ts",
          "line": 70
        },
        {
          "name": "scaleSpendingRule",
          "kind": "function",
          "path": "packages/engine/src/state/spending.ts",
          "line": 94
        },
        {
          "name": "resolveSpendingRules",
          "kind": "function",
          "path": "packages/engine/src/state/spending.ts",
          "line": 145
        }
      ],
      "imports": [
        "packages/engine/src/math.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/actions/apply.ts",
        "packages/engine/src/pipeline/finance.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/pipeline.ts",
        "packages/engine/src/pipeline/yields.ts"
      ],
      "path": "packages/engine/src/state/spending.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/validate.ts",
      "label": "validate",
      "packageId": "engine",
      "category": "State",
      "summary": "Invariant checks (dev builds and test suites). Throws with a pointed message — a violated invariant is a bug in a step, never a shrug.",
      "lines": 303,
      "exports": [
        {
          "name": "InvariantError",
          "kind": "class",
          "path": "packages/engine/src/state/validate.ts",
          "line": 27
        },
        {
          "name": "validate",
          "kind": "function",
          "path": "packages/engine/src/state/validate.ts",
          "line": 33
        }
      ],
      "imports": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts"
      ],
      "path": "packages/engine/src/state/validate.ts",
      "line": 1
    },
    {
      "id": "packages/engine/src/state/wealth.ts",
      "label": "wealth",
      "packageId": "engine",
      "category": "State",
      "summary": "Balance sheets cover the assets and liabilities modeled by this engine. Households include their directly owned businesses; banks and the monetary authority remain separate counterparties. See ADR-0051.",
      "lines": 43,
      "exports": [
        {
          "name": "BondHolderId",
          "kind": "type",
          "path": "packages/engine/src/state/wealth.ts",
          "line": 6
        },
        {
          "name": "BondHoldings",
          "kind": "type",
          "path": "packages/engine/src/state/wealth.ts",
          "line": 7
        },
        {
          "name": "HOUSEHOLD_WEALTH_COMPONENT_IDS",
          "kind": "constant",
          "path": "packages/engine/src/state/wealth.ts",
          "line": 8
        },
        {
          "name": "HouseholdWealthComponentId",
          "kind": "type",
          "path": "packages/engine/src/state/wealth.ts",
          "line": 11
        },
        {
          "name": "HouseholdWealth",
          "kind": "type",
          "path": "packages/engine/src/state/wealth.ts",
          "line": 12
        },
        {
          "name": "WealthRecord",
          "kind": "interface",
          "path": "packages/engine/src/state/wealth.ts",
          "line": 14
        },
        {
          "name": "WealthPrint",
          "kind": "interface",
          "path": "packages/engine/src/state/wealth.ts",
          "line": 30
        }
      ],
      "imports": [
        "packages/engine/src/state/schema.ts"
      ],
      "importedBy": [
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts",
        "packages/engine/src/state/bonds.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "path": "packages/engine/src/state/wealth.ts",
      "line": 1
    },
    {
      "id": "packages/fixtures/countries/standard.ts",
      "label": "standard",
      "packageId": "fixtures",
      "category": "Fixtures",
      "summary": "",
      "lines": 6,
      "exports": [
        {
          "name": "standardCountry",
          "kind": "constant",
          "path": "packages/fixtures/countries/standard.ts",
          "line": 5
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/fixtures/index.ts"
      ],
      "path": "packages/fixtures/countries/standard.ts",
      "line": 1
    },
    {
      "id": "packages/fixtures/index.ts",
      "label": "index",
      "packageId": "fixtures",
      "category": "Fixtures",
      "summary": "",
      "lines": 11,
      "exports": [],
      "imports": [
        "packages/fixtures/countries/standard.ts",
        "packages/fixtures/scripts/scripts.ts"
      ],
      "importedBy": [],
      "path": "packages/fixtures/index.ts",
      "line": 1
    },
    {
      "id": "packages/fixtures/scripts/scripts.ts",
      "label": "scripts",
      "packageId": "fixtures",
      "category": "Fixtures",
      "summary": "",
      "lines": 43,
      "exports": [
        {
          "name": "passive",
          "kind": "constant",
          "path": "packages/fixtures/scripts/scripts.ts",
          "line": 6
        },
        {
          "name": "fuelTaxAtQ8",
          "kind": "constant",
          "path": "packages/fixtures/scripts/scripts.ts",
          "line": 9
        },
        {
          "name": "competitionActAtQ8",
          "kind": "constant",
          "path": "packages/fixtures/scripts/scripts.ts",
          "line": 21
        },
        {
          "name": "agriSubsidyAtQ8",
          "kind": "constant",
          "path": "packages/fixtures/scripts/scripts.ts",
          "line": 26
        },
        {
          "name": "investStatsAtQ4",
          "kind": "constant",
          "path": "packages/fixtures/scripts/scripts.ts",
          "line": 31
        },
        {
          "name": "ubiPush",
          "kind": "constant",
          "path": "packages/fixtures/scripts/scripts.ts",
          "line": 36
        },
        {
          "name": "scripts",
          "kind": "constant",
          "path": "packages/fixtures/scripts/scripts.ts",
          "line": 42
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/fixtures/index.ts"
      ],
      "path": "packages/fixtures/scripts/scripts.ts",
      "line": 1
    },
    {
      "id": "packages/observation/src/dataExport.ts",
      "label": "dataExport",
      "packageId": "observation",
      "category": "Published projection",
      "summary": "The portable record of a run.",
      "lines": 161,
      "exports": [
        {
          "name": "DATA_EXPORT_FORMAT",
          "kind": "constant",
          "path": "packages/observation/src/dataExport.ts",
          "line": 33
        },
        {
          "name": "DATA_EXPORT_VERSION",
          "kind": "constant",
          "path": "packages/observation/src/dataExport.ts",
          "line": 34
        },
        {
          "name": "IndicatorRelease",
          "kind": "type",
          "path": "packages/observation/src/dataExport.ts",
          "line": 36
        },
        {
          "name": "PublishedSnapshot",
          "kind": "type",
          "path": "packages/observation/src/dataExport.ts",
          "line": 57
        },
        {
          "name": "HistoricalDataExport",
          "kind": "interface",
          "path": "packages/observation/src/dataExport.ts",
          "line": 61
        },
        {
          "name": "createHistoricalDataExport",
          "kind": "function",
          "path": "packages/observation/src/dataExport.ts",
          "line": 101
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/published.ts"
      ],
      "importedBy": [
        "packages/observation/src/index.ts"
      ],
      "path": "packages/observation/src/dataExport.ts",
      "line": 1
    },
    {
      "id": "packages/observation/src/index.ts",
      "label": "index",
      "packageId": "observation",
      "category": "Published projection",
      "summary": "",
      "lines": 80,
      "exports": [],
      "imports": [
        "packages/observation/src/dataExport.ts",
        "packages/observation/src/longRun.ts",
        "packages/observation/src/observe.ts",
        "packages/observation/src/published.ts",
        "packages/observation/src/published.ts"
      ],
      "importedBy": [
        "packages/ui/src/accounts.ts",
        "packages/ui/src/budgetChart.ts",
        "packages/ui/src/capacityFunding.ts",
        "packages/ui/src/census.ts",
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
        "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
        "packages/ui/src/components/Gauge/Gauge.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/dev/galleryFixtures.ts",
        "packages/ui/src/domains.ts",
        "packages/ui/src/finance.ts",
        "packages/ui/src/gameRules.ts",
        "packages/ui/src/households.ts",
        "packages/ui/src/incidence.ts",
        "packages/ui/src/industry.ts",
        "packages/ui/src/labour.ts",
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/monetaryStance.ts",
        "packages/ui/src/newspaper.ts",
        "packages/ui/src/panels/AccountsOverlay.tsx",
        "packages/ui/src/panels/CensusOverlay.tsx",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/ElectionOverlay.tsx",
        "packages/ui/src/panels/ElectionResultOverlay.tsx",
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/HeaderBar.tsx",
        "packages/ui/src/panels/HouseholdOverlay.tsx",
        "packages/ui/src/panels/IndustryOverlay.tsx",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/panels/LabourOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/LedgerPanel.tsx",
        "packages/ui/src/panels/NewsWire.tsx",
        "packages/ui/src/panels/PolicyOverlay.tsx",
        "packages/ui/src/panels/PublicAssetBook.tsx",
        "packages/ui/src/panels/ReportCardOverlay.tsx",
        "packages/ui/src/panels/SettingsOverlay.tsx",
        "packages/ui/src/panels/StudyOverlay.tsx",
        "packages/ui/src/panels/WealthOverlay.tsx",
        "packages/ui/src/panels/WireOverlay.tsx",
        "packages/ui/src/panels/YieldCurveBook.tsx",
        "packages/ui/src/panels/cabinet/BlocRow.tsx",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx",
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
        "packages/ui/src/panels/cabinet/ReformRow.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
        "packages/ui/src/panels/cabinet/StatuteRow.tsx",
        "packages/ui/src/panels/cabinet/dials.ts",
        "packages/ui/src/perPerson.ts",
        "packages/ui/src/policyRecord.ts",
        "packages/ui/src/publicAssets.ts",
        "packages/ui/src/shell/useSceneOverlays.ts",
        "packages/ui/src/spendingRules.ts",
        "packages/ui/src/stateFootprint.ts",
        "packages/ui/src/statutes.ts",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/wallPlan.ts",
        "packages/ui/src/wealth.ts",
        "packages/ui/src/worker/protocol.ts",
        "packages/ui/src/worker/sim.worker.ts",
        "packages/ui/src/yieldCurve.ts"
      ],
      "path": "packages/observation/src/index.ts",
      "line": 1
    },
    {
      "id": "packages/observation/src/longRun.ts",
      "label": "longRun",
      "packageId": "observation",
      "category": "Published projection",
      "summary": "The long run: what a tenure averaged, read off a run of quarterly figures.",
      "lines": 152,
      "exports": [
        {
          "name": "LongRunForm",
          "kind": "type",
          "path": "packages/observation/src/longRun.ts",
          "line": 22
        },
        {
          "name": "LONG_RUN_FORM",
          "kind": "constant",
          "path": "packages/observation/src/longRun.ts",
          "line": 24
        },
        {
          "name": "LONG_RUN_RECORD",
          "kind": "constant",
          "path": "packages/observation/src/longRun.ts",
          "line": 68
        },
        {
          "name": "LongRunRecordId",
          "kind": "type",
          "path": "packages/observation/src/longRun.ts",
          "line": 74
        },
        {
          "name": "LONG_RUN_MIN_SPAN_QTRS",
          "kind": "constant",
          "path": "packages/observation/src/longRun.ts",
          "line": 78
        },
        {
          "name": "LongRunReading",
          "kind": "interface",
          "path": "packages/observation/src/longRun.ts",
          "line": 80
        },
        {
          "name": "longRunTrail",
          "kind": "function",
          "path": "packages/observation/src/longRun.ts",
          "line": 111
        },
        {
          "name": "longRunReading",
          "kind": "function",
          "path": "packages/observation/src/longRun.ts",
          "line": 143
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/observation/src/index.ts",
        "packages/observation/src/observe.ts",
        "packages/observation/src/published.ts"
      ],
      "path": "packages/observation/src/longRun.ts",
      "line": 1
    },
    {
      "id": "packages/observation/src/observe.ts",
      "label": "observe",
      "packageId": "observation",
      "category": "Published projection",
      "summary": "observe() — a pure projection of what the government can see (ADR-0003). The fog itself (lag, noise, revisions, funding gates) lives in the engine's statistics step, because politics now reads the prints too; this function only attaches presentation and assembles the desk: pub…",
      "lines": 424,
      "exports": [
        {
          "name": "observe",
          "kind": "function",
          "path": "packages/observation/src/observe.ts",
          "line": 264
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/longRun.ts",
        "packages/observation/src/published.ts"
      ],
      "importedBy": [
        "packages/observation/src/index.ts"
      ],
      "path": "packages/observation/src/observe.ts",
      "line": 1
    },
    {
      "id": "packages/observation/src/published.ts",
      "label": "published",
      "packageId": "observation",
      "category": "Published projection",
      "summary": "PublishedState — the ONLY types the ui package may import (§3.1). Everything here is what a government of the period could actually know: its own dials and books exactly, the economy only through its statistical apparatus, plus rumors. The prints themselves are made in the eng…",
      "lines": 393,
      "exports": [
        {
          "name": "PolicyPoint",
          "kind": "type",
          "path": "packages/observation/src/published.ts",
          "line": 75
        },
        {
          "name": "IndicatorPoint",
          "kind": "type",
          "path": "packages/observation/src/published.ts",
          "line": 78
        },
        {
          "name": "IndicatorSeries",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 80
        },
        {
          "name": "IndustryPoint",
          "kind": "type",
          "path": "packages/observation/src/published.ts",
          "line": 92
        },
        {
          "name": "LabourMarketPoint",
          "kind": "type",
          "path": "packages/observation/src/published.ts",
          "line": 95
        },
        {
          "name": "HouseholdIncomePoint",
          "kind": "type",
          "path": "packages/observation/src/published.ts",
          "line": 98
        },
        {
          "name": "Grade",
          "kind": "type",
          "path": "packages/observation/src/published.ts",
          "line": 100
        },
        {
          "name": "LongRunLine",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 105
        },
        {
          "name": "ReportCard",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 112
        },
        {
          "name": "PublishedStatute",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 155
        },
        {
          "name": "PublishedBloc",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 180
        },
        {
          "name": "PublishedCorridor",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 192
        },
        {
          "name": "PublishedCampaign",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 204
        },
        {
          "name": "PublishedState",
          "kind": "interface",
          "path": "packages/observation/src/published.ts",
          "line": 214
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/observation/src/longRun.ts"
      ],
      "importedBy": [
        "packages/observation/src/dataExport.ts",
        "packages/observation/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/observation/src/observe.ts"
      ],
      "path": "packages/observation/src/published.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/batch.ts",
      "label": "batch",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Batch runner — the balance dashboard's data source and the M0 DoD probe: N random-policy runs, wall time, NaN count, explosion count.",
      "lines": 122,
      "exports": [
        {
          "name": "BatchResult",
          "kind": "interface",
          "path": "packages/runner/src/batch.ts",
          "line": 26
        },
        {
          "name": "BatchRunResult",
          "kind": "type",
          "path": "packages/runner/src/batch.ts",
          "line": 33
        },
        {
          "name": "UnhashedBatchRunResult",
          "kind": "type",
          "path": "packages/runner/src/batch.ts",
          "line": 34
        },
        {
          "name": "SummaryBatchResult",
          "kind": "type",
          "path": "packages/runner/src/batch.ts",
          "line": 35
        },
        {
          "name": "BatchOptions",
          "kind": "interface",
          "path": "packages/runner/src/batch.ts",
          "line": 37
        },
        {
          "name": "runBatch",
          "kind": "function",
          "path": "packages/runner/src/batch.ts",
          "line": 73
        },
        {
          "name": "runBatchWithoutHashes",
          "kind": "function",
          "path": "packages/runner/src/batch.ts",
          "line": 85
        },
        {
          "name": "runSummaryBatch",
          "kind": "function",
          "path": "packages/runner/src/batch.ts",
          "line": 94
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/metrics.ts",
        "packages/runner/src/policies.ts",
        "packages/runner/src/report.ts",
        "packages/runner/src/run.ts"
      ],
      "importedBy": [
        "packages/runner/src/report.ts",
        "packages/runner/src/stability-cli.ts"
      ],
      "path": "packages/runner/src/batch.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/country-fuzz-artifacts.ts",
      "label": "country-fuzz-artifacts",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "",
      "lines": 47,
      "exports": [
        {
          "name": "WrittenCountryFuzzArtifact",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz-artifacts.ts",
          "line": 6
        },
        {
          "name": "countryFuzzArtifactFilename",
          "kind": "function",
          "path": "packages/runner/src/country-fuzz-artifacts.ts",
          "line": 20
        },
        {
          "name": "writeCountryFuzzArtifact",
          "kind": "function",
          "path": "packages/runner/src/country-fuzz-artifacts.ts",
          "line": 26
        }
      ],
      "imports": [
        "packages/runner/src/country-fuzz.ts"
      ],
      "importedBy": [
        "packages/runner/src/country-fuzz-cli.ts"
      ],
      "path": "packages/runner/src/country-fuzz-artifacts.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/country-fuzz-cli.ts",
      "label": "country-fuzz-cli",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "",
      "lines": 83,
      "exports": [],
      "imports": [
        "packages/runner/src/country-fuzz-artifacts.ts",
        "packages/runner/src/country-fuzz.ts",
        "packages/runner/src/metrics.ts",
        "packages/runner/src/policies.ts"
      ],
      "importedBy": [],
      "path": "packages/runner/src/country-fuzz-cli.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/country-fuzz.ts",
      "label": "country-fuzz",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Reproducible exploration of the country input space.",
      "lines": 507,
      "exports": [
        {
          "name": "COUNTRY_FUZZ_PROFILES",
          "kind": "constant",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 46
        },
        {
          "name": "CountryFuzzProfile",
          "kind": "type",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 47
        },
        {
          "name": "CountryFuzzSeeds",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 49
        },
        {
          "name": "SampledCountry",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 55
        },
        {
          "name": "CountryFuzzFinding",
          "kind": "type",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 66
        },
        {
          "name": "CountryFuzzFindingArtifact",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 79
        },
        {
          "name": "CountryFuzzFailureArtifact",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 87
        },
        {
          "name": "CountryFuzzArtifact",
          "kind": "type",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 104
        },
        {
          "name": "CountryFuzzOutcome",
          "kind": "type",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 106
        },
        {
          "name": "CountryFuzzRunOptions",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 120
        },
        {
          "name": "CountryFuzzSweepOptions",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 133
        },
        {
          "name": "CountryFuzzSweepResult",
          "kind": "interface",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 139
        },
        {
          "name": "countryFuzzSeeds",
          "kind": "function",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 171
        },
        {
          "name": "sampleCountry",
          "kind": "function",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 183
        },
        {
          "name": "CountryFuzzFailurePhase",
          "kind": "type",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 239
        },
        {
          "name": "runCountryFuzzCase",
          "kind": "function",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 350
        },
        {
          "name": "runCountryFuzzSweep",
          "kind": "function",
          "path": "packages/runner/src/country-fuzz.ts",
          "line": 491
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/policies.ts",
        "packages/runner/src/run.ts"
      ],
      "importedBy": [
        "packages/runner/src/country-fuzz-artifacts.ts",
        "packages/runner/src/country-fuzz-cli.ts"
      ],
      "path": "packages/runner/src/country-fuzz.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/debt.ts",
      "label": "debt",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Pure fiscal diagnostics shared by the batch report and investigation tools.",
      "lines": 49,
      "exports": [
        {
          "name": "DEBT_FREE_RATIO",
          "kind": "constant",
          "path": "packages/runner/src/debt.ts",
          "line": 5
        },
        {
          "name": "debtToGdp",
          "kind": "function",
          "path": "packages/runner/src/debt.ts",
          "line": 8
        },
        {
          "name": "firstDebtFreeQuarter",
          "kind": "function",
          "path": "packages/runner/src/debt.ts",
          "line": 12
        },
        {
          "name": "FiscalRatios",
          "kind": "interface",
          "path": "packages/runner/src/debt.ts",
          "line": 18
        },
        {
          "name": "standingProgrammeOutlays",
          "kind": "function",
          "path": "packages/runner/src/debt.ts",
          "line": 26
        },
        {
          "name": "fiscalRatios",
          "kind": "function",
          "path": "packages/runner/src/debt.ts",
          "line": 38
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/runner/src/run.ts"
      ],
      "path": "packages/runner/src/debt.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/export-feedback-cli.ts",
      "label": "export-feedback-cli",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "",
      "lines": 64,
      "exports": [],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/export-feedback.ts"
      ],
      "importedBy": [],
      "path": "packages/runner/src/export-feedback-cli.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/export-feedback.ts",
      "label": "export-feedback",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Test-only causal harness for ordinary foreign-demand volatility.",
      "lines": 508,
      "exports": [
        {
          "name": "ExportFeedbackPath",
          "kind": "type",
          "path": "packages/runner/src/export-feedback.ts",
          "line": 39
        },
        {
          "name": "ExportFeedbackExperiment",
          "kind": "interface",
          "path": "packages/runner/src/export-feedback.ts",
          "line": 45
        },
        {
          "name": "ExportFeedbackHorizon",
          "kind": "interface",
          "path": "packages/runner/src/export-feedback.ts",
          "line": 54
        },
        {
          "name": "EraExportFeedback",
          "kind": "interface",
          "path": "packages/runner/src/export-feedback.ts",
          "line": 73
        },
        {
          "name": "ExportFeedbackReport",
          "kind": "interface",
          "path": "packages/runner/src/export-feedback.ts",
          "line": 81
        },
        {
          "name": "runExportFeedbackExperiment",
          "kind": "function",
          "path": "packages/runner/src/export-feedback.ts",
          "line": 228
        },
        {
          "name": "analyzeExportFeedback",
          "kind": "function",
          "path": "packages/runner/src/export-feedback.ts",
          "line": 480
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/run.ts",
        "packages/runner/src/stability.ts"
      ],
      "importedBy": [
        "packages/runner/src/export-feedback-cli.ts"
      ],
      "path": "packages/runner/src/export-feedback.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/metrics.ts",
      "label": "metrics",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "",
      "lines": 50,
      "exports": [
        {
          "name": "quantile",
          "kind": "function",
          "path": "packages/runner/src/metrics.ts",
          "line": 5
        },
        {
          "name": "summarize",
          "kind": "function",
          "path": "packages/runner/src/metrics.ts",
          "line": 13
        },
        {
          "name": "cagr",
          "kind": "function",
          "path": "packages/runner/src/metrics.ts",
          "line": 26
        },
        {
          "name": "meanAnnualInflation",
          "kind": "function",
          "path": "packages/runner/src/metrics.ts",
          "line": 34
        },
        {
          "name": "meanUnemployment",
          "kind": "function",
          "path": "packages/runner/src/metrics.ts",
          "line": 39
        },
        {
          "name": "priceAt",
          "kind": "function",
          "path": "packages/runner/src/metrics.ts",
          "line": 45
        }
      ],
      "imports": [
        "packages/runner/src/run.ts"
      ],
      "importedBy": [
        "packages/runner/src/batch.ts",
        "packages/runner/src/country-fuzz-cli.ts",
        "packages/runner/src/report.ts",
        "packages/runner/src/stability.ts"
      ],
      "path": "packages/runner/src/metrics.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/perPerson.ts",
      "label": "perPerson",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Independent true-state oracle for country fuzzing. It checks worksheets against the country measured, not against a display helper's own inverse.",
      "lines": 32,
      "exports": [
        {
          "name": "perPersonDiagnostics",
          "kind": "function",
          "path": "packages/runner/src/perPerson.ts",
          "line": 5
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [],
      "path": "packages/runner/src/perPerson.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/policies.ts",
      "label": "policies",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Named runner policies. These are sampling strategies, not engine rules.",
      "lines": 217,
      "exports": [
        {
          "name": "POLICY_IDS",
          "kind": "constant",
          "path": "packages/runner/src/policies.ts",
          "line": 16
        },
        {
          "name": "PolicyId",
          "kind": "type",
          "path": "packages/runner/src/policies.ts",
          "line": 17
        },
        {
          "name": "RunnerPolicy",
          "kind": "type",
          "path": "packages/runner/src/policies.ts",
          "line": 18
        },
        {
          "name": "stopHoarding",
          "kind": "function",
          "path": "packages/runner/src/policies.ts",
          "line": 33
        },
        {
          "name": "developmentalPolicy",
          "kind": "constant",
          "path": "packages/runner/src/policies.ts",
          "line": 45
        },
        {
          "name": "randomPolicy",
          "kind": "constant",
          "path": "packages/runner/src/policies.ts",
          "line": 55
        },
        {
          "name": "regulatedPolicy",
          "kind": "constant",
          "path": "packages/runner/src/policies.ts",
          "line": 138
        },
        {
          "name": "maximalPolicy",
          "kind": "constant",
          "path": "packages/runner/src/policies.ts",
          "line": 173
        },
        {
          "name": "policyFor",
          "kind": "function",
          "path": "packages/runner/src/policies.ts",
          "line": 214
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/runner/src/batch.ts",
        "packages/runner/src/country-fuzz-cli.ts",
        "packages/runner/src/country-fuzz.ts",
        "packages/runner/src/run.ts",
        "packages/runner/src/stability-cli.ts",
        "packages/runner/src/survey.ts"
      ],
      "path": "packages/runner/src/policies.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/report.ts",
      "label": "report",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "",
      "lines": 70,
      "exports": [
        {
          "name": "printReport",
          "kind": "function",
          "path": "packages/runner/src/report.ts",
          "line": 14
        }
      ],
      "imports": [
        "packages/runner/src/batch.ts",
        "packages/runner/src/metrics.ts"
      ],
      "importedBy": [
        "packages/runner/src/batch.ts"
      ],
      "path": "packages/runner/src/report.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/run.ts",
      "label": "run",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Single headless run: seed + script → trajectory or streamed summary. The detailed trajectory remains the unit for property and stability analysis; the ordinary batch report reduces it as the simulation runs.",
      "lines": 418,
      "exports": [
        {
          "name": "TrajectoryPoint",
          "kind": "interface",
          "path": "packages/runner/src/run.ts",
          "line": 34
        },
        {
          "name": "MacroDrivers",
          "kind": "interface",
          "path": "packages/runner/src/run.ts",
          "line": 60
        },
        {
          "name": "MacroEvent",
          "kind": "type",
          "path": "packages/runner/src/run.ts",
          "line": 79
        },
        {
          "name": "RunResult",
          "kind": "interface",
          "path": "packages/runner/src/run.ts",
          "line": 81
        },
        {
          "name": "RunResultWithoutHash",
          "kind": "type",
          "path": "packages/runner/src/run.ts",
          "line": 98
        },
        {
          "name": "RunSummary",
          "kind": "interface",
          "path": "packages/runner/src/run.ts",
          "line": 103
        },
        {
          "name": "RunObserver",
          "kind": "interface",
          "path": "packages/runner/src/run.ts",
          "line": 122
        },
        {
          "name": "RunOptions",
          "kind": "interface",
          "path": "packages/runner/src/run.ts",
          "line": 132
        },
        {
          "name": "eventsBetween",
          "kind": "function",
          "path": "packages/runner/src/run.ts",
          "line": 171
        },
        {
          "name": "trajectoryPoint",
          "kind": "function",
          "path": "packages/runner/src/run.ts",
          "line": 206
        },
        {
          "name": "runOne",
          "kind": "function",
          "path": "packages/runner/src/run.ts",
          "line": 371
        },
        {
          "name": "runOne",
          "kind": "function",
          "path": "packages/runner/src/run.ts",
          "line": 372
        },
        {
          "name": "runOne",
          "kind": "function",
          "path": "packages/runner/src/run.ts",
          "line": 373
        },
        {
          "name": "runSummary",
          "kind": "function",
          "path": "packages/runner/src/run.ts",
          "line": 381
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/debt.ts",
        "packages/runner/src/policies.ts"
      ],
      "importedBy": [
        "packages/runner/src/batch.ts",
        "packages/runner/src/country-fuzz.ts",
        "packages/runner/src/export-feedback.ts",
        "packages/runner/src/metrics.ts",
        "packages/runner/src/stability.ts"
      ],
      "path": "packages/runner/src/run.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/stability-cli.ts",
      "label": "stability-cli",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Long-horizon balance harness: pnpm stability -- --runs 120 --policy all --country all",
      "lines": 68,
      "exports": [],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/batch.ts",
        "packages/runner/src/policies.ts",
        "packages/runner/src/stability-report.ts",
        "packages/runner/src/stability.ts"
      ],
      "importedBy": [],
      "path": "packages/runner/src/stability-cli.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/stability-report.ts",
      "label": "stability-report",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "",
      "lines": 132,
      "exports": [
        {
          "name": "printStabilityReport",
          "kind": "function",
          "path": "packages/runner/src/stability-report.ts",
          "line": 11
        }
      ],
      "imports": [
        "packages/runner/src/stability.ts"
      ],
      "importedBy": [
        "packages/runner/src/stability-cli.ts"
      ],
      "path": "packages/runner/src/stability-report.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/stability.ts",
      "label": "stability",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "Long-horizon macro diagnostics, kept pure so the definitions themselves can be pinned independently of a large stochastic sweep.",
      "lines": 600,
      "exports": [
        {
          "name": "StabilityEra",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 8
        },
        {
          "name": "STABILITY_ERAS",
          "kind": "constant",
          "path": "packages/runner/src/stability.ts",
          "line": 15
        },
        {
          "name": "MACRO_EVENTS",
          "kind": "constant",
          "path": "packages/runner/src/stability.ts",
          "line": 24
        },
        {
          "name": "SHOCK_EXCLUSION_QTRS",
          "kind": "constant",
          "path": "packages/runner/src/stability.ts",
          "line": 33
        },
        {
          "name": "StabilityRun",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 35
        },
        {
          "name": "TailSummary",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 43
        },
        {
          "name": "EraStability",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 55
        },
        {
          "name": "QuietDriverSummary",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 73
        },
        {
          "name": "QuietLaborContractionSummary",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 104
        },
        {
          "name": "QuietDownsideSummary",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 115
        },
        {
          "name": "ShockStability",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 144
        },
        {
          "name": "StabilityReport",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 154
        },
        {
          "name": "SurvivorTrendSummary",
          "kind": "interface",
          "path": "packages/runner/src/stability.ts",
          "line": 164
        },
        {
          "name": "summarizeTails",
          "kind": "function",
          "path": "packages/runner/src/stability.ts",
          "line": 187
        },
        {
          "name": "playableTrajectory",
          "kind": "function",
          "path": "packages/runner/src/stability.ts",
          "line": 205
        },
        {
          "name": "analyzeStability",
          "kind": "function",
          "path": "packages/runner/src/stability.ts",
          "line": 580
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/metrics.ts",
        "packages/runner/src/run.ts"
      ],
      "importedBy": [
        "packages/runner/src/export-feedback.ts",
        "packages/runner/src/stability-cli.ts",
        "packages/runner/src/stability-report.ts"
      ],
      "path": "packages/runner/src/stability.ts",
      "line": 1
    },
    {
      "id": "packages/runner/src/survey.ts",
      "label": "survey",
      "packageId": "runner",
      "category": "Headless runner",
      "summary": "The governments a dial-fit survey samples (#190).",
      "lines": 240,
      "exports": [
        {
          "name": "SURVEY_ARM_IDS",
          "kind": "constant",
          "path": "packages/runner/src/survey.ts",
          "line": 46
        },
        {
          "name": "SurveyArmId",
          "kind": "type",
          "path": "packages/runner/src/survey.ts",
          "line": 47
        },
        {
          "name": "SurveyArm",
          "kind": "interface",
          "path": "packages/runner/src/survey.ts",
          "line": 49
        },
        {
          "name": "welfarePolicy",
          "kind": "constant",
          "path": "packages/runner/src/survey.ts",
          "line": 88
        },
        {
          "name": "moneyPolicy",
          "kind": "constant",
          "path": "packages/runner/src/survey.ts",
          "line": 133
        },
        {
          "name": "extractivePolicy",
          "kind": "constant",
          "path": "packages/runner/src/survey.ts",
          "line": 173
        },
        {
          "name": "SURVEY_ARMS",
          "kind": "constant",
          "path": "packages/runner/src/survey.ts",
          "line": 198
        },
        {
          "name": "surveyQuarters",
          "kind": "function",
          "path": "packages/runner/src/survey.ts",
          "line": 218
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/runner/src/policies.ts"
      ],
      "importedBy": [],
      "path": "packages/runner/src/survey.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/accounts.ts",
      "label": "accounts",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The expenditure accounts, arranged for reading — who the economy's output is actually for.",
      "lines": 132,
      "exports": [
        {
          "name": "ACCOUNT_IDS",
          "kind": "constant",
          "path": "packages/ui/src/accounts.ts",
          "line": 27
        },
        {
          "name": "AccountId",
          "kind": "type",
          "path": "packages/ui/src/accounts.ts",
          "line": 28
        },
        {
          "name": "ACCOUNT_FACE",
          "kind": "constant",
          "path": "packages/ui/src/accounts.ts",
          "line": 32
        },
        {
          "name": "AccountReading",
          "kind": "interface",
          "path": "packages/ui/src/accounts.ts",
          "line": 50
        },
        {
          "name": "readAccounts",
          "kind": "function",
          "path": "packages/ui/src/accounts.ts",
          "line": 73
        },
        {
          "name": "toShares",
          "kind": "function",
          "path": "packages/ui/src/accounts.ts",
          "line": 94
        },
        {
          "name": "accountRows",
          "kind": "function",
          "path": "packages/ui/src/accounts.ts",
          "line": 105
        },
        {
          "name": "publishedSum",
          "kind": "function",
          "path": "packages/ui/src/accounts.ts",
          "line": 129
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/AccountsOverlay.tsx"
      ],
      "path": "packages/ui/src/accounts.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/App.tsx",
      "label": "App",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The war room, on one screen: header letterhead, the instrument wall with the ledger and corridor docked, the control rail, and the wire along the bottom. Overlays are ministry paperwork on top — the ledger's full books, the wire's spike, the study, the records office.",
      "lines": 328,
      "exports": [
        {
          "name": "App",
          "kind": "function",
          "path": "packages/ui/src/App.tsx",
          "line": 35
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/manual.ts",
        "packages/ui/src/panels/AtlasOverlay.tsx",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/CountrySelect.tsx",
        "packages/ui/src/panels/DevConsole.tsx",
        "packages/ui/src/panels/DraftingRoom.tsx",
        "packages/ui/src/panels/HeaderBar.tsx",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/panels/ManualOverlay.tsx",
        "packages/ui/src/panels/NewsWire.tsx",
        "packages/ui/src/panels/ReportCardOverlay.tsx",
        "packages/ui/src/panels/SettingsOverlay.tsx",
        "packages/ui/src/panels/Walkthrough.tsx",
        "packages/ui/src/shell/paperwork.ts",
        "packages/ui/src/shell/useBootSequence.ts",
        "packages/ui/src/shell/useCabinetChrome.ts",
        "packages/ui/src/shell/useGlobalShortcuts.ts",
        "packages/ui/src/shell/usePostingTerms.ts",
        "packages/ui/src/shell/useSceneOverlays.ts",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/walkthrough.ts"
      ],
      "importedBy": [
        "packages/ui/src/main.tsx"
      ],
      "path": "packages/ui/src/App.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/atlas.ts",
      "label": "atlas",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The engine atlas: the game's account of how the game is built.",
      "lines": 243,
      "exports": [
        {
          "name": "AtlasView",
          "kind": "type",
          "path": "packages/ui/src/atlas.ts",
          "line": 50
        },
        {
          "name": "AtlasViewSpec",
          "kind": "interface",
          "path": "packages/ui/src/atlas.ts",
          "line": 52
        },
        {
          "name": "ATLAS_VIEWS",
          "kind": "constant",
          "path": "packages/ui/src/atlas.ts",
          "line": 59
        },
        {
          "name": "AtlasSummary",
          "kind": "interface",
          "path": "packages/ui/src/atlas.ts",
          "line": 65
        },
        {
          "name": "atlasSummary",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 74
        },
        {
          "name": "sourceHref",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 93
        },
        {
          "name": "sourceLabel",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 97
        },
        {
          "name": "shortPath",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 102
        },
        {
          "name": "moduleIndex",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 106
        },
        {
          "name": "packageDepths",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 119
        },
        {
          "name": "packageLayers",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 142
        },
        {
          "name": "PackageTraffic",
          "kind": "interface",
          "path": "packages/ui/src/atlas.ts",
          "line": 152
        },
        {
          "name": "PackageRelations",
          "kind": "interface",
          "path": "packages/ui/src/atlas.ts",
          "line": 159
        },
        {
          "name": "packageRelations",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 164
        },
        {
          "name": "moduleCategories",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 181
        },
        {
          "name": "ModuleFilter",
          "kind": "interface",
          "path": "packages/ui/src/atlas.ts",
          "line": 185
        },
        {
          "name": "filterModules",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 198
        },
        {
          "name": "PIPELINE_NOTES",
          "kind": "constant",
          "path": "packages/ui/src/atlas.ts",
          "line": 218
        },
        {
          "name": "positionNote",
          "kind": "function",
          "path": "packages/ui/src/atlas.ts",
          "line": 231
        }
      ],
      "imports": [
        "packages/ui/src/components/ProjectLinks/links.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/AtlasOverlay.tsx",
        "packages/ui/src/panels/AtlasViews.tsx"
      ],
      "path": "packages/ui/src/atlas.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/budgetChart.ts",
      "label": "budgetChart",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The treasury now has seven exact outlay lines, but a seven-colour pie is not readable in the dossier register. Preserve every book entry in PublishedState and combine the two state-building programmes only for chart geometry.",
      "lines": 83,
      "exports": [
        {
          "name": "OUTLAY_CHART_IDS",
          "kind": "constant",
          "path": "packages/ui/src/budgetChart.ts",
          "line": 15
        },
        {
          "name": "OutlayChartId",
          "kind": "type",
          "path": "packages/ui/src/budgetChart.ts",
          "line": 24
        },
        {
          "name": "OutlayChartValues",
          "kind": "type",
          "path": "packages/ui/src/budgetChart.ts",
          "line": 25
        },
        {
          "name": "outlayChartValues",
          "kind": "function",
          "path": "packages/ui/src/budgetChart.ts",
          "line": 30
        },
        {
          "name": "OUTLAY_FACE",
          "kind": "constant",
          "path": "packages/ui/src/budgetChart.ts",
          "line": 51
        },
        {
          "name": "OUTLAY_CHART_FACE",
          "kind": "constant",
          "path": "packages/ui/src/budgetChart.ts",
          "line": 71
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/AccountsOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/stateFootprint.ts"
      ],
      "path": "packages/ui/src/budgetChart.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/cabinetNavigation.ts",
      "label": "cabinetNavigation",
      "packageId": "ui",
      "category": "UI core",
      "summary": "",
      "lines": 62,
      "exports": [
        {
          "name": "CABINET_GROUPS",
          "kind": "constant",
          "path": "packages/ui/src/cabinetNavigation.ts",
          "line": 1
        },
        {
          "name": "CabinetGroup",
          "kind": "type",
          "path": "packages/ui/src/cabinetNavigation.ts",
          "line": 20
        },
        {
          "name": "CabinetNavigationKey",
          "kind": "type",
          "path": "packages/ui/src/cabinetNavigation.ts",
          "line": 21
        },
        {
          "name": "CABINET_NAVIGATION_KEYS",
          "kind": "constant",
          "path": "packages/ui/src/cabinetNavigation.ts",
          "line": 23
        },
        {
          "name": "CABINET_PANEL_ID",
          "kind": "constant",
          "path": "packages/ui/src/cabinetNavigation.ts",
          "line": 44
        },
        {
          "name": "cabinetTabId",
          "kind": "function",
          "path": "packages/ui/src/cabinetNavigation.ts",
          "line": 46
        },
        {
          "name": "cabinetGroupForKey",
          "kind": "function",
          "path": "packages/ui/src/cabinetNavigation.ts",
          "line": 52
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/levers.ts",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/cabinet/dials.ts",
        "packages/ui/src/shell/useCabinetChrome.ts"
      ],
      "path": "packages/ui/src/cabinetNavigation.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/capacityFunding.ts",
      "label": "capacityFunding",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Size a ministry bid against room left after the cabinet's existing orders. Revenue alone used to bid past full strength, paying for deliveries that fiscal clamps away, and offered FUND even when the engine's in-flight gate refused every bid. Commitments are exact government bo…",
      "lines": 42,
      "exports": [
        {
          "name": "capacityFunding",
          "kind": "function",
          "path": "packages/ui/src/capacityFunding.ts",
          "line": 16
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/cabinet/CapacityRow.tsx"
      ],
      "path": "packages/ui/src/capacityFunding.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/census.ts",
      "label": "census",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The national census read for the page — the arithmetic over the EXACT register, kept out of the component so it can be tested.",
      "lines": 207,
      "exports": [
        {
          "name": "CensusEntry",
          "kind": "type",
          "path": "packages/ui/src/census.ts",
          "line": 30
        },
        {
          "name": "GROWTH_LOOKBACK_QTRS",
          "kind": "constant",
          "path": "packages/ui/src/census.ts",
          "line": 39
        },
        {
          "name": "populationGrowth",
          "kind": "function",
          "path": "packages/ui/src/census.ts",
          "line": 51
        },
        {
          "name": "medianAge",
          "kind": "function",
          "path": "packages/ui/src/census.ts",
          "line": 69
        },
        {
          "name": "ageStructure",
          "kind": "function",
          "path": "packages/ui/src/census.ts",
          "line": 88
        },
        {
          "name": "ResidenceId",
          "kind": "type",
          "path": "packages/ui/src/census.ts",
          "line": 126
        },
        {
          "name": "RESIDENCE_FACE",
          "kind": "constant",
          "path": "packages/ui/src/census.ts",
          "line": 142
        },
        {
          "name": "RESIDENCE_IDS",
          "kind": "constant",
          "path": "packages/ui/src/census.ts",
          "line": 157
        },
        {
          "name": "ResidenceSplit",
          "kind": "interface",
          "path": "packages/ui/src/census.ts",
          "line": 159
        },
        {
          "name": "residenceSplit",
          "kind": "function",
          "path": "packages/ui/src/census.ts",
          "line": 177
        },
        {
          "name": "residenceRows",
          "kind": "function",
          "path": "packages/ui/src/census.ts",
          "line": 193
        },
        {
          "name": "residenceShares",
          "kind": "function",
          "path": "packages/ui/src/census.ts",
          "line": 204
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/plot.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/CensusOverlay.tsx"
      ],
      "path": "packages/ui/src/census.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "label": "AnalogGauge",
      "packageId": "ui",
      "category": "Components",
      "summary": "Dossier-era instrument: an analog gauge on manila, brass-rimmed, with the latest figure rubber-stamped beneath. The needle can only tell you so much — that vagueness is the statistical office's actual competence, not a styling choice.",
      "lines": 316,
      "exports": [
        {
          "name": "AnalogGauge",
          "kind": "function",
          "path": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
          "line": 63
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/WallTile/WallTile.tsx",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/domains.ts",
        "packages/ui/src/perPerson.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/Gauge/Gauge.tsx",
        "packages/ui/src/dev/ComponentGallery.tsx"
      ],
      "path": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "label": "BlankPlate",
      "packageId": "ui",
      "category": "Components",
      "summary": "An unmeasured indicator is a blank brass plate — a feature, not an empty state to apologize for. It names the instrument and what would make it exist; no \"coming soon\" softness.",
      "lines": 82,
      "exports": [
        {
          "name": "BlankPlate",
          "kind": "function",
          "path": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
          "line": 17
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/WallTile/WallTile.tsx",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/maturity.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/Gauge/Gauge.tsx",
        "packages/ui/src/dev/ComponentGallery.tsx"
      ],
      "path": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
      "label": "CorridorPlot",
      "packageId": "ui",
      "category": "Components",
      "summary": "The Narrow Corridor — the closest thing this game has to a map, docked permanently. Connecting-tissue register: hand-drawn strategy-map linework, its own quiet palette, neither dossier brass nor terminal phosphor.",
      "lines": 173,
      "exports": [
        {
          "name": "CorridorPlot",
          "kind": "function",
          "path": "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
          "line": 49
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/WallTile/WallTile.tsx",
        "packages/ui/src/components/ui/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/Instruments.tsx"
      ],
      "path": "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/Gauge/Gauge.tsx",
      "label": "Gauge",
      "packageId": "ui",
      "category": "Components",
      "summary": "The maturity switch — one instrument identity, rendered at its current era.",
      "lines": 41,
      "exports": [
        {
          "name": "Gauge",
          "kind": "function",
          "path": "packages/ui/src/components/Gauge/Gauge.tsx",
          "line": 20
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/perPerson.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/Instruments.tsx"
      ],
      "path": "packages/ui/src/components/Gauge/Gauge.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/labels.ts",
      "label": "labels",
      "packageId": "ui",
      "category": "Components",
      "summary": "Every name an instrument goes by, in one place.",
      "lines": 271,
      "exports": [
        {
          "name": "IndicatorNames",
          "kind": "interface",
          "path": "packages/ui/src/components/labels.ts",
          "line": 15
        },
        {
          "name": "NAMES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 37
        },
        {
          "name": "readingDigits",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 94
        },
        {
          "name": "formatUncertainty",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 100
        },
        {
          "name": "HUMAN_DEVELOPMENT_COMPONENTS",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 103
        },
        {
          "name": "humanDevelopmentBreakdown",
          "kind": "function",
          "path": "packages/ui/src/components/labels.ts",
          "line": 109
        },
        {
          "name": "dossierParts",
          "kind": "function",
          "path": "packages/ui/src/components/labels.ts",
          "line": 122
        },
        {
          "name": "complementReading",
          "kind": "function",
          "path": "packages/ui/src/components/labels.ts",
          "line": 130
        },
        {
          "name": "SECTOR_NAMES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 140
        },
        {
          "name": "COHORT_NAMES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 151
        },
        {
          "name": "COHORT_NOTES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 168
        },
        {
          "name": "BLOC_NAMES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 183
        },
        {
          "name": "BLOC_NOTES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 191
        },
        {
          "name": "INSTITUTION_NAMES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 202
        },
        {
          "name": "PLATFORM_NAMES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 225
        },
        {
          "name": "PLATFORM_NOTES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 241
        },
        {
          "name": "COUNT_NOTES",
          "kind": "constant",
          "path": "packages/ui/src/components/labels.ts",
          "line": 263
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/dev/ComponentGallery.tsx",
        "packages/ui/src/levers.ts",
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/ElectionOverlay.tsx",
        "packages/ui/src/panels/ElectionResultOverlay.tsx",
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/cabinet/BlocRow.tsx",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx",
        "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
        "packages/ui/src/panels/cabinet/ReformRow.tsx",
        "packages/ui/src/panels/cabinet/StatuteRow.tsx",
        "packages/ui/src/perPerson.ts"
      ],
      "path": "packages/ui/src/components/labels.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ProjectLinks/links.ts",
      "label": "links",
      "packageId": "ui",
      "category": "Components",
      "summary": "Where the project lives, as plain data.",
      "lines": 12,
      "exports": [
        {
          "name": "REPOSITORY_URL",
          "kind": "constant",
          "path": "packages/ui/src/components/ProjectLinks/links.ts",
          "line": 10
        },
        {
          "name": "NEW_ISSUE_URL",
          "kind": "constant",
          "path": "packages/ui/src/components/ProjectLinks/links.ts",
          "line": 11
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/atlas.ts",
        "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx"
      ],
      "path": "packages/ui/src/components/ProjectLinks/links.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
      "label": "ProjectLinks",
      "packageId": "ui",
      "category": "Components",
      "summary": "Stable routes back to the public project. Kept in one component because the posting room and the records office both expose them: the first is the front door, while the second remains reachable once a run has started.",
      "lines": 45,
      "exports": [
        {
          "name": "ProjectLinks",
          "kind": "function",
          "path": "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
          "line": 13
        }
      ],
      "imports": [
        "packages/ui/src/components/ProjectLinks/links.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/CountrySelect.tsx",
        "packages/ui/src/panels/SettingsOverlay.tsx"
      ],
      "path": "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "label": "RackStrip",
      "packageId": "ui",
      "category": "Components",
      "summary": "One instrument, compressed to a single line — the rack's unit.",
      "lines": 139,
      "exports": [
        {
          "name": "RackStrip",
          "kind": "function",
          "path": "packages/ui/src/components/RackStrip/RackStrip.tsx",
          "line": 53
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/domains.ts",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/perPerson.ts",
        "packages/ui/src/wallPlan.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/Instruments.tsx"
      ],
      "path": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/series.ts",
      "label": "series",
      "packageId": "ui",
      "category": "Components",
      "summary": "Shared shaping of IndicatorSeries for rendering — latest print per quarter, plus whether a revision moved a number the player already saw.",
      "lines": 182,
      "exports": [
        {
          "name": "ShapedPoint",
          "kind": "interface",
          "path": "packages/ui/src/components/series.ts",
          "line": 12
        },
        {
          "name": "shapeSeries",
          "kind": "function",
          "path": "packages/ui/src/components/series.ts",
          "line": 34
        },
        {
          "name": "RollingMonths",
          "kind": "type",
          "path": "packages/ui/src/components/series.ts",
          "line": 67
        },
        {
          "name": "rollingAverage",
          "kind": "function",
          "path": "packages/ui/src/components/series.ts",
          "line": 83
        },
        {
          "name": "STAMP_WINDOW_QTRS",
          "kind": "constant",
          "path": "packages/ui/src/components/series.ts",
          "line": 126
        },
        {
          "name": "MATERIAL_REVISION_BANDS",
          "kind": "constant",
          "path": "packages/ui/src/components/series.ts",
          "line": 134
        },
        {
          "name": "MATERIAL_REVISION_FACE_FRACTION",
          "kind": "constant",
          "path": "packages/ui/src/components/series.ts",
          "line": 136
        },
        {
          "name": "stampWorthyRevision",
          "kind": "function",
          "path": "packages/ui/src/components/series.ts",
          "line": 157
        },
        {
          "name": "quarterDelta",
          "kind": "function",
          "path": "packages/ui/src/components/series.ts",
          "line": 176
        },
        {
          "name": "qtrLabel",
          "kind": "constant",
          "path": "packages/ui/src/components/series.ts",
          "line": 181
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/accounts.ts",
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/components/ui/LineChart/LineChart.tsx",
        "packages/ui/src/finance.ts",
        "packages/ui/src/monetaryStance.ts",
        "packages/ui/src/panels/AccountsOverlay.tsx",
        "packages/ui/src/panels/StudyOverlay.tsx",
        "packages/ui/src/panels/WealthOverlay.tsx",
        "packages/ui/src/panels/cabinet/StanceBriefing.tsx"
      ],
      "path": "packages/ui/src/components/series.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "label": "TerminalTicker",
      "packageId": "ui",
      "category": "Components",
      "summary": "Terminal-era instrument: dense phosphor line on near-black, tight bands, live-feeling readout. Superseded first prints stay on screen with a strikethrough beside the reprint — the machine remembers what it told you. No shadows, no gradients, no rounding: hairlines only.",
      "lines": 376,
      "exports": [
        {
          "name": "TerminalTicker",
          "kind": "function",
          "path": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
          "line": 127
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/WallTile/WallTile.tsx",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/domains.ts",
        "packages/ui/src/perPerson.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/Gauge/Gauge.tsx",
        "packages/ui/src/dev/ComponentGallery.tsx"
      ],
      "path": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/Button/Button.tsx",
      "label": "Button",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 63,
      "exports": [
        {
          "name": "ButtonVariant",
          "kind": "type",
          "path": "packages/ui/src/components/ui/Button/Button.tsx",
          "line": 4
        },
        {
          "name": "ButtonSize",
          "kind": "type",
          "path": "packages/ui/src/components/ui/Button/Button.tsx",
          "line": 5
        },
        {
          "name": "ButtonProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/Button/Button.tsx",
          "line": 23
        },
        {
          "name": "Button",
          "kind": "constant",
          "path": "packages/ui/src/components/ui/Button/Button.tsx",
          "line": 30
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/Modal/Modal.tsx",
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/Button/Button.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/ChartFrame/ChartFrame.tsx",
      "label": "ChartFrame",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 68,
      "exports": [
        {
          "name": "ChartLegendItem",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/ChartFrame/ChartFrame.tsx",
          "line": 3
        },
        {
          "name": "ChartFrameProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/ChartFrame/ChartFrame.tsx",
          "line": 9
        },
        {
          "name": "ChartFrame",
          "kind": "function",
          "path": "packages/ui/src/components/ui/ChartFrame/ChartFrame.tsx",
          "line": 23
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/ChartFrame/ChartFrame.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/DisclosureSection/DisclosureSection.tsx",
      "label": "DisclosureSection",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 33,
      "exports": [
        {
          "name": "DisclosureSection",
          "kind": "function",
          "path": "packages/ui/src/components/ui/DisclosureSection/DisclosureSection.tsx",
          "line": 3
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/DisclosureSection/DisclosureSection.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
      "label": "DonutChart",
      "packageId": "ui",
      "category": "Components",
      "summary": "A share of a whole, in ink on paper: a donut and the table that reads it.",
      "lines": 108,
      "exports": [
        {
          "name": "DonutChartProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
          "line": 17
        },
        {
          "name": "DonutChart",
          "kind": "function",
          "path": "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
          "line": 30
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/EmptyState/EmptyState.tsx",
      "label": "EmptyState",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 12,
      "exports": [
        {
          "name": "EmptyState",
          "kind": "function",
          "path": "packages/ui/src/components/ui/EmptyState/EmptyState.tsx",
          "line": 3
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/EmptyState/EmptyState.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/index.ts",
      "label": "index",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 33,
      "exports": [],
      "imports": [
        "packages/ui/src/components/ui/Button/Button.tsx",
        "packages/ui/src/components/ui/ChartFrame/ChartFrame.tsx",
        "packages/ui/src/components/ui/DisclosureSection/DisclosureSection.tsx",
        "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
        "packages/ui/src/components/ui/EmptyState/EmptyState.tsx",
        "packages/ui/src/components/ui/LineChart/LineChart.tsx",
        "packages/ui/src/components/ui/Metric/Metric.tsx",
        "packages/ui/src/components/ui/Modal/Modal.tsx",
        "packages/ui/src/components/ui/OverlayLayout/OverlayLayout.tsx",
        "packages/ui/src/components/ui/Panel/Panel.tsx",
        "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
        "packages/ui/src/components/ui/ProgressBar/ProgressBar.tsx",
        "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
        "packages/ui/src/components/ui/SectionHeading/SectionHeading.tsx",
        "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
        "packages/ui/src/components/ui/SliderField/SliderField.tsx",
        "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
        "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
        "packages/ui/src/components/ui/Tooltip/placement.ts",
        "packages/ui/src/components/ui/useFocusTrap.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx",
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/components/WallTile/WallTile.tsx",
        "packages/ui/src/dev/ComponentGallery.tsx",
        "packages/ui/src/panels/AccountsOverlay.tsx",
        "packages/ui/src/panels/AtlasOverlay.tsx",
        "packages/ui/src/panels/AtlasViews.tsx",
        "packages/ui/src/panels/CensusOverlay.tsx",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/CountrySelect.tsx",
        "packages/ui/src/panels/DevConsole.tsx",
        "packages/ui/src/panels/DraftingRoom.tsx",
        "packages/ui/src/panels/ElectionOverlay.tsx",
        "packages/ui/src/panels/ElectionResultOverlay.tsx",
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/HeaderBar.tsx",
        "packages/ui/src/panels/HouseholdOverlay.tsx",
        "packages/ui/src/panels/IndustryOverlay.tsx",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/panels/LabourOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/LedgerPanel.tsx",
        "packages/ui/src/panels/ManualOverlay.tsx",
        "packages/ui/src/panels/NewsWire.tsx",
        "packages/ui/src/panels/PolicyOverlay.tsx",
        "packages/ui/src/panels/PostingTerms.tsx",
        "packages/ui/src/panels/PublicAssetBook.tsx",
        "packages/ui/src/panels/ReportCardOverlay.tsx",
        "packages/ui/src/panels/SettingsOverlay.tsx",
        "packages/ui/src/panels/StudyOverlay.tsx",
        "packages/ui/src/panels/StudyReport.tsx",
        "packages/ui/src/panels/Walkthrough.tsx",
        "packages/ui/src/panels/WealthOverlay.tsx",
        "packages/ui/src/panels/WireOverlay.tsx",
        "packages/ui/src/panels/YieldCurveBook.tsx",
        "packages/ui/src/panels/cabinet/BlocRow.tsx",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx",
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
        "packages/ui/src/panels/cabinet/ReformRow.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
        "packages/ui/src/panels/cabinet/StatuteRow.tsx",
        "packages/ui/src/shell/useCabinetChrome.ts"
      ],
      "path": "packages/ui/src/components/ui/index.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/LineChart/LineChart.tsx",
      "label": "LineChart",
      "packageId": "ui",
      "category": "Components",
      "summary": "The compact labelled line — a `TimeSeriesChart` preset for dense bays.",
      "lines": 86,
      "exports": [
        {
          "name": "LineChartProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/LineChart/LineChart.tsx",
          "line": 15
        },
        {
          "name": "LineChart",
          "kind": "function",
          "path": "packages/ui/src/components/ui/LineChart/LineChart.tsx",
          "line": 33
        }
      ],
      "imports": [
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/LineChart/LineChart.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/Metric/Metric.tsx",
      "label": "Metric",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 36,
      "exports": [
        {
          "name": "MetricTone",
          "kind": "type",
          "path": "packages/ui/src/components/ui/Metric/Metric.tsx",
          "line": 4
        },
        {
          "name": "MetricProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/Metric/Metric.tsx",
          "line": 14
        },
        {
          "name": "Metric",
          "kind": "function",
          "path": "packages/ui/src/components/ui/Metric/Metric.tsx",
          "line": 23
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/Metric/Metric.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/Modal/Modal.tsx",
      "label": "Modal",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 38,
      "exports": [
        {
          "name": "ModalSize",
          "kind": "type",
          "path": "packages/ui/src/components/ui/Modal/Modal.tsx",
          "line": 5
        },
        {
          "name": "Modal",
          "kind": "function",
          "path": "packages/ui/src/components/ui/Modal/Modal.tsx",
          "line": 13
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Button/Button.tsx",
        "packages/ui/src/components/ui/useFocusTrap.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/Modal/Modal.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/OverlayLayout/OverlayLayout.tsx",
      "label": "OverlayLayout",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 26,
      "exports": [
        {
          "name": "OverlayLayout",
          "kind": "function",
          "path": "packages/ui/src/components/ui/OverlayLayout/OverlayLayout.tsx",
          "line": 3
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/OverlayLayout/OverlayLayout.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/Panel/Panel.tsx",
      "label": "Panel",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 46,
      "exports": [
        {
          "name": "PanelTone",
          "kind": "type",
          "path": "packages/ui/src/components/ui/Panel/Panel.tsx",
          "line": 3
        },
        {
          "name": "PanelProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/Panel/Panel.tsx",
          "line": 13
        },
        {
          "name": "Panel",
          "kind": "function",
          "path": "packages/ui/src/components/ui/Panel/Panel.tsx",
          "line": 22
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/Panel/Panel.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
      "label": "PhaseChart",
      "packageId": "ui",
      "category": "Components",
      "summary": "Two measured series plotted against each other, with a shaded corner.",
      "lines": 345,
      "exports": [
        {
          "name": "PhaseChartProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
          "line": 33
        },
        {
          "name": "PhaseChart",
          "kind": "function",
          "path": "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
          "line": 64
        }
      ],
      "imports": [
        "packages/ui/src/plot.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/ProgressBar/ProgressBar.tsx",
      "label": "ProgressBar",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 10,
      "exports": [
        {
          "name": "ProgressBar",
          "kind": "function",
          "path": "packages/ui/src/components/ui/ProgressBar/ProgressBar.tsx",
          "line": 1
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/ProgressBar/ProgressBar.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
      "label": "SectionBar",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 40,
      "exports": [
        {
          "name": "SectionBarProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
          "line": 4
        },
        {
          "name": "SectionBar",
          "kind": "function",
          "path": "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
          "line": 13
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/SectionHeading/SectionHeading.tsx",
      "label": "SectionHeading",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 14,
      "exports": [
        {
          "name": "SectionHeading",
          "kind": "function",
          "path": "packages/ui/src/components/ui/SectionHeading/SectionHeading.tsx",
          "line": 3
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/SectionHeading/SectionHeading.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
      "label": "SegmentedControl",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 61,
      "exports": [
        {
          "name": "SegmentOption",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
          "line": 3
        },
        {
          "name": "SegmentedControl",
          "kind": "function",
          "path": "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
          "line": 10
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/SliderField/SliderField.tsx",
      "label": "SliderField",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 76,
      "exports": [
        {
          "name": "SliderFieldProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/SliderField/SliderField.tsx",
          "line": 4
        },
        {
          "name": "SliderField",
          "kind": "function",
          "path": "packages/ui/src/components/ui/SliderField/SliderField.tsx",
          "line": 20
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/SliderField/SliderField.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
      "label": "StackedAreaChart",
      "packageId": "ui",
      "category": "Components",
      "summary": "The same shares, over the whole century: a stacked band chart in ink on paper. The pie beside it answers \"what is the mix now\"; this answers \"what did the mix do when I moved the dial\", which is the question a headline total can never answer.",
      "lines": 137,
      "exports": [
        {
          "name": "StackedAreaChartProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
          "line": 15
        },
        {
          "name": "StackedAreaChart",
          "kind": "function",
          "path": "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
          "line": 37
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
      "label": "TimeSeriesChart",
      "packageId": "ui",
      "category": "Components",
      "summary": "The one time-series painter. Every line, area and ribbon in the game goes through it — the wall's terminal ticker, the treasury ledger, the expenditure accounts, the finance overlay, the census.",
      "lines": 556,
      "exports": [
        {
          "name": "TimeSeriesChart",
          "kind": "function",
          "path": "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
          "line": 88
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
        "packages/ui/src/plot.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/LineChart/LineChart.tsx",
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
      "label": "types",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 88,
      "exports": [
        {
          "name": "ChartRegister",
          "kind": "type",
          "path": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
          "line": 6
        },
        {
          "name": "ChartTrace",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
          "line": 8
        },
        {
          "name": "ChartRule",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
          "line": 25
        },
        {
          "name": "TimeSeriesChartProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
          "line": 36
        }
      ],
      "imports": [
        "packages/ui/src/plot.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx"
      ],
      "path": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/Tooltip/placement.ts",
      "label": "placement",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 46,
      "exports": [
        {
          "name": "TooltipSide",
          "kind": "type",
          "path": "packages/ui/src/components/ui/Tooltip/placement.ts",
          "line": 1
        },
        {
          "name": "placeTooltip",
          "kind": "function",
          "path": "packages/ui/src/components/ui/Tooltip/placement.ts",
          "line": 20
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
        "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/Tooltip/placement.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "label": "Tooltip",
      "packageId": "ui",
      "category": "Components",
      "summary": "One tooltip for the whole game.",
      "lines": 301,
      "exports": [
        {
          "name": "TooltipProps",
          "kind": "interface",
          "path": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
          "line": 92
        },
        {
          "name": "Tooltip",
          "kind": "function",
          "path": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
          "line": 104
        },
        {
          "name": "TooltipLabel",
          "kind": "function",
          "path": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
          "line": 278
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/Tooltip/placement.ts",
        "packages/ui/src/components/ui/Tooltip/placement.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/ui/Button/Button.tsx",
        "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
        "packages/ui/src/components/ui/Metric/Metric.tsx",
        "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
        "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
        "packages/ui/src/components/ui/SliderField/SliderField.tsx",
        "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/ui/useFocusTrap.ts",
      "label": "useFocusTrap",
      "packageId": "ui",
      "category": "Components",
      "summary": "",
      "lines": 78,
      "exports": [
        {
          "name": "useFocusTrap",
          "kind": "function",
          "path": "packages/ui/src/components/ui/useFocusTrap.ts",
          "line": 20
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/components/ui/Modal/Modal.tsx",
        "packages/ui/src/components/ui/index.ts"
      ],
      "path": "packages/ui/src/components/ui/useFocusTrap.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/components/WallTile/WallTile.tsx",
      "label": "WallTile",
      "packageId": "ui",
      "category": "Components",
      "summary": "The frame every instrument on the wall sits in — and the one place the wall's layout contract is written down.",
      "lines": 103,
      "exports": [
        {
          "name": "WallTile",
          "kind": "function",
          "path": "packages/ui/src/components/WallTile/WallTile.tsx",
          "line": 77
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
        "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/panels/LedgerPanel.tsx"
      ],
      "path": "packages/ui/src/components/WallTile/WallTile.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/countryDraft.ts",
      "label": "countryDraft",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The drafting room's arithmetic — what a country's fields are, what they are allowed to be, and how a draft becomes a document somebody else can open.",
      "lines": 441,
      "exports": [
        {
          "name": "DRAFT_GROUP_IDS",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 39
        },
        {
          "name": "DraftGroupId",
          "kind": "type",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 40
        },
        {
          "name": "DRAFT_GROUPS",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 44
        },
        {
          "name": "FieldFormat",
          "kind": "type",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 72
        },
        {
          "name": "DraftField",
          "kind": "interface",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 74
        },
        {
          "name": "DRAFT_FIELDS",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 118
        },
        {
          "name": "fieldsInGroup",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 226
        },
        {
          "name": "formatFieldValue",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 229
        },
        {
          "name": "readField",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 252
        },
        {
          "name": "writeField",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 271
        },
        {
          "name": "AGE_SHAPE_LABELS",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 294
        },
        {
          "name": "draftFrom",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 319
        },
        {
          "name": "reviseDraft",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 331
        },
        {
          "name": "draftChanges",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 356
        },
        {
          "name": "draftPopulation",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 369
        },
        {
          "name": "draftKey",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 375
        },
        {
          "name": "SHARE_FRAGMENT_KEY",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 384
        },
        {
          "name": "encodeShare",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 400
        },
        {
          "name": "decodeShare",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 406
        },
        {
          "name": "sharedCountryFromUrl",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 424
        },
        {
          "name": "shareUrl",
          "kind": "function",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 430
        },
        {
          "name": "shareFilename",
          "kind": "constant",
          "path": "packages/ui/src/countryDraft.ts",
          "line": 436
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/ui/src/components/labels.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx",
        "packages/ui/src/panels/CountrySelect.tsx",
        "packages/ui/src/panels/DraftingRoom.tsx",
        "packages/ui/src/panels/StudyReport.tsx",
        "packages/ui/src/panels/StudyReport.tsx",
        "packages/ui/src/shell/useBootSequence.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "path": "packages/ui/src/countryDraft.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/dev/ComponentGallery.tsx",
      "label": "ComponentGallery",
      "packageId": "ui",
      "category": "Development tools",
      "summary": "",
      "lines": 220,
      "exports": [
        {
          "name": "ComponentGallery",
          "kind": "function",
          "path": "packages/ui/src/dev/ComponentGallery.tsx",
          "line": 47
        }
      ],
      "imports": [
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/dev/galleryFixtures.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/main.tsx"
      ],
      "path": "packages/ui/src/dev/ComponentGallery.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/dev/galleryFixtures.ts",
      "label": "galleryFixtures",
      "packageId": "ui",
      "category": "Development tools",
      "summary": "Deterministic published series for the component gallery.",
      "lines": 329,
      "exports": [
        {
          "name": "BOARD_SLOT",
          "kind": "constant",
          "path": "packages/ui/src/dev/galleryFixtures.ts",
          "line": 45
        },
        {
          "name": "GALLERY_NOW",
          "kind": "constant",
          "path": "packages/ui/src/dev/galleryFixtures.ts",
          "line": 48
        },
        {
          "name": "GALLERY_INSTRUMENTS",
          "kind": "constant",
          "path": "packages/ui/src/dev/galleryFixtures.ts",
          "line": 299
        }
      ],
      "imports": [
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/dev/ComponentGallery.tsx"
      ],
      "path": "packages/ui/src/dev/galleryFixtures.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/devScenario.ts",
      "label": "devScenario",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Dev scenarios — \"start me in 1975 with a big, rich, well-surveyed country.\"",
      "lines": 85,
      "exports": [
        {
          "name": "YEAR_ZERO",
          "kind": "constant",
          "path": "packages/ui/src/devScenario.ts",
          "line": 19
        },
        {
          "name": "yearOfTick",
          "kind": "constant",
          "path": "packages/ui/src/devScenario.ts",
          "line": 21
        },
        {
          "name": "quarterOfTick",
          "kind": "constant",
          "path": "packages/ui/src/devScenario.ts",
          "line": 23
        },
        {
          "name": "tickLabel",
          "kind": "constant",
          "path": "packages/ui/src/devScenario.ts",
          "line": 25
        },
        {
          "name": "tickForYear",
          "kind": "function",
          "path": "packages/ui/src/devScenario.ts",
          "line": 28
        },
        {
          "name": "DevScenario",
          "kind": "interface",
          "path": "packages/ui/src/devScenario.ts",
          "line": 33
        },
        {
          "name": "DEFAULT_SCENARIO",
          "kind": "constant",
          "path": "packages/ui/src/devScenario.ts",
          "line": 49
        },
        {
          "name": "applyScenario",
          "kind": "function",
          "path": "packages/ui/src/devScenario.ts",
          "line": 58
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/DevConsole.tsx",
        "packages/ui/src/panels/StudyReport.tsx",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/worker/protocol.ts",
        "packages/ui/src/worker/sim.worker.ts"
      ],
      "path": "packages/ui/src/devScenario.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/domains.ts",
      "label": "domains",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The printed face of every dial.",
      "lines": 343,
      "exports": [
        {
          "name": "Domain",
          "kind": "interface",
          "path": "packages/ui/src/domains.ts",
          "line": 46
        },
        {
          "name": "Reading",
          "kind": "interface",
          "path": "packages/ui/src/domains.ts",
          "line": 52
        },
        {
          "name": "INDICATOR_FACE",
          "kind": "constant",
          "path": "packages/ui/src/domains.ts",
          "line": 65
        },
        {
          "name": "FACE_MARK",
          "kind": "constant",
          "path": "packages/ui/src/domains.ts",
          "line": 263
        },
        {
          "name": "niceBounds",
          "kind": "function",
          "path": "packages/ui/src/domains.ts",
          "line": 304
        },
        {
          "name": "gaugeDomain",
          "kind": "function",
          "path": "packages/ui/src/domains.ts",
          "line": 318
        },
        {
          "name": "faceScale",
          "kind": "function",
          "path": "packages/ui/src/domains.ts",
          "line": 329
        },
        {
          "name": "readNeedle",
          "kind": "function",
          "path": "packages/ui/src/domains.ts",
          "line": 335
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/perPerson.ts"
      ],
      "path": "packages/ui/src/domains.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/env.d.ts",
      "label": "env.d",
      "packageId": "ui",
      "category": "UI core",
      "summary": "",
      "lines": 12,
      "exports": [],
      "imports": [],
      "importedBy": [],
      "path": "packages/ui/src/env.d.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/finance.ts",
      "label": "finance",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The financial system's arithmetic, out of the component.",
      "lines": 307,
      "exports": [
        {
          "name": "LEVERAGE_RAIL",
          "kind": "constant",
          "path": "packages/ui/src/finance.ts",
          "line": 44
        },
        {
          "name": "VALUATION_RAIL",
          "kind": "constant",
          "path": "packages/ui/src/finance.ts",
          "line": 45
        },
        {
          "name": "FINANCE_INDICATORS",
          "kind": "constant",
          "path": "packages/ui/src/finance.ts",
          "line": 48
        },
        {
          "name": "readSeries",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 56
        },
        {
          "name": "tracePoints",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 62
        },
        {
          "name": "CrisisEpisode",
          "kind": "interface",
          "path": "packages/ui/src/finance.ts",
          "line": 78
        },
        {
          "name": "crisisEpisodes",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 86
        },
        {
          "name": "bubbleTicks",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 105
        },
        {
          "name": "fragilityTrail",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 118
        },
        {
          "name": "fragility",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 140
        },
        {
          "name": "Standing",
          "kind": "type",
          "path": "packages/ui/src/finance.ts",
          "line": 144
        },
        {
          "name": "standingAt",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 147
        },
        {
          "name": "STANDING_COPY",
          "kind": "constant",
          "path": "packages/ui/src/finance.ts",
          "line": 163
        },
        {
          "name": "StanceLine",
          "kind": "interface",
          "path": "packages/ui/src/finance.ts",
          "line": 189
        },
        {
          "name": "stanceLines",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 238
        },
        {
          "name": "FinanceReading",
          "kind": "interface",
          "path": "packages/ui/src/finance.ts",
          "line": 254
        },
        {
          "name": "FLOOR_MARGIN",
          "kind": "constant",
          "path": "packages/ui/src/finance.ts",
          "line": 280
        },
        {
          "name": "readFinance",
          "kind": "function",
          "path": "packages/ui/src/finance.ts",
          "line": 282
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/plot.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/FinanceOverlay.tsx"
      ],
      "path": "packages/ui/src/finance.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/financeCopy.ts",
      "label": "financeCopy",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The reading note under each view. One paragraph, and each states a fact the figure above it cannot state on its own — never a restatement of the axes. The words for individual levers and instruments live in the handbook (`levers.ts`, `NAMES`); nothing here duplicates them.",
      "lines": 17,
      "exports": [
        {
          "name": "FINANCE_NOTE",
          "kind": "constant",
          "path": "packages/ui/src/financeCopy.ts",
          "line": 7
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/panels/FinanceOverlay.tsx"
      ],
      "path": "packages/ui/src/financeCopy.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/gameRules.ts",
      "label": "gameRules",
      "packageId": "ui",
      "category": "UI core",
      "summary": "How the desk reads the rules of the run.",
      "lines": 96,
      "exports": [
        {
          "name": "RuleCopy",
          "kind": "interface",
          "path": "packages/ui/src/gameRules.ts",
          "line": 17
        },
        {
          "name": "RULE_COPY",
          "kind": "constant",
          "path": "packages/ui/src/gameRules.ts",
          "line": 29
        },
        {
          "name": "activeRuleMarks",
          "kind": "function",
          "path": "packages/ui/src/gameRules.ts",
          "line": 63
        },
        {
          "name": "CapitalReading",
          "kind": "interface",
          "path": "packages/ui/src/gameRules.ts",
          "line": 71
        },
        {
          "name": "capitalReading",
          "kind": "function",
          "path": "packages/ui/src/gameRules.ts",
          "line": 80
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/CountrySelect.tsx",
        "packages/ui/src/panels/HeaderBar.tsx"
      ],
      "path": "packages/ui/src/gameRules.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/households.ts",
      "label": "households",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The household-budget survey, arranged for reading.",
      "lines": 180,
      "exports": [
        {
          "name": "QUINTILE_FACE",
          "kind": "constant",
          "path": "packages/ui/src/households.ts",
          "line": 21
        },
        {
          "name": "HouseholdAvailability",
          "kind": "type",
          "path": "packages/ui/src/households.ts",
          "line": 57
        },
        {
          "name": "householdAvailability",
          "kind": "function",
          "path": "packages/ui/src/households.ts",
          "line": 59
        },
        {
          "name": "QuintileReading",
          "kind": "interface",
          "path": "packages/ui/src/households.ts",
          "line": 76
        },
        {
          "name": "HouseholdRelease",
          "kind": "interface",
          "path": "packages/ui/src/households.ts",
          "line": 90
        },
        {
          "name": "readHouseholds",
          "kind": "function",
          "path": "packages/ui/src/households.ts",
          "line": 103
        },
        {
          "name": "householdShares",
          "kind": "function",
          "path": "packages/ui/src/households.ts",
          "line": 129
        },
        {
          "name": "householdShareRows",
          "kind": "function",
          "path": "packages/ui/src/households.ts",
          "line": 140
        },
        {
          "name": "QuintileTrace",
          "kind": "interface",
          "path": "packages/ui/src/households.ts",
          "line": 150
        },
        {
          "name": "householdIncomeTraces",
          "kind": "function",
          "path": "packages/ui/src/households.ts",
          "line": 158
        },
        {
          "name": "latestIndicator",
          "kind": "function",
          "path": "packages/ui/src/households.ts",
          "line": 169
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/plot.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/HouseholdOverlay.tsx"
      ],
      "path": "packages/ui/src/households.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/incidence.ts",
      "label": "incidence",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Fiscal incidence — who a drafted order actually reaches.",
      "lines": 83,
      "exports": [
        {
          "name": "IncidenceRow",
          "kind": "interface",
          "path": "packages/ui/src/incidence.ts",
          "line": 27
        },
        {
          "name": "Incidence",
          "kind": "interface",
          "path": "packages/ui/src/incidence.ts",
          "line": 35
        },
        {
          "name": "transferIncidence",
          "kind": "function",
          "path": "packages/ui/src/incidence.ts",
          "line": 59
        },
        {
          "name": "dialIncidence",
          "kind": "function",
          "path": "packages/ui/src/incidence.ts",
          "line": 79
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx"
      ],
      "path": "packages/ui/src/incidence.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/industry.ts",
      "label": "industry",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The industrial census, arranged for reading — which industries make the economy, and who they employ.",
      "lines": 261,
      "exports": [
        {
          "name": "SECTOR_FACE",
          "kind": "constant",
          "path": "packages/ui/src/industry.ts",
          "line": 44
        },
        {
          "name": "IndustryLens",
          "kind": "type",
          "path": "packages/ui/src/industry.ts",
          "line": 76
        },
        {
          "name": "CensusAvailability",
          "kind": "type",
          "path": "packages/ui/src/industry.ts",
          "line": 91
        },
        {
          "name": "censusAvailability",
          "kind": "function",
          "path": "packages/ui/src/industry.ts",
          "line": 93
        },
        {
          "name": "IndustryReading",
          "kind": "interface",
          "path": "packages/ui/src/industry.ts",
          "line": 100
        },
        {
          "name": "IndustryRelease",
          "kind": "interface",
          "path": "packages/ui/src/industry.ts",
          "line": 128
        },
        {
          "name": "readIndustry",
          "kind": "function",
          "path": "packages/ui/src/industry.ts",
          "line": 159
        },
        {
          "name": "toShares",
          "kind": "function",
          "path": "packages/ui/src/industry.ts",
          "line": 206
        },
        {
          "name": "industryRows",
          "kind": "function",
          "path": "packages/ui/src/industry.ts",
          "line": 220
        },
        {
          "name": "GROWTH_MIN_QTRS",
          "kind": "constant",
          "path": "packages/ui/src/industry.ts",
          "line": 242
        },
        {
          "name": "industryGrowth",
          "kind": "function",
          "path": "packages/ui/src/industry.ts",
          "line": 244
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/perPerson.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/IndustryOverlay.tsx"
      ],
      "path": "packages/ui/src/industry.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/labour.ts",
      "label": "labour",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The occupational labour survey, arranged for the labour office.",
      "lines": 137,
      "exports": [
        {
          "name": "LABOUR_CLASS_FACE",
          "kind": "constant",
          "path": "packages/ui/src/labour.ts",
          "line": 14
        },
        {
          "name": "LabourAvailability",
          "kind": "type",
          "path": "packages/ui/src/labour.ts",
          "line": 38
        },
        {
          "name": "labourAvailability",
          "kind": "function",
          "path": "packages/ui/src/labour.ts",
          "line": 40
        },
        {
          "name": "LabourClassReading",
          "kind": "interface",
          "path": "packages/ui/src/labour.ts",
          "line": 57
        },
        {
          "name": "LabourRelease",
          "kind": "interface",
          "path": "packages/ui/src/labour.ts",
          "line": 69
        },
        {
          "name": "readLabour",
          "kind": "function",
          "path": "packages/ui/src/labour.ts",
          "line": 77
        },
        {
          "name": "LabourTrace",
          "kind": "interface",
          "path": "packages/ui/src/labour.ts",
          "line": 94
        },
        {
          "name": "labourTraces",
          "kind": "function",
          "path": "packages/ui/src/labour.ts",
          "line": 101
        },
        {
          "name": "labourIndicatorForQuarter",
          "kind": "function",
          "path": "packages/ui/src/labour.ts",
          "line": 123
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/plot.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/LabourOverlay.tsx"
      ],
      "path": "packages/ui/src/labour.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/layoutPreferences.ts",
      "label": "layoutPreferences",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Browser-only layout preferences. These change how much of the war room is visible, never what the country does, so they live beside the wall pins in localStorage rather than in a save or the game store.",
      "lines": 28,
      "exports": [
        {
          "name": "CABINET_COLLAPSED_KEY",
          "kind": "constant",
          "path": "packages/ui/src/layoutPreferences.ts",
          "line": 7
        },
        {
          "name": "cabinetStartsCollapsed",
          "kind": "function",
          "path": "packages/ui/src/layoutPreferences.ts",
          "line": 12
        },
        {
          "name": "rememberCabinetCollapsed",
          "kind": "function",
          "path": "packages/ui/src/layoutPreferences.ts",
          "line": 20
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/shell/useCabinetChrome.ts"
      ],
      "path": "packages/ui/src/layoutPreferences.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/levers.ts",
      "label": "levers",
      "packageId": "ui",
      "category": "UI core",
      "summary": "What every lever on the desk actually does, in one place.",
      "lines": 327,
      "exports": [
        {
          "name": "LeverCopy",
          "kind": "interface",
          "path": "packages/ui/src/levers.ts",
          "line": 33
        },
        {
          "name": "LEVER_COPY",
          "kind": "constant",
          "path": "packages/ui/src/levers.ts",
          "line": 77
        },
        {
          "name": "CapacityCopy",
          "kind": "interface",
          "path": "packages/ui/src/levers.ts",
          "line": 190
        },
        {
          "name": "CAPACITY_COPY",
          "kind": "constant",
          "path": "packages/ui/src/levers.ts",
          "line": 201
        },
        {
          "name": "LeverGroupId",
          "kind": "type",
          "path": "packages/ui/src/levers.ts",
          "line": 245
        },
        {
          "name": "DrawerCopy",
          "kind": "interface",
          "path": "packages/ui/src/levers.ts",
          "line": 250
        },
        {
          "name": "LeverGroup",
          "kind": "interface",
          "path": "packages/ui/src/levers.ts",
          "line": 298
        },
        {
          "name": "LEVER_PATHS",
          "kind": "constant",
          "path": "packages/ui/src/levers.ts",
          "line": 304
        },
        {
          "name": "LEVER_GROUPS",
          "kind": "constant",
          "path": "packages/ui/src/levers.ts",
          "line": 315
        },
        {
          "name": "leverGroup",
          "kind": "function",
          "path": "packages/ui/src/levers.ts",
          "line": 324
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/ui/src/cabinetNavigation.ts",
        "packages/ui/src/components/labels.ts"
      ],
      "importedBy": [
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx",
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/panels/cabinet/dials.ts"
      ],
      "path": "packages/ui/src/levers.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/main.tsx",
      "label": "main",
      "packageId": "ui",
      "category": "UI core",
      "summary": "",
      "lines": 14,
      "exports": [],
      "imports": [
        "packages/ui/src/App.tsx",
        "packages/ui/src/dev/ComponentGallery.tsx"
      ],
      "importedBy": [],
      "path": "packages/ui/src/main.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/manual.ts",
      "label": "manual",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The ministry handbook: everything the game knows how to explain about itself, as data rather than as markup. Three complaints made this: nobody could find out what a lever did without pulling it (#33), the methodology behind the published figures existed only in the engine's c…",
      "lines": 389,
      "exports": [
        {
          "name": "ManualEntry",
          "kind": "interface",
          "path": "packages/ui/src/manual.ts",
          "line": 50
        },
        {
          "name": "ManualSection",
          "kind": "interface",
          "path": "packages/ui/src/manual.ts",
          "line": 57
        },
        {
          "name": "MANUAL_CHAPTER_IDS",
          "kind": "constant",
          "path": "packages/ui/src/manual.ts",
          "line": 65
        },
        {
          "name": "ManualChapterId",
          "kind": "type",
          "path": "packages/ui/src/manual.ts",
          "line": 76
        },
        {
          "name": "ManualChapter",
          "kind": "interface",
          "path": "packages/ui/src/manual.ts",
          "line": 78
        },
        {
          "name": "MANUAL_CHAPTERS",
          "kind": "constant",
          "path": "packages/ui/src/manual.ts",
          "line": 317
        },
        {
          "name": "manualChapter",
          "kind": "function",
          "path": "packages/ui/src/manual.ts",
          "line": 321
        },
        {
          "name": "sectionAnchor",
          "kind": "function",
          "path": "packages/ui/src/manual.ts",
          "line": 335
        },
        {
          "name": "ManualHit",
          "kind": "interface",
          "path": "packages/ui/src/manual.ts",
          "line": 343
        },
        {
          "name": "searchManual",
          "kind": "function",
          "path": "packages/ui/src/manual.ts",
          "line": 363
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/ui/src/manual/sections.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx",
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/ManualOverlay.tsx"
      ],
      "path": "packages/ui/src/manual.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/manual/sections.ts",
      "label": "sections",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Handbook sections built from the same catalogues as the player controls.",
      "lines": 348,
      "exports": [
        {
          "name": "LAST_YEAR",
          "kind": "constant",
          "path": "packages/ui/src/manual/sections.ts",
          "line": 79
        },
        {
          "name": "ELECTION_YEARS",
          "kind": "constant",
          "path": "packages/ui/src/manual/sections.ts",
          "line": 80
        },
        {
          "name": "cabinetSections",
          "kind": "constant",
          "path": "packages/ui/src/manual/sections.ts",
          "line": 85
        },
        {
          "name": "wallSections",
          "kind": "constant",
          "path": "packages/ui/src/manual/sections.ts",
          "line": 152
        },
        {
          "name": "roomSections",
          "kind": "constant",
          "path": "packages/ui/src/manual/sections.ts",
          "line": 181
        },
        {
          "name": "wireSections",
          "kind": "constant",
          "path": "packages/ui/src/manual/sections.ts",
          "line": 237
        },
        {
          "name": "runSections",
          "kind": "constant",
          "path": "packages/ui/src/manual/sections.ts",
          "line": 294
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/gameRules.ts",
        "packages/ui/src/levers.ts",
        "packages/ui/src/manual.ts",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/statutes.ts",
        "packages/ui/src/turbulence.ts",
        "packages/ui/src/wallPlan.ts"
      ],
      "importedBy": [
        "packages/ui/src/manual.ts"
      ],
      "path": "packages/ui/src/manual/sections.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/maturity.ts",
      "label": "maturity",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Instrument maturity is derived HERE, once, from PublishedState — never in individual components. If a threshold or a new tier arrives, this is the one place that changes.",
      "lines": 112,
      "exports": [
        {
          "name": "Maturity",
          "kind": "type",
          "path": "packages/ui/src/maturity.ts",
          "line": 11
        },
        {
          "name": "InstrumentAvailability",
          "kind": "type",
          "path": "packages/ui/src/maturity.ts",
          "line": 12
        },
        {
          "name": "InstrumentAccess",
          "kind": "interface",
          "path": "packages/ui/src/maturity.ts",
          "line": 14
        },
        {
          "name": "InstrumentUnlock",
          "kind": "interface",
          "path": "packages/ui/src/maturity.ts",
          "line": 22
        },
        {
          "name": "InstrumentStatusCounts",
          "kind": "interface",
          "path": "packages/ui/src/maturity.ts",
          "line": 27
        },
        {
          "name": "TERMINAL_AT",
          "kind": "constant",
          "path": "packages/ui/src/maturity.ts",
          "line": 34
        },
        {
          "name": "accessForInstrument",
          "kind": "function",
          "path": "packages/ui/src/maturity.ts",
          "line": 45
        },
        {
          "name": "deriveInstrumentAccess",
          "kind": "function",
          "path": "packages/ui/src/maturity.ts",
          "line": 68
        },
        {
          "name": "countInstrumentStatuses",
          "kind": "function",
          "path": "packages/ui/src/maturity.ts",
          "line": 84
        },
        {
          "name": "instrumentStatusSummary",
          "kind": "function",
          "path": "packages/ui/src/maturity.ts",
          "line": 91
        },
        {
          "name": "nextInstrumentUnlock",
          "kind": "function",
          "path": "packages/ui/src/maturity.ts",
          "line": 100
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
        "packages/ui/src/components/Gauge/Gauge.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx"
      ],
      "path": "packages/ui/src/maturity.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/monetaryStance.ts",
      "label": "monetaryStance",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The central-bank desk's reading of its own stance — below, near or above the neutral rate, and a range for where neutral is (ADR-0043).",
      "lines": 340,
      "exports": [
        {
          "name": "StanceReading",
          "kind": "type",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 58
        },
        {
          "name": "StanceConfidence",
          "kind": "type",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 59
        },
        {
          "name": "NEAR_NEUTRAL_TOLERANCE",
          "kind": "constant",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 69
        },
        {
          "name": "EXPECTATIONS_MEMORY_QTRS",
          "kind": "constant",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 82
        },
        {
          "name": "ExpectationsEstimate",
          "kind": "interface",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 84
        },
        {
          "name": "FundingEstimate",
          "kind": "interface",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 106
        },
        {
          "name": "MonetaryStance",
          "kind": "interface",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 124
        },
        {
          "name": "expectationsFromPrints",
          "kind": "function",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 179
        },
        {
          "name": "fundingFromBooks",
          "kind": "function",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 241
        },
        {
          "name": "monetaryStance",
          "kind": "function",
          "path": "packages/ui/src/monetaryStance.ts",
          "line": 276
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/spendingRules.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/cabinet/StanceBriefing.tsx"
      ],
      "path": "packages/ui/src/monetaryStance.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/newspaper.ts",
      "label": "newspaper",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The paper: how a spike of dispatches becomes something a reader opens.",
      "lines": 226,
      "exports": [
        {
          "name": "DESK_ORDER",
          "kind": "constant",
          "path": "packages/ui/src/newspaper.ts",
          "line": 40
        },
        {
          "name": "Edition",
          "kind": "interface",
          "path": "packages/ui/src/newspaper.ts",
          "line": 46
        },
        {
          "name": "pageOrder",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 69
        },
        {
          "name": "tickerHeadlines",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 85
        },
        {
          "name": "editionTicks",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 96
        },
        {
          "name": "editionAt",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 104
        },
        {
          "name": "pageBands",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 132
        },
        {
          "name": "latestEdition",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 149
        },
        {
          "name": "adjacentEdition",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 157
        },
        {
          "name": "ArchiveFilter",
          "kind": "interface",
          "path": "packages/ui/src/newspaper.ts",
          "line": 170
        },
        {
          "name": "archive",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 180
        },
        {
          "name": "deskCounts",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 200
        },
        {
          "name": "filedUnderCensorship",
          "kind": "function",
          "path": "packages/ui/src/newspaper.ts",
          "line": 215
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/NewsWire.tsx",
        "packages/ui/src/panels/WireOverlay.tsx"
      ],
      "path": "packages/ui/src/newspaper.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/AccountsOverlay.tsx",
      "label": "AccountsOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The expenditure accounts, opened out — what the economy's output was FOR.",
      "lines": 297,
      "exports": [
        {
          "name": "AccountsOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/AccountsOverlay.tsx",
          "line": 72
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/accounts.ts",
        "packages/ui/src/budgetChart.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/shares.ts",
        "packages/ui/src/stateFootprint.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/AccountsOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/AtlasOverlay.tsx",
      "label": "AtlasOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The engine atlas — the deepest floor of the same building the handbook is on.",
      "lines": 132,
      "exports": [
        {
          "name": "AtlasOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/AtlasOverlay.tsx",
          "line": 33
        }
      ],
      "imports": [
        "packages/ui/src/atlas.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/panels/AtlasViews.tsx"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/AtlasOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/AtlasViews.tsx",
      "label": "AtlasViews",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The atlas's three views, and the two links that stitch them together.",
      "lines": 501,
      "exports": [
        {
          "name": "PipelineView",
          "kind": "function",
          "path": "packages/ui/src/panels/AtlasViews.tsx",
          "line": 64
        },
        {
          "name": "SystemView",
          "kind": "function",
          "path": "packages/ui/src/panels/AtlasViews.tsx",
          "line": 182
        },
        {
          "name": "ModulesView",
          "kind": "function",
          "path": "packages/ui/src/panels/AtlasViews.tsx",
          "line": 314
        }
      ],
      "imports": [
        "packages/ui/src/atlas.ts",
        "packages/ui/src/components/ui/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/AtlasOverlay.tsx"
      ],
      "path": "packages/ui/src/panels/AtlasViews.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/BlocRow.tsx",
      "label": "BlocRow",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The whip count. Bloc power is read off the economy each quarter, so this is a live picture of who is actually in the room — and the bar shows EFFECTIVE power, i.e. after an organised society's check, because that is the number that actually prices your levers. Alerts here use…",
      "lines": 44,
      "exports": [
        {
          "name": "BlocRow",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/BlocRow.tsx",
          "line": 13
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/ControlRail.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/BlocRow.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "label": "CapacityRow",
      "packageId": "ui",
      "category": "Panels",
      "summary": "One capacity programme: eight quarters of funding for a ministry. The statistical office gets the extra line, because it is the one capacity whose return is an instrument appearing on the wall rather than a number moving.",
      "lines": 97,
      "exports": [
        {
          "name": "CapacityRow",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
          "line": 16
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/capacityFunding.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/levers.ts",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/ControlRail.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "label": "DialRow",
      "packageId": "ui",
      "category": "Panels",
      "summary": "An ordinary dial order: move the slider, see the delta, see who it reaches. The row stages an action rather than applying one — nothing here reaches the engine until the cabinet enacts.",
      "lines": 66,
      "exports": [
        {
          "name": "DialRow",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/DialRow.tsx",
          "line": 15
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/incidence.ts",
        "packages/ui/src/levers.ts",
        "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
        "packages/ui/src/panels/cabinet/dials.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/cabinet/LeverDrawer.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/dials.ts",
      "label": "dials",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The slider's arithmetic — range, step, and how a reading is printed. This is the half of a dial that belongs to the control rather than to the policy, so it stays here; what the lever IS lives in `../../levers` beside the words the handbook prints about it.",
      "lines": 119,
      "exports": [
        {
          "name": "DialDef",
          "kind": "interface",
          "path": "packages/ui/src/panels/cabinet/dials.ts",
          "line": 23
        },
        {
          "name": "DialGroup",
          "kind": "interface",
          "path": "packages/ui/src/panels/cabinet/dials.ts",
          "line": 35
        },
        {
          "name": "DIALS",
          "kind": "constant",
          "path": "packages/ui/src/panels/cabinet/dials.ts",
          "line": 112
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/cabinetNavigation.ts",
        "packages/ui/src/levers.ts",
        "packages/ui/src/panels/cabinet/format.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/dials.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/format.ts",
      "label": "format",
      "packageId": "ui",
      "category": "Panels",
      "summary": "How a cabinet row prints a reading. These are the rail's own units — a rate as a percentage, an appropriation as cash — and they are shared by the dial mechanics beside them and by the rows that draw them.",
      "lines": 13,
      "exports": [
        {
          "name": "pct",
          "kind": "constant",
          "path": "packages/ui/src/panels/cabinet/format.ts",
          "line": 7
        },
        {
          "name": "pct1",
          "kind": "constant",
          "path": "packages/ui/src/panels/cabinet/format.ts",
          "line": 8
        },
        {
          "name": "pctSigned",
          "kind": "constant",
          "path": "packages/ui/src/panels/cabinet/format.ts",
          "line": 11
        },
        {
          "name": "money",
          "kind": "constant",
          "path": "packages/ui/src/panels/cabinet/format.ts",
          "line": 12
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
        "packages/ui/src/panels/cabinet/dials.ts"
      ],
      "path": "packages/ui/src/panels/cabinet/format.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
      "label": "IncidenceNote",
      "packageId": "ui",
      "category": "Panels",
      "summary": "Who a drafted programme change reaches, read off the ministry's own rules. Unfogged on purpose (see `../../incidence`): the schedule of claims is a thing the government wrote, so it owes no survey to know it. The money only — a preview of how households would FEEL about it wou…",
      "lines": 47,
      "exports": [
        {
          "name": "IncidenceNote",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
          "line": 13
        }
      ],
      "imports": [
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/incidence.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "label": "LeverDrawer",
      "packageId": "ui",
      "category": "Panels",
      "summary": "A drawer of levers: its question and brief, whatever the desk has to say before the sliders, then one row per dial. The spending drawer's rows carry a rule switch; the central bank's opens with the desk's own reading of its stance, above the rate it advises on (ADR-0043). Noth…",
      "lines": 35,
      "exports": [
        {
          "name": "LeverDrawer",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
          "line": 15
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
        "packages/ui/src/panels/cabinet/dials.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/ControlRail.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/ReformRow.tsx",
      "label": "ReformRow",
      "packageId": "ui",
      "category": "Panels",
      "summary": "Institutional reforms are generational, ratcheting, and contested. The price on each button is what the engine will actually charge — veto premium and reform-window discount already in it — so the room's objection is legible before you pay.",
      "lines": 59,
      "exports": [
        {
          "name": "ReformRow",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/ReformRow.tsx",
          "line": 12
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/ControlRail.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/ReformRow.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "label": "SpendingRuleRow",
      "packageId": "ui",
      "category": "Panels",
      "summary": "An appropriation, which is a rule rather than a number: fixed cash, indexed to the official inflation print, or a share of the officially published nominal GDP. The row shows the rule the cabinet has voted alongside what it resolves to this quarter, because those are different…",
      "lines": 137,
      "exports": [
        {
          "name": "SpendingRuleRow",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
          "line": 39
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/incidence.ts",
        "packages/ui/src/levers.ts",
        "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
        "packages/ui/src/panels/cabinet/dials.ts",
        "packages/ui/src/panels/cabinet/format.ts",
        "packages/ui/src/spendingRules.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/cabinet/LeverDrawer.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "label": "StanceBriefing",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The central-bank desk's briefing on where the posted rate sits against neutral — painted from `../../monetaryStance`, which decides everything. Advice, not an order: it names a side and a range and leaves the dial alone. The words are deliberately the desk's (\"puts neutral nea…",
      "lines": 113,
      "exports": [
        {
          "name": "StanceBriefing",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
          "line": 83
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/monetaryStance.ts",
        "packages/ui/src/panels/cabinet/format.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/cabinet/LeverDrawer.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "label": "StatuteRow",
      "packageId": "ui",
      "category": "Panels",
      "summary": "One statute on the books (ADR-0027).",
      "lines": 119,
      "exports": [
        {
          "name": "StatuteRow",
          "kind": "function",
          "path": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
          "line": 23
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/statutes.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/ControlRail.tsx"
      ],
      "path": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/CensusOverlay.tsx",
      "label": "CensusOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The national census — drill-down paperwork, not a home view. Two registers of knowledge sit side by side, and the difference is the whole fog mechanic: • the head count and the age pyramid are EXACT — census-grade, always yours, scrubbable across the whole century; • birth, de…",
      "lines": 502,
      "exports": [
        {
          "name": "CensusOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/CensusOverlay.tsx",
          "line": 370
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/census.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/plot.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/CensusOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/ControlRail.tsx",
      "label": "ControlRail",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The cabinet workspace: one decision domain at a time, with the draft and enact flow pinned below it. It is a right rail on full desktops and the same focused drawer at smaller laptop and tablet widths.",
      "lines": 358,
      "exports": [
        {
          "name": "ControlRail",
          "kind": "function",
          "path": "packages/ui/src/panels/ControlRail.tsx",
          "line": 34
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/cabinetNavigation.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/gameRules.ts",
        "packages/ui/src/panels/cabinet/BlocRow.tsx",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx",
        "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
        "packages/ui/src/panels/cabinet/ReformRow.tsx",
        "packages/ui/src/panels/cabinet/StatuteRow.tsx",
        "packages/ui/src/panels/cabinet/dials.ts",
        "packages/ui/src/statutes.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/ControlRail.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/CountrySelect.tsx",
      "label": "CountrySelect",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The posting room: choose which country's 1946 settlement to inherit before the worker creates any true state. This is game furniture, not a settings form — six dossiers, one sealed appointment.",
      "lines": 584,
      "exports": [
        {
          "name": "CountrySelect",
          "kind": "function",
          "path": "packages/ui/src/panels/CountrySelect.tsx",
          "line": 261
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/gameRules.ts",
        "packages/ui/src/panels/PostingTerms.tsx"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/CountrySelect.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/DevConsole.tsx",
      "label": "DevConsole",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The maintenance hatch. Deliberately NOT diegetic: this is the one surface in the app that is not part of the fiction, and it is styled to be unmistakable about that — no brass, no manila, no instrument register. If a dev tool ever reads as game furniture, someone will eventual…",
      "lines": 278,
      "exports": [
        {
          "name": "DevConsole",
          "kind": "function",
          "path": "packages/ui/src/panels/DevConsole.tsx",
          "line": 85
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/devScenario.ts",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/worker/protocol.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/DevConsole.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/DraftingRoom.tsx",
      "label": "DraftingRoom",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The drafting room: where a posting gets written instead of chosen.",
      "lines": 276,
      "exports": [
        {
          "name": "DraftingRoom",
          "kind": "function",
          "path": "packages/ui/src/panels/DraftingRoom.tsx",
          "line": 45
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/panels/StudyReport.tsx",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/DraftingRoom.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/ElectionOverlay.tsx",
      "label": "ElectionOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The election, as a scene.",
      "lines": 277,
      "exports": [
        {
          "name": "ElectionOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/ElectionOverlay.tsx",
          "line": 109
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/ElectionOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/ElectionResultOverlay.tsx",
      "label": "ElectionResultOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The night itself. A campaign that got its own scene deserves a result that gets one too — the wire line (\"The government is returned at the polls\") tells you the outcome but never the arithmetic, and the arithmetic is what teaches you whether the platform you mortgaged somethi…",
      "lines": 122,
      "exports": [
        {
          "name": "ElectionResultOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/ElectionResultOverlay.tsx",
          "line": 17
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/ElectionResultOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/FinanceOverlay.tsx",
      "label": "FinanceOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The financial system: fogged market positions and private-bank buffers, exact policy minutes, and the central bank's own asset book. Crisis marks come from the wire even when the surveys behind a plot are unfunded.",
      "lines": 384,
      "exports": [
        {
          "name": "FinanceOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/FinanceOverlay.tsx",
          "line": 134
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/finance.ts",
        "packages/ui/src/financeCopy.ts",
        "packages/ui/src/panels/PublicAssetBook.tsx",
        "packages/ui/src/panels/YieldCurveBook.tsx",
        "packages/ui/src/perPerson.ts",
        "packages/ui/src/shell/usePopulationBasis.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/FinanceOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/HeaderBar.tsx",
      "label": "HeaderBar",
      "packageId": "ui",
      "category": "Panels",
      "summary": "Thin ministry letterhead: who you are, when it is, what you can spend — and the treasury's exact books inline (the only numbers you get raw).",
      "lines": 172,
      "exports": [
        {
          "name": "HeaderBar",
          "kind": "function",
          "path": "packages/ui/src/panels/HeaderBar.tsx",
          "line": 22
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/gameRules.ts",
        "packages/ui/src/turbulence.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/HeaderBar.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/HouseholdOverlay.tsx",
      "label": "HouseholdOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The Household Office — the distribution behind the poverty headline.",
      "lines": 232,
      "exports": [
        {
          "name": "HouseholdOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/HouseholdOverlay.tsx",
          "line": 42
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/households.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/HouseholdOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/IndustryOverlay.tsx",
      "label": "IndustryOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The industrial census, opened out — what the economy is MADE of.",
      "lines": 273,
      "exports": [
        {
          "name": "IndustryOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/IndustryOverlay.tsx",
          "line": 72
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/industry.ts",
        "packages/ui/src/shell/usePopulationBasis.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/IndustryOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/Instruments.tsx",
      "label": "Instruments",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The instrument wall — the home view, in three bands.",
      "lines": 126,
      "exports": [
        {
          "name": "Instruments",
          "kind": "function",
          "path": "packages/ui/src/panels/Instruments.tsx",
          "line": 30
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
        "packages/ui/src/components/Gauge/Gauge.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/maturity.ts",
        "packages/ui/src/panels/LedgerPanel.tsx",
        "packages/ui/src/perPerson.ts",
        "packages/ui/src/shell/usePopulationBasis.ts",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/wallPlan.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/Instruments.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/LabourOverlay.tsx",
      "label": "LabourOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The Labour Office — the occupational split behind the underuse headline.",
      "lines": 167,
      "exports": [
        {
          "name": "LabourOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/LabourOverlay.tsx",
          "line": 28
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/labour.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/LabourOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/LedgerOverlay.tsx",
      "label": "LedgerOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The treasury ledger, opened out. Everything here is EXACT — these are the government's books on itself, the one corner of the world that arrives on time, unrevised and true — so it is drawn flat in ink, with no error band and no revision stamp anywhere.",
      "lines": 225,
      "exports": [
        {
          "name": "LedgerOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/LedgerOverlay.tsx",
          "line": 54
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/budgetChart.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/panels/PublicAssetBook.tsx",
        "packages/ui/src/perPerson.ts",
        "packages/ui/src/shares.ts",
        "packages/ui/src/shell/usePopulationBasis.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/LedgerOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/LedgerPanel.tsx",
      "label": "LedgerPanel",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The treasury ledger, docked in the instrument wall. Exact — these are the government's own books, the one part of the world it can see clearly. Two lines and three totals is all the bay affords; the composition of each side lives one click away in `LedgerOverlay`.",
      "lines": 63,
      "exports": [
        {
          "name": "LedgerPanel",
          "kind": "function",
          "path": "packages/ui/src/panels/LedgerPanel.tsx",
          "line": 12
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/WallTile/WallTile.tsx",
        "packages/ui/src/components/ui/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/Instruments.tsx"
      ],
      "path": "packages/ui/src/panels/LedgerPanel.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/ManualOverlay.tsx",
      "label": "ManualOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The ministry handbook — the in-game manual (#80), the place the methodology is written down (#32), and where the opening walkthrough hands the player when it runs out of cards (#33).",
      "lines": 234,
      "exports": [
        {
          "name": "ManualOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/ManualOverlay.tsx",
          "line": 87
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/manual.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/ManualOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/NewsWire.tsx",
      "label": "NewsWire",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The ticker along the foot of the wall — teletype register (connecting tissue, neither dossier nor terminal). Rumor is the poor state's only instrument.",
      "lines": 73,
      "exports": [
        {
          "name": "NewsWire",
          "kind": "function",
          "path": "packages/ui/src/panels/NewsWire.tsx",
          "line": 40
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/newspaper.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/NewsWire.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/PolicyOverlay.tsx",
      "label": "PolicyOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "THE POLICY RECORD — what you set, over the whole century.",
      "lines": 419,
      "exports": [
        {
          "name": "PolicyOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/PolicyOverlay.tsx",
          "line": 199
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/policyRecord.ts",
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/PolicyOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/PostingTerms.tsx",
      "label": "PostingTerms",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The terms of a posting other than the country: the year you take office (ADR-0021) and the world you take it in (ADR-0046). Both are sealed into the save, both are owned by the app rather than the posting room — the drafting room's own ACCEPT starts a game too — and both are c…",
      "lines": 115,
      "exports": [
        {
          "name": "AppointmentBand",
          "kind": "function",
          "path": "packages/ui/src/panels/PostingTerms.tsx",
          "line": 38
        },
        {
          "name": "TurbulenceBand",
          "kind": "function",
          "path": "packages/ui/src/panels/PostingTerms.tsx",
          "line": 89
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/turbulence.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/CountrySelect.tsx"
      ],
      "path": "packages/ui/src/panels/PostingTerms.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/PublicAssetBook.tsx",
      "label": "PublicAssetBook",
      "packageId": "ui",
      "category": "Panels",
      "summary": "",
      "lines": 64,
      "exports": [
        {
          "name": "PublicAssetBook",
          "kind": "function",
          "path": "packages/ui/src/panels/PublicAssetBook.tsx",
          "line": 9
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/perPerson.ts",
        "packages/ui/src/publicAssets.ts",
        "packages/ui/src/yieldCurve.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx"
      ],
      "path": "packages/ui/src/panels/PublicAssetBook.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/ReportCardOverlay.tsx",
      "label": "ReportCardOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The historians' verdict. A run ends (deposition or 2050) with a report card whose axes are graded separately and never summed: one number would secretly author a \"correct\" ideology.",
      "lines": 313,
      "exports": [
        {
          "name": "ReportCardOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/ReportCardOverlay.tsx",
          "line": 192
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/turbulence.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/ReportCardOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/SettingsOverlay.tsx",
      "label": "SettingsOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "Records office: saves in, saves out, the methodology, and the drastic drawer.",
      "lines": 114,
      "exports": [
        {
          "name": "SettingsOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/SettingsOverlay.tsx",
          "line": 10
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/SettingsOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/StudyOverlay.tsx",
      "label": "StudyOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The Study — where the minister pins published prints to the corkboard and draws curves through them. The Phillips scatter uses only what the statistical office has actually released: no survey, no dot. Drawn in the hand-annotated map register.",
      "lines": 105,
      "exports": [
        {
          "name": "StudyOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/StudyOverlay.tsx",
          "line": 16
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/StudyOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/StudyReport.tsx",
      "label": "StudyReport",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The feasibility study, as a page of the file.",
      "lines": 240,
      "exports": [
        {
          "name": "StudyState",
          "kind": "interface",
          "path": "packages/ui/src/panels/StudyReport.tsx",
          "line": 21
        },
        {
          "name": "StudyReport",
          "kind": "function",
          "path": "packages/ui/src/panels/StudyReport.tsx",
          "line": 88
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/devScenario.ts",
        "packages/ui/src/worker/trial.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/DraftingRoom.tsx"
      ],
      "path": "packages/ui/src/panels/StudyReport.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/Walkthrough.tsx",
      "label": "Walkthrough",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The opening walkthrough (#33), as a card in the corner rather than a modal.",
      "lines": 130,
      "exports": [
        {
          "name": "Walkthrough",
          "kind": "function",
          "path": "packages/ui/src/panels/Walkthrough.tsx",
          "line": 44
        }
      ],
      "imports": [
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/walkthrough.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/panels/Walkthrough.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/WealthOverlay.tsx",
      "label": "WealthOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "",
      "lines": 60,
      "exports": [
        {
          "name": "WealthOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/WealthOverlay.tsx",
          "line": 16
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/series.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/shell/usePopulationBasis.ts",
        "packages/ui/src/wealth.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/WealthOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/WireOverlay.tsx",
      "label": "WireOverlay",
      "packageId": "ui",
      "category": "Panels",
      "summary": "The paper.",
      "lines": 362,
      "exports": [
        {
          "name": "WireOverlay",
          "kind": "function",
          "path": "packages/ui/src/panels/WireOverlay.tsx",
          "line": 338
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/newspaper.ts"
      ],
      "importedBy": [
        "packages/ui/src/shell/paperwork.ts"
      ],
      "path": "packages/ui/src/panels/WireOverlay.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/panels/YieldCurveBook.tsx",
      "label": "YieldCurveBook",
      "packageId": "ui",
      "category": "Panels",
      "summary": "",
      "lines": 42,
      "exports": [
        {
          "name": "YieldCurveBook",
          "kind": "function",
          "path": "packages/ui/src/panels/YieldCurveBook.tsx",
          "line": 8
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/yieldCurve.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/FinanceOverlay.tsx"
      ],
      "path": "packages/ui/src/panels/YieldCurveBook.tsx",
      "line": 1
    },
    {
      "id": "packages/ui/src/perPerson.ts",
      "label": "perPerson",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Per-person views of quantities already on the desk. A print belongs to its measured quarter, not its release date or today's census. Convert every vintage before shaping, smoothing or calculating growth, so revisions and bands describe the same quantity as the headline. This m…",
      "lines": 132,
      "exports": [
        {
          "name": "PopulationBasis",
          "kind": "type",
          "path": "packages/ui/src/perPerson.ts",
          "line": 11
        },
        {
          "name": "InstrumentPresentation",
          "kind": "interface",
          "path": "packages/ui/src/perPerson.ts",
          "line": 12
        },
        {
          "name": "PER_PERSON_INSTRUMENTS",
          "kind": "constant",
          "path": "packages/ui/src/perPerson.ts",
          "line": 19
        },
        {
          "name": "censusByQuarter",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 34
        },
        {
          "name": "perPerson",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 39
        },
        {
          "name": "instrumentView",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 45
        },
        {
          "name": "populationRows",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 68
        },
        {
          "name": "treasuryBasis",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 90
        },
        {
          "name": "POPULATION_BASIS_KEY",
          "kind": "constant",
          "path": "packages/ui/src/perPerson.ts",
          "line": 115
        },
        {
          "name": "loadPopulationBasis",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 118
        },
        {
          "name": "savePopulationBasis",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 121
        },
        {
          "name": "subscribePopulationBasis",
          "kind": "function",
          "path": "packages/ui/src/perPerson.ts",
          "line": 128
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/components/labels.ts",
        "packages/ui/src/domains.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
        "packages/ui/src/components/Gauge/Gauge.tsx",
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
        "packages/ui/src/industry.ts",
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/PublicAssetBook.tsx",
        "packages/ui/src/shell/usePopulationBasis.ts",
        "packages/ui/src/wealth.ts"
      ],
      "path": "packages/ui/src/perPerson.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/plot.ts",
      "label": "plot",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Time-series geometry — scales, ticks and paths for every line, area and ribbon in the game.",
      "lines": 434,
      "exports": [
        {
          "name": "PlotPoint",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 37
        },
        {
          "name": "BandPoint",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 43
        },
        {
          "name": "PlotBox",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 47
        },
        {
          "name": "YAxisSpec",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 60
        },
        {
          "name": "Axis",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 72
        },
        {
          "name": "PlotRange",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 81
        },
        {
          "name": "TimePlot",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 90
        },
        {
          "name": "tickStep",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 126
        },
        {
          "name": "niceTicks",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 146
        },
        {
          "name": "yAxis",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 168
        },
        {
          "name": "timePlot",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 204
        },
        {
          "name": "axisDecimals",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 283
        },
        {
          "name": "nearestPoint",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 294
        },
        {
          "name": "rangeBetween",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 315
        },
        {
          "name": "PhasePoint",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 354
        },
        {
          "name": "PhasePlot",
          "kind": "interface",
          "path": "packages/ui/src/plot.ts",
          "line": 360
        },
        {
          "name": "phasePlot",
          "kind": "function",
          "path": "packages/ui/src/plot.ts",
          "line": 385
        }
      ],
      "imports": [
        "packages/ui/src/shares.ts"
      ],
      "importedBy": [
        "packages/ui/src/census.ts",
        "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
        "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
        "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
        "packages/ui/src/finance.ts",
        "packages/ui/src/households.ts",
        "packages/ui/src/labour.ts",
        "packages/ui/src/panels/CensusOverlay.tsx"
      ],
      "path": "packages/ui/src/plot.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/policyRecord.ts",
      "label": "policyRecord",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The minute book: what the cabinet SET, quarter by quarter.",
      "lines": 353,
      "exports": [
        {
          "name": "PolicyGroup",
          "kind": "type",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 42
        },
        {
          "name": "PolicyUnit",
          "kind": "type",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 61
        },
        {
          "name": "PolicyLine",
          "kind": "interface",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 63
        },
        {
          "name": "statuteLevelName",
          "kind": "function",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 123
        },
        {
          "name": "RULE_MODE_LABEL",
          "kind": "constant",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 180
        },
        {
          "name": "POLICY_LINES",
          "kind": "constant",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 190
        },
        {
          "name": "POLICY_LINES_BY_GROUP",
          "kind": "constant",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 239
        },
        {
          "name": "PolicyChange",
          "kind": "interface",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 251
        },
        {
          "name": "policyAt",
          "kind": "function",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 279
        },
        {
          "name": "policyChanges",
          "kind": "function",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 295
        },
        {
          "name": "formatPolicyValue",
          "kind": "function",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 339
        },
        {
          "name": "formatRuleValue",
          "kind": "function",
          "path": "packages/ui/src/policyRecord.ts",
          "line": 350
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/PolicyOverlay.tsx"
      ],
      "path": "packages/ui/src/policyRecord.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/publicAssets.ts",
      "label": "publicAssets",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Government-owned assets are exact books, not survey estimates. Keep each stock on its own face: the sovereign fund cannot be spent defending the currency.",
      "lines": 32,
      "exports": [
        {
          "name": "PublicAssetLine",
          "kind": "interface",
          "path": "packages/ui/src/publicAssets.ts",
          "line": 5
        },
        {
          "name": "publicAssetLines",
          "kind": "function",
          "path": "packages/ui/src/publicAssets.ts",
          "line": 13
        }
      ],
      "imports": [
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/PublicAssetBook.tsx"
      ],
      "path": "packages/ui/src/publicAssets.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/saveFile.ts",
      "label": "saveFile",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Whether a save this browser is still holding can be opened, and what to say when it can't.",
      "lines": 135,
      "exports": [
        {
          "name": "looksLikeSave",
          "kind": "function",
          "path": "packages/ui/src/saveFile.ts",
          "line": 39
        },
        {
          "name": "replayWindow",
          "kind": "function",
          "path": "packages/ui/src/saveFile.ts",
          "line": 91
        },
        {
          "name": "saveSchema",
          "kind": "function",
          "path": "packages/ui/src/saveFile.ts",
          "line": 109
        },
        {
          "name": "unreadableSaveMessage",
          "kind": "function",
          "path": "packages/ui/src/saveFile.ts",
          "line": 132
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/worker/sim.worker.ts"
      ],
      "path": "packages/ui/src/saveFile.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shares.ts",
      "label": "shares",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Shares of a whole — the geometry behind every composition view.",
      "lines": 199,
      "exports": [
        {
          "name": "Share",
          "kind": "interface",
          "path": "packages/ui/src/shares.ts",
          "line": 16
        },
        {
          "name": "Slice",
          "kind": "interface",
          "path": "packages/ui/src/shares.ts",
          "line": 25
        },
        {
          "name": "DonutGeom",
          "kind": "interface",
          "path": "packages/ui/src/shares.ts",
          "line": 32
        },
        {
          "name": "SHARE_INKS",
          "kind": "constant",
          "path": "packages/ui/src/shares.ts",
          "line": 47
        },
        {
          "name": "donutSlices",
          "kind": "function",
          "path": "packages/ui/src/shares.ts",
          "line": 81
        },
        {
          "name": "StackRow",
          "kind": "interface",
          "path": "packages/ui/src/shares.ts",
          "line": 109
        },
        {
          "name": "StackBox",
          "kind": "interface",
          "path": "packages/ui/src/shares.ts",
          "line": 114
        },
        {
          "name": "StackBand",
          "kind": "interface",
          "path": "packages/ui/src/shares.ts",
          "line": 123
        },
        {
          "name": "StackPlot",
          "kind": "interface",
          "path": "packages/ui/src/shares.ts",
          "line": 130
        },
        {
          "name": "stackPlot",
          "kind": "function",
          "path": "packages/ui/src/shares.ts",
          "line": 149
        },
        {
          "name": "thin",
          "kind": "function",
          "path": "packages/ui/src/shares.ts",
          "line": 191
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/accounts.ts",
        "packages/ui/src/budgetChart.ts",
        "packages/ui/src/census.ts",
        "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
        "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
        "packages/ui/src/dev/ComponentGallery.tsx",
        "packages/ui/src/households.ts",
        "packages/ui/src/industry.ts",
        "packages/ui/src/labour.ts",
        "packages/ui/src/panels/AccountsOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/PolicyOverlay.tsx",
        "packages/ui/src/plot.ts"
      ],
      "path": "packages/ui/src/shares.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shell/paperwork.ts",
      "label": "paperwork",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Offices with the shared (published state, close) contract.",
      "lines": 21,
      "exports": [
        {
          "name": "PAPERWORK",
          "kind": "constant",
          "path": "packages/ui/src/shell/paperwork.ts",
          "line": 16
        }
      ],
      "imports": [
        "packages/ui/src/panels/AccountsOverlay.tsx",
        "packages/ui/src/panels/CensusOverlay.tsx",
        "packages/ui/src/panels/ElectionOverlay.tsx",
        "packages/ui/src/panels/ElectionResultOverlay.tsx",
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/HouseholdOverlay.tsx",
        "packages/ui/src/panels/IndustryOverlay.tsx",
        "packages/ui/src/panels/LabourOverlay.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/PolicyOverlay.tsx",
        "packages/ui/src/panels/StudyOverlay.tsx",
        "packages/ui/src/panels/WealthOverlay.tsx",
        "packages/ui/src/panels/WireOverlay.tsx"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/shell/paperwork.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shell/useBootSequence.ts",
      "label": "useBootSequence",
      "packageId": "ui",
      "category": "UI core",
      "summary": "How a session starts. Exactly one of four things happens on mount: a visual test asks for a named seed, a shared country arrives in the fragment, an autosave is found, or the posting room opens. `startup` is which of those is still outstanding — the war room shows the splash s…",
      "lines": 49,
      "exports": [
        {
          "name": "useBootSequence",
          "kind": "function",
          "path": "packages/ui/src/shell/useBootSequence.ts",
          "line": 14
        }
      ],
      "imports": [
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/shell/useBootSequence.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shell/useCabinetChrome.ts",
      "label": "useCabinetChrome",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The cabinet's chrome — whether the drawer is open, whether the desktop rail is collapsed, which drawer is showing, and where keyboard focus goes when any of that changes. None of it belongs to a run: the collapse is a preference of this BROWSER, kept beside the wall pins in lo…",
      "lines": 84,
      "exports": [
        {
          "name": "useCabinetChrome",
          "kind": "function",
          "path": "packages/ui/src/shell/useCabinetChrome.ts",
          "line": 18
        }
      ],
      "imports": [
        "packages/ui/src/cabinetNavigation.ts",
        "packages/ui/src/components/ui/index.ts",
        "packages/ui/src/layoutPreferences.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/shell/useCabinetChrome.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shell/useGlobalShortcuts.ts",
      "label": "useGlobalShortcuts",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The keys that work anywhere in the war room. A century is four hundred quarters; making the player travel to a button four hundred times is a tax on the only verb the game has. Space advances, Escape closes whatever paperwork is on the desk, and backtick opens the maintenance…",
      "lines": 60,
      "exports": [
        {
          "name": "useGlobalShortcuts",
          "kind": "function",
          "path": "packages/ui/src/shell/useGlobalShortcuts.ts",
          "line": 14
        }
      ],
      "imports": [
        "packages/ui/src/store/gameStore.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/shell/useGlobalShortcuts.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shell/usePopulationBasis.ts",
      "label": "usePopulationBasis",
      "packageId": "ui",
      "category": "UI core",
      "summary": "One saved population basis for every office and the mounted wall.",
      "lines": 21,
      "exports": [
        {
          "name": "usePopulationBasis",
          "kind": "function",
          "path": "packages/ui/src/shell/usePopulationBasis.ts",
          "line": 17
        }
      ],
      "imports": [
        "packages/ui/src/perPerson.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/FinanceOverlay.tsx",
        "packages/ui/src/panels/IndustryOverlay.tsx",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/panels/LedgerOverlay.tsx",
        "packages/ui/src/panels/WealthOverlay.tsx"
      ],
      "path": "packages/ui/src/shell/usePopulationBasis.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shell/usePostingTerms.ts",
      "label": "usePostingTerms",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The terms of the next posting other than the country: the quarter the player takes office (ADR-0021) and how often the world breaks (ADR-0046). They live in the app rather than in the posting room because the drafting room's own ACCEPT starts a game too, and a year or a world…",
      "lines": 18,
      "exports": [
        {
          "name": "usePostingTerms",
          "kind": "function",
          "path": "packages/ui/src/shell/usePostingTerms.ts",
          "line": 13
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/shell/usePostingTerms.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/shell/useSceneOverlays.ts",
      "label": "useSceneOverlays",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The three overlays that come to the player rather than waiting to be found: the verdict when a run ends, the campaign when an election becomes available, and the count when the votes are in.",
      "lines": 60,
      "exports": [
        {
          "name": "useSceneOverlays",
          "kind": "function",
          "path": "packages/ui/src/shell/useSceneOverlays.ts",
          "line": 18
        }
      ],
      "imports": [
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx"
      ],
      "path": "packages/ui/src/shell/useSceneOverlays.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/spendingRules.ts",
      "label": "spendingRules",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Pure UI arithmetic for the cabinet's recurring expenditure controls.",
      "lines": 77,
      "exports": [
        {
          "name": "OfficialNominalGdp",
          "kind": "interface",
          "path": "packages/ui/src/spendingRules.ts",
          "line": 13
        },
        {
          "name": "officialNominalGdpByQuarter",
          "kind": "function",
          "path": "packages/ui/src/spendingRules.ts",
          "line": 26
        },
        {
          "name": "latestOfficialNominalGdp",
          "kind": "function",
          "path": "packages/ui/src/spendingRules.ts",
          "line": 40
        },
        {
          "name": "equivalentRuleValue",
          "kind": "function",
          "path": "packages/ui/src/spendingRules.ts",
          "line": 49
        },
        {
          "name": "currentRuleValue",
          "kind": "function",
          "path": "packages/ui/src/spendingRules.ts",
          "line": 60
        },
        {
          "name": "proposedSpending",
          "kind": "function",
          "path": "packages/ui/src/spendingRules.ts",
          "line": 68
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/monetaryStance.ts",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/stateFootprint.ts"
      ],
      "path": "packages/ui/src/spendingRules.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/stateFootprint.ts",
      "label": "stateFootprint",
      "packageId": "ui",
      "category": "UI core",
      "summary": "How big the state is — the treasury's exact books read against the office's estimate of the economy they sit inside.",
      "lines": 116,
      "exports": [
        {
          "name": "FootprintPoint",
          "kind": "interface",
          "path": "packages/ui/src/stateFootprint.ts",
          "line": 46
        },
        {
          "name": "StateFootprint",
          "kind": "interface",
          "path": "packages/ui/src/stateFootprint.ts",
          "line": 61
        },
        {
          "name": "stateFootprint",
          "kind": "function",
          "path": "packages/ui/src/stateFootprint.ts",
          "line": 77
        },
        {
          "name": "footprintSeries",
          "kind": "function",
          "path": "packages/ui/src/stateFootprint.ts",
          "line": 102
        },
        {
          "name": "programmeRows",
          "kind": "function",
          "path": "packages/ui/src/stateFootprint.ts",
          "line": 111
        }
      ],
      "imports": [
        "packages/observation/src/index.ts",
        "packages/ui/src/budgetChart.ts",
        "packages/ui/src/spendingRules.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/AccountsOverlay.tsx"
      ],
      "path": "packages/ui/src/stateFootprint.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/statutes.ts",
      "label": "statutes",
      "packageId": "ui",
      "category": "UI core",
      "summary": "What every statute on the books actually does, in one place — the statute book's answer to `levers.ts`, and written for the same reason.",
      "lines": 96,
      "exports": [
        {
          "name": "StatuteCopy",
          "kind": "type",
          "path": "packages/ui/src/statutes.ts",
          "line": 29
        },
        {
          "name": "STATUTE_COPY",
          "kind": "constant",
          "path": "packages/ui/src/statutes.ts",
          "line": 41
        },
        {
          "name": "STATUTE_DRAWER",
          "kind": "constant",
          "path": "packages/ui/src/statutes.ts",
          "line": 79
        },
        {
          "name": "complianceNote",
          "kind": "function",
          "path": "packages/ui/src/statutes.ts",
          "line": 90
        }
      ],
      "imports": [
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/cabinet/StatuteRow.tsx"
      ],
      "path": "packages/ui/src/statutes.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/store/db.ts",
      "label": "db",
      "packageId": "ui",
      "category": "Persistence & store",
      "summary": "Minimal IndexedDB key-value wrapper for autosaves (§8).",
      "lines": 39,
      "exports": [
        {
          "name": "dbPut",
          "kind": "function",
          "path": "packages/ui/src/store/db.ts",
          "line": 21
        },
        {
          "name": "dbGet",
          "kind": "function",
          "path": "packages/ui/src/store/db.ts",
          "line": 31
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/store/gameStore.ts"
      ],
      "path": "packages/ui/src/store/db.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/store/gameStore.ts",
      "label": "gameStore",
      "packageId": "ui",
      "category": "Persistence & store",
      "summary": "",
      "lines": 393,
      "exports": [
        {
          "name": "useGame",
          "kind": "constant",
          "path": "packages/ui/src/store/gameStore.ts",
          "line": 139
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/countryDraft.ts",
        "packages/ui/src/devScenario.ts",
        "packages/ui/src/saveFile.ts",
        "packages/ui/src/store/db.ts",
        "packages/ui/src/wallPlan.ts",
        "packages/ui/src/worker/protocol.ts",
        "packages/ui/src/worker/trial.ts"
      ],
      "importedBy": [
        "packages/ui/src/App.tsx",
        "packages/ui/src/panels/ControlRail.tsx",
        "packages/ui/src/panels/DevConsole.tsx",
        "packages/ui/src/panels/DraftingRoom.tsx",
        "packages/ui/src/panels/ElectionOverlay.tsx",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/panels/SettingsOverlay.tsx",
        "packages/ui/src/panels/cabinet/CapacityRow.tsx",
        "packages/ui/src/panels/cabinet/DialRow.tsx",
        "packages/ui/src/panels/cabinet/ReformRow.tsx",
        "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
        "packages/ui/src/panels/cabinet/StatuteRow.tsx",
        "packages/ui/src/shell/useBootSequence.ts",
        "packages/ui/src/shell/useGlobalShortcuts.ts"
      ],
      "path": "packages/ui/src/store/gameStore.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/turbulence.ts",
      "label": "turbulence",
      "packageId": "ui",
      "category": "UI core",
      "summary": "How the desk reads the world's turbulence (ADR-0046).",
      "lines": 52,
      "exports": [
        {
          "name": "TurbulenceCopy",
          "kind": "interface",
          "path": "packages/ui/src/turbulence.ts",
          "line": 14
        },
        {
          "name": "howOften",
          "kind": "function",
          "path": "packages/ui/src/turbulence.ts",
          "line": 24
        },
        {
          "name": "TURBULENCE_COPY",
          "kind": "constant",
          "path": "packages/ui/src/turbulence.ts",
          "line": 34
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/HeaderBar.tsx",
        "packages/ui/src/panels/PostingTerms.tsx",
        "packages/ui/src/panels/ReportCardOverlay.tsx"
      ],
      "path": "packages/ui/src/turbulence.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/walkthrough.ts",
      "label": "walkthrough",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The first-quarter walkthrough: a short tour of the war room, given once.",
      "lines": 172,
      "exports": [
        {
          "name": "TourTarget",
          "kind": "type",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 30
        },
        {
          "name": "TourPlace",
          "kind": "type",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 35
        },
        {
          "name": "WalkthroughStep",
          "kind": "interface",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 37
        },
        {
          "name": "WALKTHROUGH_STEPS",
          "kind": "constant",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 46
        },
        {
          "name": "placeSide",
          "kind": "constant",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 111
        },
        {
          "name": "targetSide",
          "kind": "constant",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 126
        },
        {
          "name": "stepAt",
          "kind": "function",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 135
        },
        {
          "name": "isLastStep",
          "kind": "constant",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 139
        },
        {
          "name": "BRIEFED_KEY",
          "kind": "constant",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 145
        },
        {
          "name": "hasBeenBriefed",
          "kind": "function",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 147
        },
        {
          "name": "markBriefed",
          "kind": "function",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 157
        },
        {
          "name": "forgetBriefing",
          "kind": "function",
          "path": "packages/ui/src/walkthrough.ts",
          "line": 165
        }
      ],
      "imports": [],
      "importedBy": [
        "packages/ui/src/App.tsx",
        "packages/ui/src/panels/Walkthrough.tsx"
      ],
      "path": "packages/ui/src/walkthrough.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/wallPlan.ts",
      "label": "wallPlan",
      "packageId": "ui",
      "category": "UI core",
      "summary": "The wall's height budget — the module that keeps the war room on one screen.",
      "lines": 173,
      "exports": [
        {
          "name": "REFERENCE_VIEWPORT",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 31
        },
        {
          "name": "CHROME",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 34
        },
        {
          "name": "BOARD_SLOT_MIN_H",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 46
        },
        {
          "name": "RACK_ROW_H",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 48
        },
        {
          "name": "DOCKED_MIN_H",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 50
        },
        {
          "name": "SECTION_BAR_H",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 52
        },
        {
          "name": "BOARD_SLOTS",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 54
        },
        {
          "name": "DESKTOP_RACK_COLS",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 61
        },
        {
          "name": "DEFAULT_PINS",
          "kind": "constant",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 66
        },
        {
          "name": "WallPlan",
          "kind": "interface",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 68
        },
        {
          "name": "wallBudgetPx",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 82
        },
        {
          "name": "wallWidthPx",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 87
        },
        {
          "name": "rackColumns",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 91
        },
        {
          "name": "resolveBoard",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 106
        },
        {
          "name": "toggleBoardPin",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 122
        },
        {
          "name": "planWall",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 135
        },
        {
          "name": "wallFits",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 156
        },
        {
          "name": "rackHeadroom",
          "kind": "function",
          "path": "packages/ui/src/wallPlan.ts",
          "line": 165
        }
      ],
      "imports": [
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/components/RackStrip/RackStrip.tsx",
        "packages/ui/src/manual/sections.ts",
        "packages/ui/src/panels/Instruments.tsx",
        "packages/ui/src/store/gameStore.ts"
      ],
      "path": "packages/ui/src/wallPlan.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/wealth.ts",
      "label": "wealth",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Read the asset-and-liability survey as released. Never add liquid claims to productive capital to manufacture a national total: the office has consolidated the counterparties before publication.",
      "lines": 56,
      "exports": [
        {
          "name": "WEALTH_FACE",
          "kind": "constant",
          "path": "packages/ui/src/wealth.ts",
          "line": 9
        },
        {
          "name": "wealthAvailability",
          "kind": "function",
          "path": "packages/ui/src/wealth.ts",
          "line": 18
        },
        {
          "name": "wealthHistory",
          "kind": "function",
          "path": "packages/ui/src/wealth.ts",
          "line": 23
        },
        {
          "name": "householdWealthBand",
          "kind": "function",
          "path": "packages/ui/src/wealth.ts",
          "line": 44
        },
        {
          "name": "wealthChart",
          "kind": "function",
          "path": "packages/ui/src/wealth.ts",
          "line": 50
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/perPerson.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/WealthOverlay.tsx"
      ],
      "path": "packages/ui/src/wealth.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/worker/protocol.ts",
      "label": "protocol",
      "packageId": "ui",
      "category": "Worker boundary",
      "summary": "The single shared contract between UI and sim worker (§1.1). Payloads are typed exclusively with PublishedState, action types, and save files — the true state never crosses this boundary.",
      "lines": 107,
      "exports": [
        {
          "name": "ClientMessage",
          "kind": "type",
          "path": "packages/ui/src/worker/protocol.ts",
          "line": 15
        },
        {
          "name": "WorkerMessage",
          "kind": "type",
          "path": "packages/ui/src/worker/protocol.ts",
          "line": 50
        },
        {
          "name": "DevMessage",
          "kind": "type",
          "path": "packages/ui/src/worker/protocol.ts",
          "line": 82
        },
        {
          "name": "isDevMessage",
          "kind": "function",
          "path": "packages/ui/src/worker/protocol.ts",
          "line": 84
        },
        {
          "name": "DevNode",
          "kind": "interface",
          "path": "packages/ui/src/worker/protocol.ts",
          "line": 101
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/devScenario.ts",
        "packages/ui/src/worker/trial.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/DevConsole.tsx",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/worker/sim.worker.ts"
      ],
      "path": "packages/ui/src/worker/protocol.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/worker/sim.worker.ts",
      "label": "sim.worker",
      "packageId": "ui",
      "category": "Worker boundary",
      "summary": "The engine host. Owns trueState; emits PublishedState only — the fog is architecturally mandatory, not a UI courtesy (ADR-0003 and ADR-0004).",
      "lines": 370,
      "exports": [],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts",
        "packages/ui/src/devScenario.ts",
        "packages/ui/src/saveFile.ts",
        "packages/ui/src/worker/protocol.ts",
        "packages/ui/src/worker/trial.ts"
      ],
      "importedBy": [],
      "path": "packages/ui/src/worker/sim.worker.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/worker/trial.ts",
      "label": "trial",
      "packageId": "ui",
      "category": "Worker boundary",
      "summary": "The feasibility study — `pnpm batch`, in the browser, for a country nobody has ever run.",
      "lines": 253,
      "exports": [
        {
          "name": "TRIAL_SEEDS",
          "kind": "constant",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 51
        },
        {
          "name": "TRIAL_TICKS",
          "kind": "constant",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 54
        },
        {
          "name": "TRIAL_REFERENCE",
          "kind": "constant",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 56
        },
        {
          "name": "TrialBand",
          "kind": "interface",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 58
        },
        {
          "name": "TrialFailure",
          "kind": "type",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 64
        },
        {
          "name": "TrialLeg",
          "kind": "interface",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 66
        },
        {
          "name": "TrialReport",
          "kind": "interface",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 86
        },
        {
          "name": "TrialProgress",
          "kind": "interface",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 93
        },
        {
          "name": "trialSeed",
          "kind": "constant",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 113
        },
        {
          "name": "runTrial",
          "kind": "function",
          "path": "packages/ui/src/worker/trial.ts",
          "line": 230
        }
      ],
      "imports": [
        "packages/engine/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/StudyReport.tsx",
        "packages/ui/src/store/gameStore.ts",
        "packages/ui/src/worker/protocol.ts",
        "packages/ui/src/worker/sim.worker.ts"
      ],
      "path": "packages/ui/src/worker/trial.ts",
      "line": 1
    },
    {
      "id": "packages/ui/src/yieldCurve.ts",
      "label": "yieldCurve",
      "packageId": "ui",
      "category": "UI core",
      "summary": "Dealer quotes and debt contracts are public prices and exact books. This view never estimates hidden GDP, inflation expectations or bank positions.",
      "lines": 40,
      "exports": [
        {
          "name": "YIELD_LABELS",
          "kind": "constant",
          "path": "packages/ui/src/yieldCurve.ts",
          "line": 6
        },
        {
          "name": "readYieldCurve",
          "kind": "function",
          "path": "packages/ui/src/yieldCurve.ts",
          "line": 10
        },
        {
          "name": "readDebtSchedule",
          "kind": "function",
          "path": "packages/ui/src/yieldCurve.ts",
          "line": 24
        }
      ],
      "imports": [
        "packages/engine/src/index.ts",
        "packages/observation/src/index.ts"
      ],
      "importedBy": [
        "packages/ui/src/panels/PublicAssetBook.tsx",
        "packages/ui/src/panels/YieldCurveBook.tsx"
      ],
      "path": "packages/ui/src/yieldCurve.ts",
      "line": 1
    },
    {
      "id": "packages/ui/vite.config.ts",
      "label": "vite.config",
      "packageId": "ui",
      "category": "UI core",
      "summary": "",
      "lines": 30,
      "exports": [],
      "imports": [],
      "importedBy": [],
      "path": "packages/ui/vite.config.ts",
      "line": 1
    }
  ],
  "moduleEdges": [
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/actions/dials.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/actions/dispatch.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/actions/types.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/apply.ts",
      "target": "packages/engine/src/state/spending.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/dials.ts",
      "target": "packages/engine/src/actions/types.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/actions/dials.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/dials.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/dispatch.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/actions/dispatch.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/actions/dispatch.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/actions/types.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/constants.ts",
      "target": "packages/engine/src/actions/types.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/constants.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/constants.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/constants.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/countries.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/countries.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/countries.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/countries.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/countryDocument.ts",
      "target": "packages/engine/src/countries.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/countryDocument.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/catalogue.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/catalogue.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/catalogue.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/events/rules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/conditions.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/eras.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/eras.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/file.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/file.ts",
      "target": "packages/engine/src/events/catalogue.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/file.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/file.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/file.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/file.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/catalogue.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/catalogue.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/conditions.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/rules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/index.ts",
      "target": "packages/engine/src/events/rules.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/rules.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/events/rules.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/rules.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/events/rules.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/humanDevelopment.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/humanDevelopment.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/humanDevelopment.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/actions/apply.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/actions/types.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/countries.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/countries.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/countryDocument.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/countryDocument.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/catalogue.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/catalogue.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/conditions.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/eras.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/events/rules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/hash.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/humanDevelopment.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/interregnum.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/demography.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/environment.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/funding.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/indicatorSpecs.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/institutions.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/labourMarket.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/monetary.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/politics.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/shocks.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/technology.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/technology.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/termStructure.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/trade.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/trade.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/pipeline/yields.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/readModels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/accounts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/init.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/labour.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/validate.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/index.ts",
      "target": "packages/engine/src/state/wealth.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/interregnum.ts",
      "target": "packages/engine/src/actions/apply.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/interregnum.ts",
      "target": "packages/engine/src/actions/types.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/interregnum.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/interregnum.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/interregnum.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/interregnum.ts",
      "target": "packages/engine/src/state/init.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/interregnum.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/math.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/bondOwnership.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/bondOwnership.ts",
      "target": "packages/engine/src/pipeline/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/bondOwnership.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/bondOwnership.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/bondOwnership.ts",
      "target": "packages/engine/src/state/wealth.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/bonds.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/bonds.ts",
      "target": "packages/engine/src/pipeline/termStructure.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/bonds.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/cohorts.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/cohorts.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/cohorts.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/cohorts.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/cohorts.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/demography.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/demography.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/demography.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/demography.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/demography.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derive.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derive.ts",
      "target": "packages/engine/src/pipeline/derived/governance.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derive.ts",
      "target": "packages/engine/src/pipeline/derived/households.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derive.ts",
      "target": "packages/engine/src/pipeline/staffing.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derive.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derived/governance.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derived/governance.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derived/governance.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derived/households.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derived/households.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/derived/households.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/environment.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/environment.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/environment.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/environment.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/pipeline/funding.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/pipeline/yields.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/finance.ts",
      "target": "packages/engine/src/state/spending.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/fiscal.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/fiscal.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/fiscal.ts",
      "target": "packages/engine/src/pipeline/bondOwnership.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/fiscal.ts",
      "target": "packages/engine/src/pipeline/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/fiscal.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/fiscal.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/fiscal.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/foreignInvestment.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/foreignInvestment.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/foreignInvestment.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/foreignInvestment.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/funding.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/funding.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/funding.ts",
      "target": "packages/engine/src/pipeline/termStructure.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/funding.ts",
      "target": "packages/engine/src/state/accounts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/funding.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/funding.ts",
      "target": "packages/engine/src/state/spending.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/indicatorSpecs.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/industrySurvey.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/industrySurvey.ts",
      "target": "packages/engine/src/pipeline/measurement.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/industrySurvey.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/industrySurvey.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/institutions.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/institutions.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/institutions.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/institutions.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/institutions.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/institutions.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labor.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labor.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labor.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labor.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/labourMarket.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourMarket.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourMarket.ts",
      "target": "packages/engine/src/pipeline/staffing.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourMarket.ts",
      "target": "packages/engine/src/state/labour.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourMarket.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/labourSurvey.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourSurvey.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourSurvey.ts",
      "target": "packages/engine/src/pipeline/measurement.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourSurvey.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourSurvey.ts",
      "target": "packages/engine/src/state/labour.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/labourSurvey.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/measurement.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/monetary.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/monetary.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/monetary.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/cohorts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/demography.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/environment.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/finance.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/fiscal.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/foreignInvestment.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/institutions.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/labor.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/monetary.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/politics.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/prices.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/production.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/shocks.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/statistics.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/technology.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/trade.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/pipeline/world.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/pipeline.ts",
      "target": "packages/engine/src/state/spending.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/politics.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/politics.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/politics.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/politics.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/politics.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/politics.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/prices.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/prices.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/prices.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/prices.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/prices.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/production.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/production.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/production.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/production.ts",
      "target": "packages/engine/src/pipeline/funding.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/production.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/production.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/shocks.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/shocks.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/shocks.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/shocks.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/staffing.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/staffing.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/staffing.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/events/conditions.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/humanDevelopment.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/indicatorSpecs.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/industrySurvey.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/labourMarket.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/labourSurvey.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/measurement.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/pipeline/wealthSurvey.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/state/accounts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/statistics.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/technology.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/technology.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/technology.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/technology.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/technology.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/technology.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/termStructure.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/trade.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/trade.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/trade.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/trade.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/trade.ts",
      "target": "packages/engine/src/pipeline/funding.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/trade.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/trade.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealth.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealth.ts",
      "target": "packages/engine/src/pipeline/bondOwnership.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealth.ts",
      "target": "packages/engine/src/pipeline/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealth.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealth.ts",
      "target": "packages/engine/src/state/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealthSurvey.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealthSurvey.ts",
      "target": "packages/engine/src/pipeline/measurement.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealthSurvey.ts",
      "target": "packages/engine/src/pipeline/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealthSurvey.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/wealthSurvey.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/wealthSurvey.ts",
      "target": "packages/engine/src/state/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/world.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/world.ts",
      "target": "packages/engine/src/events/file.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/world.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/world.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/world.ts",
      "target": "packages/engine/src/pipeline/pipeline.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/world.ts",
      "target": "packages/engine/src/pipeline/technology.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/world.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/yields.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/yields.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/yields.ts",
      "target": "packages/engine/src/pipeline/funding.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/yields.ts",
      "target": "packages/engine/src/pipeline/termStructure.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/yields.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/pipeline/yields.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/pipeline/yields.ts",
      "target": "packages/engine/src/state/spending.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/readModels.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/rng/rng.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/accounts.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/bonds.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/bonds.ts",
      "target": "packages/engine/src/state/wealth.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/finance.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/finance.ts",
      "target": "packages/engine/src/pipeline/yields.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/finance.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/finance.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/industry.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/countries.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/pipeline/bondOwnership.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/pipeline/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/pipeline/environment.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/pipeline/institutions.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/pipeline/production.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/state/finance.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/state/openingDemography.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/state/openingFlows.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/init.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/openingDemography.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/openingDemography.ts",
      "target": "packages/engine/src/pipeline/demography.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/openingDemography.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/openingFlows.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/openingFlows.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/openingFlows.ts",
      "target": "packages/engine/src/pipeline/bondOwnership.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/openingFlows.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/events/ids.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/rng/rng.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/state/finance.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/state/industry.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/state/industry.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/state/labour.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/schema.ts",
      "target": "packages/engine/src/state/wealth.ts",
      "typeOnly": true
    },
    {
      "source": "packages/engine/src/state/spending.ts",
      "target": "packages/engine/src/math.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/spending.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/validate.ts",
      "target": "packages/engine/src/constants.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/validate.ts",
      "target": "packages/engine/src/pipeline/bondOwnership.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/validate.ts",
      "target": "packages/engine/src/pipeline/derive.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/validate.ts",
      "target": "packages/engine/src/pipeline/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/validate.ts",
      "target": "packages/engine/src/state/bonds.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/validate.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": false
    },
    {
      "source": "packages/engine/src/state/wealth.ts",
      "target": "packages/engine/src/state/schema.ts",
      "typeOnly": true
    },
    {
      "source": "packages/fixtures/countries/standard.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/fixtures/index.ts",
      "target": "packages/fixtures/countries/standard.ts",
      "typeOnly": false
    },
    {
      "source": "packages/fixtures/index.ts",
      "target": "packages/fixtures/scripts/scripts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/fixtures/scripts/scripts.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/observation/src/dataExport.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/dataExport.ts",
      "target": "packages/observation/src/published.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/index.ts",
      "target": "packages/observation/src/dataExport.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/index.ts",
      "target": "packages/observation/src/longRun.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/index.ts",
      "target": "packages/observation/src/observe.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/index.ts",
      "target": "packages/observation/src/published.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/index.ts",
      "target": "packages/observation/src/published.ts",
      "typeOnly": true
    },
    {
      "source": "packages/observation/src/longRun.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/observation/src/observe.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/observe.ts",
      "target": "packages/observation/src/longRun.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/observe.ts",
      "target": "packages/observation/src/published.ts",
      "typeOnly": true
    },
    {
      "source": "packages/observation/src/published.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/observation/src/published.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/observation/src/published.ts",
      "target": "packages/observation/src/longRun.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/batch.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/batch.ts",
      "target": "packages/runner/src/metrics.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/batch.ts",
      "target": "packages/runner/src/policies.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/batch.ts",
      "target": "packages/runner/src/report.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/batch.ts",
      "target": "packages/runner/src/run.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/country-fuzz-artifacts.ts",
      "target": "packages/runner/src/country-fuzz.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/country-fuzz-cli.ts",
      "target": "packages/runner/src/country-fuzz-artifacts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/country-fuzz-cli.ts",
      "target": "packages/runner/src/country-fuzz.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/country-fuzz-cli.ts",
      "target": "packages/runner/src/metrics.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/country-fuzz-cli.ts",
      "target": "packages/runner/src/policies.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/country-fuzz.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/country-fuzz.ts",
      "target": "packages/runner/src/policies.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/country-fuzz.ts",
      "target": "packages/runner/src/run.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/debt.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/export-feedback-cli.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/export-feedback-cli.ts",
      "target": "packages/runner/src/export-feedback.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/export-feedback.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/export-feedback.ts",
      "target": "packages/runner/src/run.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/export-feedback.ts",
      "target": "packages/runner/src/stability.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/metrics.ts",
      "target": "packages/runner/src/run.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/perPerson.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/policies.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/report.ts",
      "target": "packages/runner/src/batch.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/report.ts",
      "target": "packages/runner/src/metrics.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/run.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/run.ts",
      "target": "packages/runner/src/debt.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/run.ts",
      "target": "packages/runner/src/policies.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/stability-cli.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/stability-cli.ts",
      "target": "packages/runner/src/batch.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/stability-cli.ts",
      "target": "packages/runner/src/policies.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/stability-cli.ts",
      "target": "packages/runner/src/stability-report.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/stability-cli.ts",
      "target": "packages/runner/src/stability.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/stability-report.ts",
      "target": "packages/runner/src/stability.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/stability.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/stability.ts",
      "target": "packages/runner/src/metrics.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/stability.ts",
      "target": "packages/runner/src/run.ts",
      "typeOnly": true
    },
    {
      "source": "packages/runner/src/survey.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/runner/src/survey.ts",
      "target": "packages/runner/src/policies.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/accounts.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/accounts.ts",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/accounts.ts",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/countryDraft.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/manual.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/AtlasOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/ControlRail.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/CountrySelect.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/DevConsole.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/DraftingRoom.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/HeaderBar.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/Instruments.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/ManualOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/NewsWire.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/ReportCardOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/SettingsOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/panels/Walkthrough.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/shell/paperwork.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/shell/useBootSequence.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/shell/useCabinetChrome.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/shell/useGlobalShortcuts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/shell/usePostingTerms.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/shell/useSceneOverlays.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/App.tsx",
      "target": "packages/ui/src/walkthrough.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/atlas.ts",
      "target": "packages/ui/src/components/ProjectLinks/links.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/budgetChart.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/budgetChart.ts",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/capacityFunding.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/capacityFunding.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/census.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/census.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/census.ts",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/census.ts",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "target": "packages/ui/src/components/WallTile/WallTile.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "target": "packages/ui/src/domains.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "target": "packages/ui/src/components/WallTile/WallTile.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "target": "packages/ui/src/maturity.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
      "target": "packages/ui/src/components/WallTile/WallTile.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/Gauge/Gauge.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/Gauge/Gauge.tsx",
      "target": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/Gauge/Gauge.tsx",
      "target": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/Gauge/Gauge.tsx",
      "target": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/Gauge/Gauge.tsx",
      "target": "packages/ui/src/maturity.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/Gauge/Gauge.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/labels.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/labels.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
      "target": "packages/ui/src/components/ProjectLinks/links.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/ui/src/domains.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/ui/src/maturity.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "target": "packages/ui/src/wallPlan.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/series.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/series.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/ui/src/components/WallTile/WallTile.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/ui/src/domains.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/ui/Button/Button.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/Button/Button.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/ChartFrame/ChartFrame.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/DisclosureSection/DisclosureSection.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/DonutChart/DonutChart.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/EmptyState/EmptyState.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/LineChart/LineChart.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/Metric/Metric.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/Modal/Modal.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/OverlayLayout/OverlayLayout.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/Panel/Panel.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/ProgressBar/ProgressBar.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/SectionHeading/SectionHeading.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/SliderField/SliderField.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/Tooltip/placement.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/index.ts",
      "target": "packages/ui/src/components/ui/useFocusTrap.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/LineChart/LineChart.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/LineChart/LineChart.tsx",
      "target": "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/Metric/Metric.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/Modal/Modal.tsx",
      "target": "packages/ui/src/components/ui/Button/Button.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/Modal/Modal.tsx",
      "target": "packages/ui/src/components/ui/useFocusTrap.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/PhaseChart/PhaseChart.tsx",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/SectionBar/SectionBar.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/SegmentedControl/SegmentedControl.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/SliderField/SliderField.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/StackedAreaChart/StackedAreaChart.tsx",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
      "target": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/TimeSeriesChart/types.ts",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/placement.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/components/ui/Tooltip/Tooltip.tsx",
      "target": "packages/ui/src/components/ui/Tooltip/placement.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/components/WallTile/WallTile.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/countryDraft.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/countryDraft.ts",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/ComponentGallery.tsx",
      "target": "packages/ui/src/components/AnalogGauge/AnalogGauge.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/ComponentGallery.tsx",
      "target": "packages/ui/src/components/BlankPlate/BlankPlate.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/ComponentGallery.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/ComponentGallery.tsx",
      "target": "packages/ui/src/components/TerminalTicker/TerminalTicker.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/ComponentGallery.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/ComponentGallery.tsx",
      "target": "packages/ui/src/dev/galleryFixtures.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/ComponentGallery.tsx",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/dev/galleryFixtures.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/devScenario.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/domains.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/domains.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/finance.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/finance.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/finance.ts",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/finance.ts",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/gameRules.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/gameRules.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/households.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/households.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/households.ts",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/households.ts",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/incidence.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/incidence.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/industry.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/industry.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/industry.ts",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/industry.ts",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/labour.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/labour.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/labour.ts",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/labour.ts",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/levers.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/levers.ts",
      "target": "packages/ui/src/cabinetNavigation.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/levers.ts",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/main.tsx",
      "target": "packages/ui/src/App.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/main.tsx",
      "target": "packages/ui/src/dev/ComponentGallery.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual.ts",
      "target": "packages/ui/src/manual/sections.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/gameRules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/levers.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/manual.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/maturity.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/statutes.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/turbulence.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/manual/sections.ts",
      "target": "packages/ui/src/wallPlan.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/maturity.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/maturity.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/maturity.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/monetaryStance.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/monetaryStance.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/monetaryStance.ts",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/monetaryStance.ts",
      "target": "packages/ui/src/spendingRules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/newspaper.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/newspaper.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/AccountsOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/AccountsOverlay.tsx",
      "target": "packages/ui/src/accounts.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AccountsOverlay.tsx",
      "target": "packages/ui/src/budgetChart.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AccountsOverlay.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AccountsOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AccountsOverlay.tsx",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/AccountsOverlay.tsx",
      "target": "packages/ui/src/stateFootprint.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AtlasOverlay.tsx",
      "target": "packages/ui/src/atlas.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AtlasOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AtlasOverlay.tsx",
      "target": "packages/ui/src/panels/AtlasViews.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AtlasViews.tsx",
      "target": "packages/ui/src/atlas.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/AtlasViews.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/BlocRow.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/BlocRow.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/BlocRow.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/ui/src/capacityFunding.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/ui/src/levers.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/ui/src/maturity.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "target": "packages/ui/src/incidence.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "target": "packages/ui/src/levers.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "target": "packages/ui/src/panels/cabinet/dials.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "target": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/dials.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/dials.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/dials.ts",
      "target": "packages/ui/src/cabinetNavigation.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/dials.ts",
      "target": "packages/ui/src/levers.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/dials.ts",
      "target": "packages/ui/src/panels/cabinet/format.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
      "target": "packages/ui/src/incidence.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "target": "packages/ui/src/panels/cabinet/DialRow.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "target": "packages/ui/src/panels/cabinet/dials.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "target": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "target": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/ReformRow.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/ReformRow.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/ReformRow.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/ReformRow.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/incidence.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/levers.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/panels/cabinet/dials.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/panels/cabinet/format.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/panels/cabinet/IncidenceNote.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/spendingRules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/SpendingRuleRow.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "target": "packages/ui/src/monetaryStance.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StanceBriefing.tsx",
      "target": "packages/ui/src/panels/cabinet/format.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "target": "packages/ui/src/statutes.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CensusOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CensusOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/CensusOverlay.tsx",
      "target": "packages/ui/src/census.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CensusOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CensusOverlay.tsx",
      "target": "packages/ui/src/plot.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/cabinetNavigation.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/gameRules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/panels/cabinet/BlocRow.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/panels/cabinet/CapacityRow.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/panels/cabinet/dials.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/panels/cabinet/LeverDrawer.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/panels/cabinet/ReformRow.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/panels/cabinet/StatuteRow.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/statutes.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ControlRail.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CountrySelect.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CountrySelect.tsx",
      "target": "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CountrySelect.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CountrySelect.tsx",
      "target": "packages/ui/src/countryDraft.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CountrySelect.tsx",
      "target": "packages/ui/src/gameRules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/CountrySelect.tsx",
      "target": "packages/ui/src/panels/PostingTerms.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DevConsole.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DevConsole.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DevConsole.tsx",
      "target": "packages/ui/src/devScenario.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DevConsole.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DevConsole.tsx",
      "target": "packages/ui/src/worker/protocol.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/DraftingRoom.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DraftingRoom.tsx",
      "target": "packages/ui/src/countryDraft.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DraftingRoom.tsx",
      "target": "packages/ui/src/panels/StudyReport.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/DraftingRoom.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ElectionOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/ElectionOverlay.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ElectionOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ElectionOverlay.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ElectionResultOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/ElectionResultOverlay.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ElectionResultOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/finance.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/financeCopy.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/panels/PublicAssetBook.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/panels/YieldCurveBook.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/FinanceOverlay.tsx",
      "target": "packages/ui/src/shell/usePopulationBasis.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/HeaderBar.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/HeaderBar.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/HeaderBar.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/HeaderBar.tsx",
      "target": "packages/ui/src/gameRules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/HeaderBar.tsx",
      "target": "packages/ui/src/turbulence.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/HouseholdOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/HouseholdOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/HouseholdOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/HouseholdOverlay.tsx",
      "target": "packages/ui/src/households.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/IndustryOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/IndustryOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/IndustryOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/IndustryOverlay.tsx",
      "target": "packages/ui/src/industry.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/IndustryOverlay.tsx",
      "target": "packages/ui/src/shell/usePopulationBasis.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/components/CorridorPlot/CorridorPlot.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/components/Gauge/Gauge.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/components/RackStrip/RackStrip.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/maturity.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/panels/LedgerPanel.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/shell/usePopulationBasis.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Instruments.tsx",
      "target": "packages/ui/src/wallPlan.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LabourOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LabourOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/LabourOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LabourOverlay.tsx",
      "target": "packages/ui/src/labour.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/ui/src/budgetChart.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/ui/src/panels/PublicAssetBook.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerOverlay.tsx",
      "target": "packages/ui/src/shell/usePopulationBasis.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerPanel.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/LedgerPanel.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/LedgerPanel.tsx",
      "target": "packages/ui/src/components/WallTile/WallTile.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ManualOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ManualOverlay.tsx",
      "target": "packages/ui/src/manual.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/NewsWire.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/NewsWire.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/NewsWire.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/NewsWire.tsx",
      "target": "packages/ui/src/newspaper.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PolicyOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/PolicyOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PolicyOverlay.tsx",
      "target": "packages/ui/src/policyRecord.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PolicyOverlay.tsx",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PostingTerms.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PostingTerms.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PostingTerms.tsx",
      "target": "packages/ui/src/turbulence.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PublicAssetBook.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PublicAssetBook.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/PublicAssetBook.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PublicAssetBook.tsx",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/PublicAssetBook.tsx",
      "target": "packages/ui/src/publicAssets.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/PublicAssetBook.tsx",
      "target": "packages/ui/src/yieldCurve.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ReportCardOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ReportCardOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ReportCardOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/ReportCardOverlay.tsx",
      "target": "packages/ui/src/turbulence.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/SettingsOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/SettingsOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/SettingsOverlay.tsx",
      "target": "packages/ui/src/components/ProjectLinks/ProjectLinks.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/SettingsOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/SettingsOverlay.tsx",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/StudyOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/StudyOverlay.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/StudyOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/StudyReport.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/StudyReport.tsx",
      "target": "packages/ui/src/countryDraft.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/StudyReport.tsx",
      "target": "packages/ui/src/countryDraft.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/StudyReport.tsx",
      "target": "packages/ui/src/devScenario.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/StudyReport.tsx",
      "target": "packages/ui/src/worker/trial.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/Walkthrough.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/Walkthrough.tsx",
      "target": "packages/ui/src/walkthrough.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WealthOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WealthOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WealthOverlay.tsx",
      "target": "packages/ui/src/components/series.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WealthOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WealthOverlay.tsx",
      "target": "packages/ui/src/shell/usePopulationBasis.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WealthOverlay.tsx",
      "target": "packages/ui/src/wealth.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WireOverlay.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WireOverlay.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/WireOverlay.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/WireOverlay.tsx",
      "target": "packages/ui/src/newspaper.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/YieldCurveBook.tsx",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/YieldCurveBook.tsx",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/panels/YieldCurveBook.tsx",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/panels/YieldCurveBook.tsx",
      "target": "packages/ui/src/yieldCurve.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/perPerson.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/perPerson.ts",
      "target": "packages/ui/src/components/labels.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/perPerson.ts",
      "target": "packages/ui/src/domains.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/plot.ts",
      "target": "packages/ui/src/shares.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/policyRecord.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/policyRecord.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/publicAssets.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/saveFile.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/AccountsOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/CensusOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/ElectionOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/ElectionResultOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/FinanceOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/HouseholdOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/IndustryOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/LabourOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/LedgerOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/PolicyOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/StudyOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/WealthOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/paperwork.ts",
      "target": "packages/ui/src/panels/WireOverlay.tsx",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/useBootSequence.ts",
      "target": "packages/ui/src/countryDraft.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/useBootSequence.ts",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/useCabinetChrome.ts",
      "target": "packages/ui/src/cabinetNavigation.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/shell/useCabinetChrome.ts",
      "target": "packages/ui/src/components/ui/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/useCabinetChrome.ts",
      "target": "packages/ui/src/layoutPreferences.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/useGlobalShortcuts.ts",
      "target": "packages/ui/src/store/gameStore.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/usePopulationBasis.ts",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/usePostingTerms.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/shell/useSceneOverlays.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/spendingRules.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/spendingRules.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/stateFootprint.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/stateFootprint.ts",
      "target": "packages/ui/src/budgetChart.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/stateFootprint.ts",
      "target": "packages/ui/src/spendingRules.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/statutes.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/ui/src/countryDraft.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/ui/src/devScenario.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/ui/src/saveFile.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/ui/src/store/db.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/ui/src/wallPlan.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/ui/src/worker/protocol.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/store/gameStore.ts",
      "target": "packages/ui/src/worker/trial.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/turbulence.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/wallPlan.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/wealth.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/wealth.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/wealth.ts",
      "target": "packages/ui/src/perPerson.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/worker/protocol.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/worker/protocol.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/worker/protocol.ts",
      "target": "packages/ui/src/devScenario.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/worker/protocol.ts",
      "target": "packages/ui/src/worker/trial.ts",
      "typeOnly": true
    },
    {
      "source": "packages/ui/src/worker/sim.worker.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/worker/sim.worker.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/worker/sim.worker.ts",
      "target": "packages/ui/src/devScenario.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/worker/sim.worker.ts",
      "target": "packages/ui/src/saveFile.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/worker/sim.worker.ts",
      "target": "packages/ui/src/worker/protocol.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/worker/sim.worker.ts",
      "target": "packages/ui/src/worker/trial.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/worker/trial.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/yieldCurve.ts",
      "target": "packages/engine/src/index.ts",
      "typeOnly": false
    },
    {
      "source": "packages/ui/src/yieldCurve.ts",
      "target": "packages/observation/src/index.ts",
      "typeOnly": true
    }
  ],
  "packageEdges": [
    {
      "source": "fixtures",
      "target": "engine",
      "count": 2,
      "typeOnlyCount": 1
    },
    {
      "source": "observation",
      "target": "engine",
      "count": 5,
      "typeOnlyCount": 2
    },
    {
      "source": "runner",
      "target": "engine",
      "count": 11,
      "typeOnlyCount": 1
    },
    {
      "source": "ui",
      "target": "engine",
      "count": 54,
      "typeOnlyCount": 8
    },
    {
      "source": "ui",
      "target": "observation",
      "count": 71,
      "typeOnlyCount": 54
    }
  ],
  "pipeline": [
    {
      "order": 1,
      "name": "shocks",
      "description": "the crisis clock: ruptures land before anyone works — schema v4",
      "moduleId": "packages/engine/src/pipeline/shocks.ts",
      "summary": "Step 0 — shocks. The crisis clock. Rare exogenous ruptures land here, at the head of the tick, so every later step lives in the shocked world: an oil crisis is a jump in the world energy price (imports dear, exports tempting — the tâtonnement and the I/O table do the rest, thr…",
      "stateAreas": [
        "external",
        "meta",
        "sectors",
        "stats"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "droughtHazardMultiplier",
          "kind": "function",
          "path": "packages/engine/src/pipeline/shocks.ts",
          "line": 28
        },
        {
          "name": "droughtOdds",
          "kind": "function",
          "path": "packages/engine/src/pipeline/shocks.ts",
          "line": 41
        },
        {
          "name": "shocks",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/shocks.ts",
          "line": 46
        }
      ],
      "path": "packages/engine/src/pipeline/shocks.ts",
      "line": 46
    },
    {
      "order": 2,
      "name": "demography",
      "description": "the pyramid ages; cohort sizes are derived from it — schema v6",
      "moduleId": "packages/engine/src/pipeline/demography.ts",
      "summary": "Step 1.5 — demography. The century IS the transition window: a young 1946 pyramid ages quarter by quarter under endogenous fertility (falls with income, cities, surviving children, and a slow norms drift), income-driven mortality, and migration as a pressure valve. Cohort size…",
      "stateAreas": [
        "cohorts",
        "demography",
        "environment",
        "flows",
        "gov",
        "market",
        "meta"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "vitalRates",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 80
        },
        {
          "name": "classSizesFrom",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 101
        },
        {
          "name": "professionalCeiling",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 134
        },
        {
          "name": "MigrationFlow",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 153
        },
        {
          "name": "migrationFlow",
          "kind": "function",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 175
        },
        {
          "name": "demography",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/demography.ts",
          "line": 204
        }
      ],
      "path": "packages/engine/src/pipeline/demography.ts",
      "line": 204
    },
    {
      "order": 3,
      "name": "technology",
      "description": "the frontier advances; attainment chases it — schema v7",
      "moduleId": "packages/engine/src/pipeline/technology.ts",
      "summary": "Step 2.5 — technology. Two trees: the global frontier advances on a roughly historical schedule whether you exist or not; what you have ATTAINED chases each sector's slice of it at a speed set by absorptive capacity — schools first, openness second. Poor countries close the ga…",
      "stateAreas": [
        "meta",
        "sectors",
        "stats",
        "tech"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "scheduledGrowthAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 40
        },
        {
          "name": "frontierGrowthAt",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 51
        },
        {
          "name": "absorptiveCapacity",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 67
        },
        {
          "name": "researchIntensity",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 85
        },
        {
          "name": "ResearchAllocation",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 87
        },
        {
          "name": "researchAllocation",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 117
        },
        {
          "name": "breakthroughHazard",
          "kind": "function",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 175
        },
        {
          "name": "technology",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/technology.ts",
          "line": 187
        }
      ],
      "path": "packages/engine/src/pipeline/technology.ts",
      "line": 187
    },
    {
      "order": 4,
      "name": "world",
      "description": "partner cycles set export demand and world prices — schema v9",
      "moduleId": "packages/engine/src/pipeline/world.ts",
      "summary": "Step 2.5 — the rest of world. Four abstract trading partners, each an economy with its own business cycle, advance one quarter. Their strength sets two things the domestic economy then lives inside: • how much of your exports they buy (a partner in recession buys less); • the…",
      "stateAreas": [
        "external",
        "meta",
        "stats"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/events/ids.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/technology.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "exportMarketGrowth",
          "kind": "function",
          "path": "packages/engine/src/pipeline/world.ts",
          "line": 60
        },
        {
          "name": "world",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/world.ts",
          "line": 92
        }
      ],
      "path": "packages/engine/src/pipeline/world.ts",
      "line": 92
    },
    {
      "order": 5,
      "name": "finance",
      "description": "credit, asset prices, banking crises — the fragility clock — schema v10",
      "moduleId": "packages/engine/src/pipeline/finance.ts",
      "summary": "Step 3.5 — the financial sector. The credit cycle is the amplifier and the crisis clock in one. Each quarter: • banks set a credit target from the real rate, collateral (asset prices), and animal spirits — capped by their capital; credit adjusts toward it; • asset prices (a To…",
      "stateAreas": [
        "external",
        "finance",
        "flows",
        "gov",
        "ledger",
        "meta",
        "sectors",
        "stats"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/pipeline/yields.ts",
        "packages/engine/src/state/schema.ts",
        "packages/engine/src/state/spending.ts"
      ],
      "exports": [
        {
          "name": "finance",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/finance.ts",
          "line": 75
        }
      ],
      "path": "packages/engine/src/pipeline/finance.ts",
      "line": 75
    },
    {
      "order": 6,
      "name": "foreignInvestment",
      "description": "inward productive capital and its foreign ownership — schema v23",
      "moduleId": "packages/engine/src/pipeline/foreignInvestment.ts",
      "summary": "Step 3.75 — foreign direct investment. Direct investors build productive capital rather than buying a liquid claim, so the flow is sticky and enters the ordinary investment order book. Attraction is systemic: small-country scale, trade access, catch-up room, administration, re…",
      "stateAreas": [
        "demography",
        "external",
        "finance",
        "flows",
        "gov",
        "ledger",
        "market",
        "params",
        "sectors",
        "tech"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "foreignInvestment",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/foreignInvestment.ts",
          "line": 52
        }
      ],
      "path": "packages/engine/src/pipeline/foreignInvestment.ts",
      "line": 52
    },
    {
      "order": 7,
      "name": "production",
      "description": "output given prices, capital, labor, I/O table",
      "moduleId": "packages/engine/src/pipeline/production.ts",
      "summary": "Step 1 — production. Builds this tick's demand from last tick's incomes and prices, solves the Leontief system for required gross output, and produces up to capacity. Excess demand is recorded for the price step; nothing here is a hand-authored effect arrow — a fuel tax reache…",
      "stateAreas": [
        "cohorts",
        "external",
        "finance",
        "flows",
        "gov",
        "institutions",
        "io",
        "ledger",
        "market",
        "params",
        "sectors"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "production",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/production.ts",
          "line": 57
        }
      ],
      "path": "packages/engine/src/pipeline/production.ts",
      "line": 57
    },
    {
      "order": 8,
      "name": "environment",
      "description": "emissions from that output; the burden that damages elsewhere — schema v34",
      "moduleId": "packages/engine/src/pipeline/environment.ts",
      "summary": "Step — the environment. What production costs outside the market (ADR-0028).",
      "stateAreas": [
        "environment"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "emissionsPerHead",
          "kind": "function",
          "path": "packages/engine/src/pipeline/environment.ts",
          "line": 44
        },
        {
          "name": "environment",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/environment.ts",
          "line": 58
        }
      ],
      "path": "packages/engine/src/pipeline/environment.ts",
      "line": 58
    },
    {
      "order": 9,
      "name": "trade",
      "description": "books external flows, reserves, exchange rate",
      "moduleId": "packages/engine/src/pipeline/trade.ts",
      "summary": "Step 4 — trade, and the foreign exchange market that settles it (ADR-0034).",
      "stateAreas": [
        "external",
        "flows",
        "stats"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/funding.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "carryYieldSpread",
          "kind": "function",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 97
        },
        {
          "name": "fillableIntervention",
          "kind": "function",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 136
        },
        {
          "name": "FxSettlement",
          "kind": "interface",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 158
        },
        {
          "name": "settleForeignExchange",
          "kind": "function",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 171
        },
        {
          "name": "trade",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/trade.ts",
          "line": 255
        }
      ],
      "path": "packages/engine/src/pipeline/trade.ts",
      "line": 255
    },
    {
      "order": 10,
      "name": "fiscal",
      "description": "capacity-gated collection; spending with leakage; the press",
      "moduleId": "packages/engine/src/pipeline/fiscal.ts",
      "summary": "Step 3 — fiscal. Tax collection is capacity-gated: the state taxes what it can see, not true GDP. Spending executes with leakage. Deficits the bond market won't absorb are monetized — the printing press is not a button the player pushes, it's what happens when the arithmetic f…",
      "stateAreas": [
        "external",
        "finance",
        "flows",
        "gov",
        "institutions",
        "io",
        "ledger",
        "market",
        "meta",
        "sectors"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/bondOwnership.ts",
        "packages/engine/src/pipeline/bonds.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "fiscal",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/fiscal.ts",
          "line": 40
        }
      ],
      "path": "packages/engine/src/pipeline/fiscal.ts",
      "line": 40
    },
    {
      "order": 11,
      "name": "monetary",
      "description": "expectations adapt; printing feeds them",
      "moduleId": "packages/engine/src/pipeline/monetary.ts",
      "summary": "Monetary. Both annualized forecasts adapt to experienced CPI. The nominal forecast also prices money-financed deficits directly; households learn their effects through purchase prices. Finance and production read the nominal forecast through short and longer real funding; labo…",
      "stateAreas": [
        "flows",
        "ledger"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts"
      ],
      "exports": [
        {
          "name": "adaptExpectations",
          "kind": "function",
          "path": "packages/engine/src/pipeline/monetary.ts",
          "line": 26
        },
        {
          "name": "clampExpectations",
          "kind": "function",
          "path": "packages/engine/src/pipeline/monetary.ts",
          "line": 38
        },
        {
          "name": "monetary",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/monetary.ts",
          "line": 42
        }
      ],
      "path": "packages/engine/src/pipeline/monetary.ts",
      "line": 42
    },
    {
      "order": 12,
      "name": "prices",
      "description": "tâtonnement with cost anchor",
      "moduleId": "packages/engine/src/pipeline/prices.ts",
      "summary": "Step 5 — prices. Tâtonnement with a cost anchor: excess demand pulls prices up, excess supply down, and prices also drift toward unit cost × markup — that second term is how a fuel tax works its way from the refinery through the trucking industry into bread.",
      "stateAreas": [
        "flows",
        "gov",
        "io",
        "ledger",
        "market",
        "sectors"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "prices",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/prices.ts",
          "line": 29
        }
      ],
      "path": "packages/engine/src/pipeline/prices.ts",
      "line": 29
    },
    {
      "order": 13,
      "name": "labor",
      "description": "employment, wages, capital accumulation",
      "moduleId": "packages/engine/src/pipeline/labor.ts",
      "summary": "Step 6 — labor & capital. Employment chases demanded output with friction; wages respond to labor-market tightness plus expected inflation. Investment goods bought this tick become capital, allocated where utilization is pressing against the ceiling.",
      "stateAreas": [
        "external",
        "flows",
        "gov",
        "institutions",
        "ledger",
        "market",
        "sectors",
        "tech"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts"
      ],
      "exports": [
        {
          "name": "labor",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/labor.ts",
          "line": 38
        }
      ],
      "path": "packages/engine/src/pipeline/labor.ts",
      "line": 38
    },
    {
      "order": 14,
      "name": "cohorts",
      "description": "incomes, savings, approval drifts toward experienced truth",
      "moduleId": "packages/engine/src/pipeline/cohorts.ts",
      "summary": "Step 7 — cohorts. Incomes land, savings absorb the difference, and approval drifts toward *experienced* conditions: real income growth (loss-averse), own-basket inflation, joblessness, and queues for goods that never arrived. Whatever the statistics office printed, the bread l…",
      "stateAreas": [
        "cohorts",
        "demography",
        "flows",
        "gov",
        "ledger",
        "market",
        "meta",
        "politics",
        "score",
        "sectors"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "cohorts",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/cohorts.ts",
          "line": 50
        }
      ],
      "path": "packages/engine/src/pipeline/cohorts.ts",
      "line": 50
    },
    {
      "order": 15,
      "name": "institutions",
      "description": "societal power, the veto players, revolutionary pressure — schema v11",
      "moduleId": "packages/engine/src/pipeline/institutions.ts",
      "summary": "Step 8 — institutions and the Narrow Corridor. The half of the game that isn't the economy.",
      "stateAreas": [
        "cohorts",
        "institutions",
        "meta",
        "params",
        "politics",
        "score",
        "stats"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "franchiseOf",
          "kind": "function",
          "path": "packages/engine/src/pipeline/institutions.ts",
          "line": 138
        },
        {
          "name": "initialInstitutions",
          "kind": "function",
          "path": "packages/engine/src/pipeline/institutions.ts",
          "line": 324
        },
        {
          "name": "institutions",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/institutions.ts",
          "line": 362
        }
      ],
      "path": "packages/engine/src/pipeline/institutions.ts",
      "line": 362
    },
    {
      "order": 16,
      "name": "statistics",
      "description": "the office measures, publishes, revises — schema v3",
      "moduleId": "packages/engine/src/pipeline/statistics.ts",
      "summary": "Step 8 — statistics. The office measures the quarter, files the worksheet, and releases whatever falls due: first prints after a lag, revisions at +2 and +5 quarters. Noise draws come from `obs:*` substreams keyed by (indicator, measured quarter, revision) — orthogonal to the…",
      "stateAreas": [
        "meta",
        "stats"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/conditions.ts",
        "packages/engine/src/humanDevelopment.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/pipeline/indicatorSpecs.ts",
        "packages/engine/src/pipeline/industrySurvey.ts",
        "packages/engine/src/pipeline/labourMarket.ts",
        "packages/engine/src/pipeline/labourSurvey.ts",
        "packages/engine/src/pipeline/measurement.ts",
        "packages/engine/src/pipeline/wealth.ts",
        "packages/engine/src/pipeline/wealthSurvey.ts",
        "packages/engine/src/rng/rng.ts",
        "packages/engine/src/state/accounts.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "humanDevelopmentPrintsDue",
          "kind": "function",
          "path": "packages/engine/src/pipeline/statistics.ts",
          "line": 322
        },
        {
          "name": "statistics",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/statistics.ts",
          "line": 449
        }
      ],
      "path": "packages/engine/src/pipeline/statistics.ts",
      "line": 449
    },
    {
      "order": 17,
      "name": "politics",
      "description": "PC accrual from PUBLISHED numbers, elections, revolt and coup",
      "moduleId": "packages/engine/src/pipeline/politics.ts",
      "summary": "Step 10 — politics. Political capital accrues from enfranchisement-weighted approval; elections every 16 quarters are the forcing function. Salience (ADR-0003): the growth term reads the statistics office's CURRENT headline — credit is banked when the number prints, and a late…",
      "stateAreas": [
        "institutions",
        "meta",
        "politics",
        "stats"
      ],
      "dependencies": [
        "packages/engine/src/constants.ts",
        "packages/engine/src/events/file.ts",
        "packages/engine/src/math.ts",
        "packages/engine/src/pipeline/derive.ts",
        "packages/engine/src/state/schema.ts"
      ],
      "exports": [
        {
          "name": "electionThreshold",
          "kind": "function",
          "path": "packages/engine/src/pipeline/politics.ts",
          "line": 74
        },
        {
          "name": "politics",
          "kind": "constant",
          "path": "packages/engine/src/pipeline/politics.ts",
          "line": 78
        }
      ],
      "path": "packages/engine/src/pipeline/politics.ts",
      "line": 78
    }
  ],
  "seams": [
    {
      "id": "ordered-fold",
      "title": "One ordered, versioned tick",
      "summary": "Every subsystem receives the state left by the prior step. Reordering the fold changes the model and the save schema.",
      "locations": [
        {
          "path": "packages/engine/src/pipeline/pipeline.ts",
          "line": 36
        }
      ]
    },
    {
      "id": "fog-before-politics",
      "title": "The fog is causal",
      "summary": "Statistics creates published prints inside the engine immediately before politics, so political outcomes react to headlines rather than hidden truth.",
      "locations": [
        {
          "path": "packages/engine/src/pipeline/statistics.ts",
          "line": 450
        },
        {
          "path": "packages/engine/src/pipeline/politics.ts",
          "line": 79
        },
        {
          "path": "packages/observation/src/observe.ts",
          "line": 264
        }
      ]
    },
    {
      "id": "worker-boundary",
      "title": "True state stops at the worker",
      "summary": "The worker owns the engine state and posts the published projection. UI components cannot reach the simulation heap.",
      "locations": [
        {
          "path": "packages/ui/src/worker/sim.worker.ts",
          "line": 38
        },
        {
          "path": "packages/ui/src/worker/protocol.ts",
          "line": 1
        }
      ]
    },
    {
      "id": "action-price",
      "title": "Quote and charge share one price",
      "summary": "Political cost is calculated in one engine function and reused both when previewing a decision and when applying it.",
      "locations": [
        {
          "path": "packages/engine/src/actions/apply.ts",
          "line": 275
        },
        {
          "path": "packages/observation/src/observe.ts",
          "line": 11
        }
      ]
    },
    {
      "id": "rng-substreams",
      "title": "Randomness is isolated by subsystem",
      "summary": "Each step receives a seed, step-name, and tick substream, so a new draw in one subsystem does not shift another.",
      "locations": [
        {
          "path": "packages/engine/src/pipeline/pipeline.ts",
          "line": 9
        },
        {
          "path": "packages/engine/src/rng/rng.ts",
          "line": 96
        }
      ]
    }
  ]
} satisfies ArchitectureSnapshot
