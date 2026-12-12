# Terrarium — Technical Architecture

*How the code is actually arranged, as of schema 53. The short player-facing design is in
`game-description.md`; accepted structural rationale lives in `docs/adr/`.*

Country recipe and calibration workflow: `docs/country-scenarios.md`.

*This doc describes what exists. Where a decision had live alternatives and lasting
consequences, the reasoning lives in an ADR under `docs/adr/` rather than here — this file
says **what**, the ADRs say **why**.*

---

## 1. Repo Structure

Monorepo (pnpm workspaces). Dependency direction is law and is lint-enforced:

```
ui → observation → engine        (never the reverse)
tests → everything
```

```
terrarium/
├── tsconfig.base.json
├── eslint.config.js              # incl. import-boundary rules (§1.1)
├── vitest.config.ts              # test include + coverage floor over the pure core
│
├── packages/
│   ├── engine/                   # THE SIM. Pure TS. Zero DOM, zero React, zero I/O.
│   │   ├── src/
│   │   │   ├── index.ts          # public API: init, applyActions, step, replay, saves
│   │   │   ├── countries.ts      # curated + deterministic procedural country recipes
│   │   │   ├── constants.ts      # EVERY behavioral constant (ADR-0007)
│   │   │   ├── math.ts, hash.ts  # helpers; hashState for golden replays
│   │   │   ├── state/
│   │   │   │   ├── schema.ts     # all state interfaces + id lists + SCHEMA_VERSION
│   │   │   │   ├── validate.ts   # invariant checks
│   │   │   │   ├── openingDemography.ts # opening population and workforce
│   │   │   │   └── init.ts       # country generation; self-calibrating opening budget
│   │   │   ├── pipeline/         # one file per step, in TICK_ORDER (§4)
│   │   │   │   ├── pipeline.ts   # the ordered fold; TICK_ORDER lives here
│   │   │   │   ├── shocks.ts demography.ts technology.ts world.ts finance.ts
│   │   │   │   ├── foreignInvestment.ts production.ts environment.ts trade.ts fiscal.ts
│   │   │   │   ├── monetary.ts prices.ts
│   │   │   │   ├── labor.ts cohorts.ts statistics.ts politics.ts
│   │   │   │   ├── derive.ts     # pure read-models over state (no step owns them)
│   │   │   │   ├── derived/      # household and governance calculations behind derive.ts
│   │   │   │   └── funding.ts    # short/long funding, on state AND scalars (ADR-0047)
│   │   │   ├── events/           # the wire (ADR-0031): a step names an event, this words it
│   │   │   │   ├── ids.ts        # EVENT_IDS / DESK_IDS — a leaf, so schema.ts can type NewsItem
│   │   │   │   ├── catalogue.ts  # every dispatch's copy, per press era. The only authored prose
│   │   │   │   ├── eras.ts       # the century's six presses and their mastheads
│   │   │   │   ├── file.ts       # an id → the NewsItem, drawn on obs:news:* substreams
│   │   │   │   ├── rules.ts      # declarative condition and milestone catalogue
│   │   │   │   └── conditions.ts # desk machinery: budget, cooldown and filing
│   │   │   ├── actions/          # action types, dials, pricing, application and dispatches
│   │   │   └── rng/rng.ts        # seeded PRNG + substream derivation (§6)
│   │   └── package.json          # no dependencies, by rule
│   │
│   ├── observation/              # PRESENTATION of the prints. Not measurement (ADR-0003).
│   │   ├── src/
│   │   │   ├── observe.ts        # projects TrueState → PublishedState
│   │   │   └── published.ts      # PublishedState types — the ONLY types ui may import
│   │   └── package.json
│   │
│   ├── ui/                       # React app. See the terrarium-ui skill for the spec.
│   │   ├── src/
│   │   │   ├── worker/           # the ONLY engine host (ADR-0004)
│   │   │   │   ├── sim.worker.ts # owns TrueState; emits PublishedState only
│   │   │   │   └── protocol.ts   # worker message types — the single shared contract
│   │   │   ├── store/            # zustand game store + IndexedDB persistence
│   │   │   ├── panels/           # header, rail, news wire, ledger, overlays
│   │   │   ├── components/       # gauges, tiles, ink charts, labels
│   │   │   ├── manual.ts         # handbook and search, with generated sections in manual/
│   │   │   ├── wallPlan.ts       # the height budget (pure, tested)
│   │   │   ├── newspaper.ts      # editions, page bands, the archive (pure, tested) — ADR-0031
│   │   │   ├── domains.ts        # FIXED per-indicator dial faces (ADR-0006)
│   │   │   ├── shares.ts         # pie / stacked-band geometry (pure, tested)
│   │   │   ├── maturity.ts       # diegetic per-instrument visual maturity
│   │   │   ├── atlas.ts          # the engine atlas over the scan (pure, tested) — ADR-0039
│   │   │   └── devScenario.ts    # dev-console scenarios (pure, tested) — ADR-0010
│   │   └── package.json
│   │
│   ├── runner/                   # headless batch + long-horizon stability CLIs (Node)
│   │   └── src/                  # run · policies · batch · stability analysis/reporting
│   │
│   ├── fixtures/                 # shared test data
│   │   ├── countries/standard.ts # parameter vectors
│   │   └── scripts/scripts.ts    # named action scripts ("passive", "fuelTaxAtQ8", …)
│   │
│   └── architecture-visualizer/  # the SCANNER behind the in-game atlas (ADR-0039)
│       ├── scripts/analyze.ts    # TS AST scan: modules, imports, exports, TICK_ORDER
│       ├── scripts/generate.ts   # writes the snapshot; `--check` fails if it has drifted
│       └── src/                  # model.ts (shapes) + the checked-in generated snapshot
│
├── tests/
│   ├── unit/                     # pure-function tests (rng, leontief, hash, actions)
│   ├── golden/                   # exact replay tests (§7.1)
│   ├── properties/               # statistical claims across seeds (§7.2)
│   ├── contract/                 # the UI↔engine data boundary (§1.1)
│   ├── tools/                    # scanner, source budgets, lint and study contracts
│   ├── visual/                   # Playwright specs and shared game setup
│   └── ui/                       # pure UI modules — NOT rendered components (§7.4)
│
└── tools/
    ├── bless.ts                  # re-bless golden snapshots after intentional changes
    ├── diff-state.ts             # show which variables moved between two states
    ├── golden-cases.ts           # the golden case table
    ├── replay-save.ts            # replay and analyse a played game
    ├── lint/                     # import boundaries and shared module budgets
    └── studies/                  # balance experiments, indicator ranges and HDI analysis
```

### 1.1 Boundary enforcement

The dependency direction is enforced at two independent levels, because either alone leaks.

**At the import boundary** (`eslint.config.js`):

- `engine` has **no dependencies**. React, other `@terrarium/*` packages, and `console` are
  banned inside it.
- `Math.random` and `Date.now` are banned **repo-wide** — all randomness comes from the
  seeded RNG (§6), and the sim never reads a wall clock.
- `ui` may not import `engine/src/state/*` at all, and may not import the engine's
  state-running functions (`init` / `step` / `replay` / `applyActions` / `runTick`) outside
  `ui/src/worker/**`. Components may import constants and action/save *types*.
- Even the worker uses the engine's public API, not its state internals.
- `observation` is presentation-only (ADR-0003), and the block says so mechanically. Its
  imports are the engine's resolving rule with one allowed bare specifier: `@terrarium/engine`
  is the only dependency and the only spelling of it, so a relative path into `engine/src` (an
  import of a module the engine never published) or into `ui` is refused however it is spelt,
  and so is a dynamic `import()`. It never draws — `rngFor` and every exported helper that
  calls it, `fileDispatch` above all — and never runs the engine (the runner functions and the
  exported `PipelineStep` objects alike). It reads no environment: the engine's `no-undef`
  allowlist, with `structuredClone` as the one host API let through, so a clock is refused by
  name without a list of clocks. A bare numeric coefficient is refused by the engine's own
  `no-magic-numbers` list. The UI's
  `engine/src/state/*` ban does not apply here in its own terms — observation is the one
  package that legitimately projects *from* `TrueState` — but the public-entry rule bars the
  same paths for a different reason.
- `@terrarium/architecture-visualizer` is the one workspace package `ui` may import that is not
  on the `ui → observation → engine` spine. It is a data package — a scan of the repository —
  so it carries no engine types and no state; see ADR-0039.
- **No value-level import cycles**, anywhere in the repository (`import-x/no-cycle`). Type-only
  edges are exempt — a step reading its `StepFn` from `pipeline.ts` is fine. A type re-export
  on a cycle must be a bare `export type { X }`, not `export type { X } from`; see ADR-0042.

**At the data boundary** (`tests/contract/published-state.test.ts`): a lint rule stops you
importing a true-state *type*, but not from posting a true-state *value* through a
structurally-compatible channel. The contract test asserts what actually crosses the wire.

If the UI can't name the type of a true value, it can't accidentally render it — and if it
somehow obtains one anyway, the contract test fails.

---

## 2. Core API

The live engine is three functions; country recipes materialize their immutable input:

```ts
export function init(params: CountryParams, seed: Seed, rules?: GameMode | Partial<GameRules>, appointedAt?: Qtr, turbulence?: Turbulence): TrueState
export function applyActions(s: TrueState, actions: Action[]): TrueState
export function step(s: TrueState): TrueState          // one quarter
export function createCountryParams(id: CountryScenarioId, seed: Seed): CountryParams
export function generateCountryParams(seed: Seed, options?): CountryParams
export function runInterregnum(params, seed, rules, appointedAt, turbulence): { state, actionLog }
```

All pure. A game is:

```ts
let s = init(params, seed, rules, appointedAt, turbulence)
for (const turn of actionLog) s = step(applyActions(s, turn.actions))
```

The save file is literally `{version, params, seed, rules, appointedAt, turbulence, actionLog, tick}`
— state is *derived*, never stored (ADR-0001). `rules`, `appointedAt` and `turbulence` are
immutable for the run, and all three are replay inputs for the same reason: the same country,
seed and log produce a different century without them. `replay(save, untilTick?)` reconstructs any point in the run; pre-v27 saves
carry a `mode` scalar instead of `rules` (ADR-0015/0020) and pre-v28 saves omit `appointedAt`,
which means 1946 (ADR-0021); pre-v48 saves omit `turbulence`, which means the ordinary world
(ADR-0046).

`runInterregnum` is the fourth function, and it is only `init` plus that loop: on a later
appointment a caretaker administration governs the quarters before the player arrives, and it
returns both the state handed over and the orders that produced it, which the save then carries
in its own `actionLog`.

---

## 3. State Schema

One root object. Plain data — no classes, no methods — so it's structured-clone-able across
the worker boundary, hashable, and diffable. `schema.ts` is the authority; this is the shape:

```ts
interface TrueState {
  meta: { schemaVersion; engineVersion; tick: Qtr; seed: Seed; rules: GameRules; appointedAt: Qtr; turbulence: Turbulence }
  params: CountryParams        // immutable after init
  demography: DemographyState  // age pyramid + slow workforce-skills stock
  tech: TechState              // global frontier + domestic attainment; research moves both
  finance: FinanceState        // credit, asset prices, bank capital
  cohorts: Cohort[]            // 5
  sectors: Sector[]            // 5: agri, manuf, energy, services, transport
  io: IOTable                  // Leontief coefficients
  market: MarketState
  gov: GovernmentState         // dials, migration ceiling, spending rules, capacities, books
  external: ExternalState      // partners, prices, reserves, the FX market, foreign-owned capital
  politics: PoliticalState
  ledger: FragilityLedger
  stats: StatsOffice           // prints, revisions, industry + labour + household surveys — the fog's own state
  score: { discountedWelfare; discountWeight }   // accumulated as the run happens
}
```

Id lists are exported as `const` tuples — in `state/` (mostly `schema.ts`; the labour survey's
in `state/labour.ts`) and, for the wire, in `events/ids.ts` — so downstream tables typed as total
`Record<Id, …>` **fail the build** until a new id is handled:

`SECTOR_IDS` · `COHORT_IDS` · `CAPACITY_IDS` (tax, statistical, administrative, education) ·
`INDICATOR_IDS` · `INDUSTRY_TABLE_IDS` · `LABOUR_CLASS_IDS` · `REVENUE_SOURCE_IDS` · `OUTLAY_IDS` ·
`SPENDING_PROGRAM_IDS` · `AGE_BANDS` · `PARTNER_IDS`

**Schema rules:**

1. Everything derivable is either not stored or explicitly marked cached; `validate.ts`
   recomputes and asserts.
2. Any shape change bumps `SCHEMA_VERSION` **and** gets an entry in `docs/metrics-changelog.md`
   — that file is the engine's inputs/outputs contract over time.
3. Reordering pipeline steps is a schema-version event too (§4), not just a shape change.

### 3.1 PublishedState (what the UI sees)

```ts
interface PublishedState {
  tick: Qtr
  appointedAt: Qtr            // the quarter the player took office (0 = the 1946 posting)
  country: string
  rules: GameRules            // exact immutable safeties chosen at the posting
  indicators: Partial<Record<IndicatorId, IndicatorSeries>>  // only FUNDED ones appear,
                                   // unless rules.fullInstrumentation fits them all
  industry: IndustryPoint[]        // the industrial census: value added and employment by
                                   // sector, fogged. A VECTOR release, not an indicator (§3.2)
  labour: LabourMarketPoint[]      // joblessness + underemployment by occupational class,
                                   // fogged independently from the underuse headline (§3.2)
  wealth: WealthPrint[]             // asset-and-liability survey, including signed net positions
  households: HouseholdIncomePoint[] // household quintiles + poverty gap, fogged (§3.2)
  dials: DialState                 // you always know your own settings
  spendingRules: SpendingRules     // fixed, CPI-indexed, or official-GDP-share
  policy: PolicyPoint[]            // …and what they were every quarter before now
  revenue: RevenueSplit            // the treasury keeps exact books on itself
  outlays: OutlaySplit
  news: NewsItem[]                 // the wire, as a newspaper (ADR-0031) — how the fog stays
                                   // playable. Each item names its `event` and `desk` and
                                   // carries a headline, a standfirst and the masthead that
                                   // filed it. It never contains a figure, on purpose.
  reportCard?: ReportCard          // only once the run is over — no mid-run truth leak
}
```

A point in an `IndicatorSeries` is a `StatPrint` — the figure *exactly as released*, carrying
`forQtr`, `publishedAt`, `value`, `revision`, and the error band the office confessed.
The `human_development` print additionally carries its normalized `health`, `skills`, and
`income` components. It is constructed from aligned official releases in the statistics step,
not from hidden state and not by a second observation draw (ADR-0033).

### 3.2 Not every fogged output is an indicator

The cabinet's `capacityBuilding` register is also exact: each voted ministry programme carries
its target, quarters remaining, planned capacity delivery per quarter and cash payment per
quarter. These are commitments on the government's own orders, not a survey of GDP. The UI sums
them before quoting another programme so a large revenue-based bid cannot buy capacity that
fiscal would clamp away. The worker still validates the engine's administration ceiling.

`industry`, `labour`, and `households` are the vector exceptions. The industrial census publishes a
**vector** — two tables (`INDUSTRY_TABLE_IDS`: `valueAdded`, `employment`) over `SECTOR_IDS` —
on the office's ordinary clock: the same funding gate (`INDUSTRY_CENSUS_FUNDED_AT`), the same
capacity-dependent lag, the same three revisions, the same `noiseScale`. What it does not have
is a dial face, because it could not have an honest one: five sectors × two tables is ten
instruments against the wall's remaining headroom, and a fixed face (ADR-0006) cannot serve
countries that open anywhere between 5% and 60% agricultural.

Two properties follow and both are load-bearing:

- **Each figure is drawn independently**, with noise *relative* to it, so the published parts do
  not sum to the published GDP — the same confession the expenditure accounts make. The
  worksheet behind them does sum exactly: `sectorValueAdded` is `output × (1 − Σᵢ coeff[i][j])`,
  the arithmetic `production` already runs for the headline, at **base** prices.
- **One band per table**, because the two are surveyed to different accuracy. `errorBand` is a
  `Record<IndustryTableId, number>` read from the same constant that draws the noise, in the same
  loop iteration, so the quote and the wobble cannot become two accounts of the same survey.

The occupational labour survey reuses that shape at a **0.45** gate. It publishes `jobless` and
`underemployed` over rural workers, urban workers and professionals, with each cell drawn from its
own `obs:labour:*` substream. The scalar `labour_underuse` instrument is measured independently as
open joblessness plus lower-rung employment, so the fogged rows do not sum back to its fogged
headline. An unfunded survey is an empty array, never a vector of zeroes.

Reach for this shape when what you want to publish is a *composition or breakdown* rather than a number.

---

## 4. Pipeline

Each subsystem is a step. The tick is an ordered fold, and each step gets its own RNG
substream keyed by its own name:

```ts
export function runTick(state: TrueState): TrueState {
  let s = state
  for (const step of TICK_ORDER) s = step.run(s, rngFor(s.meta.seed, step.name, s.meta.tick))
  s = resolveSpendingRules(s) // prepare next quarter from releases now on the desk
  return { ...s, meta: { ...s.meta, tick: s.meta.tick + 1 } }
}
```

`TICK_ORDER` (`pipeline/pipeline.ts`) — the comment on each line names the schema version that
introduced it:

| # | step | what it does |
|---|------|--------------|
| 1 | `shocks` | the crisis clock: ruptures land before anyone works |
| 2 | `demography` | births, deaths and migration move the pyramid; cohort sizes and workforce skills derive from it |
| 3 | `technology` | the frontier advances; attainment chases it; research splits by position |
| 4 | `world` | partner cycles set export demand and world prices |
| 5 | `finance` | credit, asset prices, banking crises — the fragility clock |
| 6 | `foreignInvestment` | attracts inward productive capital; prices foreign ownership |
| 7 | `production` | output given prices, capital, labor, I/O table |
| 8 | `environment` | emissions from that output; the burden damages elsewhere, through mortality and drought (ADR-0028) |
| 9 | `trade` | books the balance of payments; the FX market clears it at a price |
| 10 | `fiscal` | capacity-gated collection; spending with leakage; every balance leaves with a destination |
| 11 | `monetary` | expectations adapt; printing feeds them |
| 12 | `prices` | tâtonnement with cost anchor |
| 13 | `labor` | employment, wages, capital and foreign-owned stock accumulation |
| 14 | `cohorts` | domestic incomes, savings, approval drifts toward experienced truth |
| 15 | `institutions` | societal power, veto players, and revolutionary pressure |
| 16 | `statistics` | the office measures, publishes, revises — **the fog is made here** |
| 17 | `politics` | PC accrual from PUBLISHED numbers, elections, revolt, and coup |

**Rules:**

- Order is explicit and **versioned** — reordering changes results, so it's a schema-version
  event (ADR-0005).
- Steps communicate only through state. No side channels, no step-to-step calls.
- Recurring spending rules resolve after the fold, preparing the dials the next quarter reads.
  CPI rules consume new first-release `inflation` prints once; GDP-share rules consume the latest
  published nominal level carried by `gdp_growth`. Neither reads the hidden live denominator, and
  this preparation does not add or reorder a pipeline step.
- `statistics` runs *before* `politics` on purpose: politics reads the published headline, not
  the truth. That ordering is the whole point of ADR-0003.
- Adding a feature = adding a step (or a field a step reads), not edits scattered across five
  files.
- Immutability: return a new state, never mutate the input.

Migration is a relative outside-option flow (ADR-0022), not an authored population target.
Domestic mean log consumption progress is compared with a frontier-linked alternative and the
current labor-market gap. `immigrationLimit` clips attractive-country arrivals as an annual share
of population; it never clips emigration. The realized flow moves young-adult age bands, is
published through the statistical fog as `net_migration`, and later in the same tick changes bloc
favor and high-inflow unrest in `institutions`.

Technology is deliberately a gap rather than a tree (ADR-0012). The historical world frontier
advances without player input. `spending.research` becomes effective only after administrative
delivery and skilled staffing, then accumulates into a decaying research stock rather than
becoming technique the same quarter (ADR-0013) — so a programme coasts through a bad budget year
and takes years to strangle. Behind the frontier it raises the existing catch-up rate; near it
the same budget funds original work, which lands as a stochastic breakthrough rather than a drip,
and which the incumbents can veto exactly as they veto absorption. The split is derived
per sector, so one economy can imitate in the fields and invent in the machine shops.

The player sees two fogged instruments and never the frontier, sector attainment, or TFP:
`technology_attainment` (the ratio — are we catching up?) and `productivity` (the level — output
per worker against our own 1946). Two are needed because the ratio saturates: research pushes the
frontier it is measured against, so the better the programme the quieter its own dial goes.

Human capital is a slow stock carried by the workforce, not another name for school capacity
(ADR-0023). `gov.capacity.education` is the Layer-2 institution the cabinet builds;
`demography.humanCapital` closes one percent of the gap to it each quarter. Technology absorption,
research staffing, fertility and societal power all read the stock, so a two-year school project
does not educate a country on the construction schedule. The player sees only the lagged, fogged
`human_capital` / **Workforce skills** instrument; the exact stock remains engine truth.

The Terrarium Human Development Index is the geometric mean of three normalized published
returns: period life expectancy, workforce skills, and annual real GDP per head. The first keeps
UNDP's 20–85-year goalposts; skills use their existing 0–1 stock; income uses fixed 2.5–200 engine
units on a logarithmic scale. It joins only prints with the same quarter and revision, carries no
independent noise, and is explicitly a proxy rather than literal UNDP HDI (ADR-0033).

Foreign direct investment is an owned capital stock, not another name for openness (ADR-0018).
Small-country scale and external access set the structural FDI/GDP draw; the mean of sector
frontier gaps supplies composition-invariant catch-up room. Current administration, after-tax
returns, export intensity, confidence, price stability, tariffs,
foreign activity and crises move it. Inflows join the ordinary investment order book and bring reserves in; imported
plant is gross capital formation but lands on the import bill instead of domestic demand. The
foreign-owned share of after-tax profits is remitted later, leaving reserves and never entering
domestic household income. Only the fogged `fdi_inflows` flow reaches the wall; ownership and
remittances remain engine truth.

The exchange rate is a price with a fundamental and it reverts to it (ADR-0034), the same shape
`finance` gives the asset price. The fundamental is PARITY — the nominal rate at which the country
would be exactly as competitive as it was in 1946 — tilted by the balance of payments the market
was not expecting and by the yield spread over the inherited policy rate. Reserves change only by
what the central bank transacts: its standing order (`fxIntervention`, the desk's only signed
dial) plus a one-sided top-up toward the cover the country inherited. Everything else in the
balance is financed by a market that clears at a price, which is why reserves stopped being the
residual of a permanent structural surplus and became a stock with a range. Both rails on the
order are physical: the bank cannot buy foreign exchange the country did not earn, and it cannot
sell reserves it does not hold — an order of the second kind that cannot be filled breaks the
currency and files a dispatch.

Finance separates short credit funding from five-year investment and valuation funding
(ADR-0047). `termStructure.ts` shares scalar pricing; `yields.ts` quotes four maturities
from observed policy history, duration premium, QE relief and public sovereign risk.
`bonds.ts` settles fixed-coupon contracts and prices early buybacks. The maturity dial
changes new borrowing/refinancing only. QE announcement and remaining duration holdings
mostly ease longer costs; the capital requirement still caps credit through bank equity.

The fragility ledger holds two adaptive annualized inflation forecasts (ADR-0044). Monetary
updates `consumerInflationExpectations` from last quarter's experienced household CPI; labor
uses it for wage bargains, so compensation follows experience gradually rather than indexing
to the current price spike. The existing nominal `inflationExpectations` adds fiscal printing
pressure, feeds price drift and enters real short/long funding. Printing therefore reaches
household bargains as it changes actual prices. Both
stocks remain hidden; no official survey or fixed central-bank target is implied.

The central-bank drawer opens with the desk's reading of its stance against the neutral rate
(ADR-0043, amended by ADR-0047) — the posted rate at which short credit funding reads
`NATURAL_REAL_RATE`, plus a separate estimate of longer real funding against its duration anchor.
The engine never publishes expectations or the funding spread; `ui/src/monetaryStance.ts`
estimates them from the office's prints and the treasury's books by calling the same scalar
functions `finance` and `production` read the truth through, so there is one formula and the
only gap between briefing and truth is the fog.

---

Central-bank holdings have an exact acquisition-cost book (ADR-0038), separate from
both FX reserves and the sovereign fund. Purchase orders use official GDP so an
exact transaction cannot disclose hidden output. Purchased lots mature after five years,
with separate principal runoff and declining duration exposure. Finance shows dealer curves,
central-bank stocks and purchases/runoff/FX fills; the ledger's Savings & Financing view
shows locked coupons, maturities, new borrowing and refinancing. Both reuse
`publicAssets.ts` and `PublicAssetBook` over exact published
records, which also appear in data exports. `state/accounts.ts` owns the self-account
projection; `state/finance.ts` owns the financial stock type and opening balances.

Productive capital and household savings are separate stocks, not a complete ownership
balance sheet. Booked real investment accumulates into sector capital after depreciation;
household savings accumulate nominal disposable income less consumption budgets and plus
bond redemptions. Savings support consumption but do not fund private investment directly.
Domestic profit and bondholder income use fixed allocation weights, with no household equity
or bond portfolio. The asset-valuation instrument is Tobin's q, not national wealth.
[Investigation 0024](investigations/0024-capital-stock-is-not-household-wealth.md) records
the accounting boundaries and the evidence for future wealth work.

## 5. Actions

```ts
type Action =
  | { kind: 'setDial'; path: DialPath; value: number }              // Layer 1
  | { kind: 'setSpendingRule'; programme; mode; value }             // Layer 1
  | { kind: 'investCapacity'; target: CapacityId; amount: Money }   // Layer 2
  | { kind: 'enact'; statute: StatuteId; level: number }            // the statute book

interface TurnActions { tick: Qtr; actions: Action[] }
type ActionLog = TurnActions[]
```

`applyAction` validates legality (PC affordability, dial bounds) and **rejects loudly**
(`IllegalActionError`) — an illegal action in a replay means a bug or a version mismatch,
never a silent skip.

`setSpendingRule` modes are `fixed` (nominal money/quarter), `indexed` (the current amount moves
once per new first-release official CPI print), and `gdpShare` (0..1 of the latest officially
published nominal GDP). Legacy `setDial` spending actions remain valid and mean `fixed`, so old
action logs replay without migration.

`enact` writes a rule rather than setting a number (ADR-0027). `level` indexes the statute's own
named ladder in `STATUTE_LEVELS`; rung 0 is "no statute". Three things distinguish it from a dial
and are the reason it is a separate register: it phases in over `STATUTE_PHASE_IN_QTRS` rather
than taking effect at once, repeal carries an entrenchment premium that rises with how long the
rule has stood, and **what reaches the economy is never the posted level**. `statuteForce(state,
id)` is posted strength × `statuteCompliance` × phase-in, and every step that reads a statute
reads that — reading `gov.statutes` directly is reading the announcement instead of the effect.
Compliance is derived from the civil service, the courts, and the effective power and anger of
every bloc that minds the rule, read off the same `STATUTE_STANCE` table that priced the
enactment. It is the third instance of a gap the engine already models twice, after capacity-gated
tax collection and leaky programme delivery.

---

## 6. RNG Discipline

The single biggest determinism footgun. Rules:

- One root seed. Every consumer derives a **named substream**: `rngFor(seed, stepName, tick)`.
- A step's draws are therefore isolated: adding a new step, or a draw inside an existing one,
  never shifts another step's sequence — golden tests for untouched systems keep passing.
- `normal()` is a centred, scaled sum of six ten-bit uniform components packed in two SFC32
  words, not a Box–Muller transform. It keeps the mean and variance its callers expect without
  `log` or `cos`, whose last bit can vary by CPU; its bounded ±4.24σ tail is the explicit trade
  recorded in ADR-0040.
- The fog draws from its own `obs:*` substream family, orthogonal to the economic RNG, so
  measurement noise is reproducible without perturbing the economy (ADR-0002).
- `Math.random` and `Date.now` are lint-banned repo-wide.

---

## 7. Test Layout

### 7.1 Golden replays (`tests/golden/`)

Case table in `tools/golden-cases.ts`; snapshots are state hashes plus key series. Runs in
milliseconds. `pnpm diff-state` shows exactly which variables moved and by how much, then
`pnpm bless` regenerates. **The diff review *is* the economics review** (ADR-0008).

### 7.2 Property suites (`tests/properties/`)

Statistical claims over many seeds. `fuel-tax.test.ts` and `subsidy.test.ts` are the
design's load-bearing mechanism claims. *If a change breaks them, the change is
wrong, not the test.* Standing invariants: no NaN/Infinity, prices within per-tick caps,
budget identity holds, replay determinism (run twice, hash-compare).

`future-stability.test.ts` is the long-horizon balance gate. It runs passive and
capacity-building governments through 2050 across every country recipe, truncates each
balance trajectory at deposition, and pins post-2000 inflation, real-growth, unemployment,
first-release wall prints, drought-response tails, survivor trend growth, and the number of
governments reaching 2050. Raw post-deposition failures remain visible to engine diagnostics,
but cannot be mislabeled as gameplay.

The same definitions power `pnpm stability`: four fixed eras, p01/p50/p99 quarterly tails,
and shock-conditioned peaks and reversals for droughts, fuel ruptures, banking crises, and
foreign-partner crises.
It also reports “quiet” true and wall tails after excluding each shock onset and the following
eight quarters. Those tails separate background late-economy instability from a transient
event response; a shock retune must improve the latter without worsening the former. Runner-only
driver rows decompose quiet GDP into output-per-worker and employment contributions beside TFP,
labor force, utilization, real wages, demand satisfaction, and final-demand components. The
population identity additionally splits aggregate growth into per-capita and population growth,
then per-capita growth into productivity, employment-rate, and labor-force-share contributions.
These diagnostics consume true state in the headless runner and never enter `PublishedState`.
Use `--policy passive|developmental|random|all` and `--country baseline|all|<recipe>` to narrow
a sweep. The opening comparison starts in 1956 because exact goldens own the first decade's
initialization convergence.

Bulk runners retain only what their report consumes. `runOne` still returns a detailed
trajectory and exact final-state hash by default; `pnpm batch` streams each trajectory into a
single aggregate row, while `pnpm stability` retains the detailed trajectories but skips the
unused final-state hashes. These are runner storage choices only — every path executes the same
engine ticks and policy actions.

The named `developmental` policy isolates the effect of repeatedly building all four state
capacities; it deliberately leaves the inherited fixed-cash programme rules alone and is not a
historical fiscal baseline. `pnpm debt-baselines -- --runs 200 --ticks 400` pairs it with
no-tax-capacity and GDP-share counterfactuals, reports when debt first reaches zero, and splits
revenue, standing programmes, capacity construction, interest, and the balance as shares of GDP.
It reduces each run to those fiscal readings immediately, so century sweeps do not retain a
thousand copies of the treasury's full statistical archive.

What happens once that debt is gone is `pnpm surplus` (ADR-0037). A surplus redeems debt, then
splits on `gov.dials.surplusPayout` between a rebate to income-tax payers and `gov.fund`, the
sovereign fund — which earns `FUND_YIELD` as its own revenue line and is spent before the
treasury borrows again. `gov.fund` and `gov.debt` are never both positive; the pair is one net
position, and `validate` asserts it. Before schema 44 a surplus arriving at a debt-free treasury
was assigned to nothing at all, which is 75.4 % of a passive century's tax take.

### 7.3 Contract (`tests/contract/`)

`published-state.test.ts` guards the data boundary described in §1.1.

### 7.3.1 Build output (`tests/ui/dev-build-strip.test.ts`)

Builds the app for production and greps the bundle for the dev console. The only test that
asserts on build output, because it is the only claim that is about the bundler (ADR-0010).

### 7.4 UI (`tests/ui/`)

Tests **pure modules, not rendered components**. jsdom has no layout engine, so a render test
passes happily while the wall clips every figure it publishes. What is covered:
`wall-plan` (the height budget against 1280×720), `gauge-domains` (re-measures a surveyed
century and rejects a face an instrument spends >2% of its life pegged against),
`revision-stamp` (the fog still bites, and doesn't bite everywhere), `shares` (chart geometry),
`atlas` (the scanned map is still of this repository — its pipeline against the engine's live
`TICK_ORDER`, its seams against files the scan found).

Layout is verified by the Playwright specs in `tests/visual/`. Their default viewport
is **1280×720**. The tests check for page scroll, clipped rack labels, tiles that overflow
their slots, instruments below the fold and console errors. They also compare screenshots of
the cabinet and overlays and check tablet and smaller-laptop layouts. Run it with
`pnpm test:visual`.

### 7.5 Coverage

`pnpm coverage` enforces an **80% floor** over the pure core (`engine` + `observation`). It is
a floor to prevent regression; raise it, never lower it to green a build. The UI is deliberately excluded: it's verified in the browser, not here.

---

## 8. Persistence (no backend)

- **Saves:** `{version: {engine, schema}, params, seed, rules, appointedAt, actionLog, tick}` in
  IndexedDB. A few KB per save regardless of run length, because state is derived (ADR-0001) —
  a later appointment adds only the caretaker's own orders to the log (about 30 turns by 2005).
- **Autosave** = append the turn's actions to the open save every tick. Crash recovery is free
  replay.
- **Save export/import** as a JSON blob — doubles as the bug-report format: a report is a save
  file plus "look at Q83."
- **Published-data export** as a separate, versioned JSON artifact. It carries the replay inputs
  as provenance, the current public desk, and normalized tables for every historical release and
  revision, industrial census, household-budget survey, treasury book, head count, policy record,
  wire item, and corridor point. It is assembled from `PublishedState`, never `TrueState`, so exporting during play cannot
  become a way around the statistical fog. The format lives in `observation/src/dataExport.ts` so
  future CLI or agent interfaces can consume the same contract rather than scraping the UI.
- Replay cost is negligible (~7ms for a 60-quarter run), so no state snapshots are needed.

---

## 9. Build & Tooling

- **pnpm** workspaces, **Vite** for the UI, **Vitest** everywhere, packages consumed directly
  as TS source via path aliases (no per-package build step).
- **TypeScript 7** (the native Go compiler) does the typechecking. `typescript-eslint` has no
  TS 7 support yet and hard-errors on it, so it gets the TS 6 API side-by-side: `typescript`
  is aliased to `@typescript/typescript6` and TS 7 rides as `@typescript/native` — which is
  what provides `tsc`. See ADR-0009; revisit when typescript-eslint ships TS 7 support.
- **Engine source has its own TypeScript project** with no ambient Node types. `pnpm typecheck`
  runs it before the root project, which still includes Node-using runner, tools and tests.
  Typed linting also selects the engine project. The lint import allowlist remains the boundary
  against cross-package imports; `types: []` only limits automatically included globals
  (ADR-0041).
- The UI app inherits `tsconfig.base.json` alongside the other projects. Shared checks include
  exact optional properties, bracket access for index signatures, consistent return paths
  and explicit overrides. Unreachable code and unused labels fail the build. The scanner
  and Vite config also enable `noUncheckedIndexedAccess`. The game and its test harness
  still assume in-bounds array indexing.
  Playwright specs have their own project in `tests/visual/` so browser probes get DOM
  types without adding browser globals to the root project or the engine.
- `pnpm lint` allows zero warnings. ESLint and the production module test share a 600-line
  default and per-file limits in `tools/lint/moduleLimits.ts` (ADR-0052). This includes
  comments and blank lines. The generated atlas is exempt from the length rule.
- Worker built as a module worker via Vite (`worker.format: 'es'`); `protocol.ts` is the
  single shared contract.
- **`__DEV_TOOLS__`** (defined in `vite.config.ts` from the vite command) gates anything that
  must never reach a player — currently the dev console. Do **not** use `import.meta.env.DEV`
  for this: it derives from ambient `NODE_ENV`, so `NODE_ENV=test pnpm build` produces a
  bundle with the dev code still in it. See ADR-0010.
- **The engine atlas is a checked-in scan** (ADR-0039). `packages/architecture-visualizer` walks
  the TypeScript AST and writes a snapshot; `packages/ui` imports it DYNAMICALLY, so 400KB of
  scanned repository becomes its own chunk that only a reader who opens the atlas pays for.
  `pnpm architecture:check` re-scans and fails if the checked-in copy has drifted, and
  `tests/ui/atlas.test.ts` compares the scanned pipeline against the engine's live `TICK_ORDER`.
- **CI order:** typecheck → lint → architecture map → production build → coverage → a 200×120 random-policy batch
  (no NaN, no price explosions). Node 24.

### 9.1 Commands

| command | what it does |
|---------|--------------|
| `pnpm dev` | the UI dev server |
| `pnpm test` | the whole suite |
| `pnpm coverage` | suite + the 80% floor over the pure core |
| `pnpm diff-state` | what moved between two states — read before blessing |
| `pnpm bless` | re-bless golden snapshots after an intentional change |
| `pnpm ranges` | measure a surveyed century; the input to dial faces |
| `pnpm hdi-analysis` | measure the composite's range, component correlations and variance contributions |
| `pnpm country-fuzz -- --cases 100 --ticks 400 --profile draft --policy random` | checked, replayable country-space exploration |
| `pnpm stability -- --runs 120 --policy all --country all` | player-reachable macro tails through 2050 |
| `pnpm export-feedback -- --runs 40 --openness all` | paired foreign-demand and household-feedback counterfactuals |
| `pnpm export-share -- --runs 40 --ticks 160` | paired player-policy effects on export levels and final-expenditure share |
| `pnpm neutral-rate -- --runs 40 --ticks 160` | implied neutral-rate ranges and paired fixed-rate transmission |
| `pnpm capital-ownership -- --runs 12 --ticks 400` | productive-stock and savings reconciliation, foreign ownership, and isolated financing/valuation probes |
| `pnpm investment-delivery -- --runs 12 --ticks 400` | input feasibility, generous fixed-mix investment envelopes, paired spending paths and isolated capacity outages |
| `pnpm fdi -- --runs 20 --ticks 400` | the foreign-investment flow decomposed into its factors, then the marginal and century value of every order that reaches one |
| `pnpm architecture:scan` | redraw the map of the repository the in-game atlas reads |
| `pnpm architecture:check` | fail if that map no longer describes the repository (CI runs this) |
| `pnpm batch -- --runs 1000 --ticks 120 --policy random` | balance sweep |

---

## 10. Where the design lives

- `game-description.md` — the short current pitch and player fantasy.
- `metrics-changelog.md` — the engine's inputs/outputs contract, updated on every
  `SCHEMA_VERSION` bump.
- `docs/adr/` — architectural decisions with their alternatives and consequences.
- `docs/investigations/` — open questions about the model, with the measurements that raised
  them. Evidence, not decisions.
- GitHub issues — proposed features and prioritizable future work.
- `docs/archive/` — superseded documents, kept for provenance. Do not cite them as current.
- `tuning-lessons.md` — calibration knowledge: the failure each constant's value prevents.
- `AGENTS.md` (root, `packages/engine/`, `packages/ui/`) — the always-true rules for agents, and
  `.agents/skills/` — the procedures. Each `CLAUDE.md` is an import of the `AGENTS.md` beside it.

### Wealth accounts (schema 53)

`pipeline/wealth.ts` consolidates household businesses, banks, government and foreign
claims; `pipeline/bondOwnership.ts` settles securities and `wealthSurvey.ts` publishes
the asset survey. `state/wealth.ts` owns their data shapes. The census denominator
for every per-person view comes from the same measured quarter. ADR-0051 records
ownership, valuation, monetary accommodation and the national consolidation identity.
