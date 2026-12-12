# Architecture Decision Records

Decisions that shaped the codebase, with the alternatives that were live at the time and the
consequences we're still living with. An ADR is written when a choice is **structural** (it
constrains what future code may do) and **had a real alternative** — not for every technique
that turned out to work.

Calibration lessons are not ADRs. Those live in `../tuning-lessons.md`, where they're read
alongside the constants they govern.

ADRs are immutable once accepted. If a decision is revisited, write a new ADR that supersedes
the old one and update the Status line of both.

| # | decision | status |
|---|----------|--------|
| [0001](0001-saves-are-replay-logs.md) | Saves are replay logs, not state snapshots | Accepted |
| [0002](0002-rng-substreams.md) | Randomness comes from substreams keyed by step name | Accepted |
| [0003](0003-measurement-lives-in-the-engine.md) | Measurement lives in the engine, not the observation package | Accepted |
| [0004](0004-worker-is-the-only-engine-host.md) | The worker is the only engine host | Accepted |
| [0005](0005-pipeline-order-is-versioned.md) | Pipeline step order is versioned | Accepted |
| [0006](0006-fixed-dial-faces.md) | Instrument dial faces are fixed, never derived from data | Accepted |
| [0007](0007-constants-in-one-file.md) | Every behavioral constant lives in one file | Accepted |
| [0008](0008-golden-replays-are-the-economics-review.md) | Golden replays are the economics review | Accepted |
| [0009](0009-typescript-7-side-by-side.md) | TypeScript 7 runs side-by-side with the TS 6 API | Accepted |
| [0010](0010-dev-console.md) | The dev console shows truth without weakening the boundary | Accepted |
| [0011](0011-countries-are-replayable-recipes.md) | Countries are replayable recipes, not alternate engines | Accepted |
| [0012](0012-technology-is-a-gap-not-a-tree.md) | Technology is a moving gap, not an unlock tree | Accepted |
| [0013](0013-invention-is-a-hazard-research-is-a-stock.md) | Invention is a hazard, research is a stock | Accepted |
| [0014](0014-sovereign-funding-pressure.md) | Sovereign funding pressure enters one common private rate | Partially superseded by 0047 |
| [0015](0015-game-modes-are-replay-inputs.md) | Game modes are replay inputs, not UI preferences | Superseded by 0020 |
| [0016](0016-a-chart-frames-a-dial-face.md) | A chart frames the dial face; only the dial obeys it | Superseded by 0025 |
| [0017](0017-finance-levers-reuse-existing-balance-sheets.md) | Finance levers reuse the existing rate and bank-capital channels | Partially superseded by 0047 |
| [0018](0018-fdi-is-owned-capital.md) | Foreign direct investment is owned capital, not an openness bonus | Accepted |
| [0019](0019-a-country-is-a-document.md) | A country is a document, and a study is what makes it a claim | Accepted |
| [0020](0020-the-rules-of-a-run-are-a-set.md) | The rules of a run are a set of independent safeties, not a ladder of modes | Accepted |
| [0021](0021-the-year-you-take-office.md) | The year you take office is a replay input, and the years before it are governed | Accepted |
| [0022](0022-migration-is-a-relative-outside-option.md) | Migration is a relative outside-option flow, not a population target | Accepted |
| [0023](0023-human-capital-is-not-school-capacity.md) | Human capital is a slow stock carried by people, not the school system itself | Accepted |
| [0024](0024-the-manual-is-generated-from-the-game.md) | The manual is generated from the game, not written beside it | Accepted |
| [0025](0025-charts-own-their-analytical-scale.md) | Charts own their analytical scale and shared range inspection | Accepted |
| [0026](0026-a-product-of-two-excesses-needs-a-phase-plot.md) | A product of two excesses is drawn as a phase plot, not two time charts | Accepted |
| [0027](0027-a-statute-is-a-posted-rule.md) | A statute is a posted rule; compliance is what the state can enforce | Accepted |
| [0028](0028-pollution-is-a-stock-that-damages-through-existing-channels.md) | Pollution is a stock the economy produces, and it damages through channels that already exist | Accepted |
| [0029](0029-poverty-is-a-fixed-real-line-over-the-household-survey.md) | Poverty is a fixed real line over the household survey | Accepted |
| [0030](0030-the-basket-is-calibrated-to-the-country-it-opens-in.md) | The consumption basket is calibrated to the country it opens in, and answers to income from there | Accepted |
| [0031](0031-an-event-is-a-name-the-catalogue-words.md) | An event is a name; the catalogue words it | Accepted |
| [0032](0032-schools-decide-who-can-be-a-professional.md) | Schools set the ceiling on the professional class; the shortage decides who crosses | Accepted |
| [0033](0033-human-development-is-a-published-proxy-composite.md) | Human development is a proxy composite of aligned published returns | Accepted |
| [0034](0034-the-exchange-rate-clears-a-market.md) | The exchange rate is a price that clears a market, and the cabinet can stand in it | Accepted; balance norm amended by 0050 |
| [0035](0035-staffing-is-rationed-against-who-exists.md) | The staffing table is a demand for skills; who fills a post is rationed against who exists | Accepted |
| [0036](0036-surplus-skill-bumps-joblessness-down.md) | Surplus skill bumps joblessness down; it does not change how many jobs exist | Accepted |
| [0037](0037-a-surplus-has-a-destination.md) | Every quarter's balance has a destination, and the cabinet chooses between two | Accepted |
| [0038](0038-central-bank-holdings-are-an-exact-book.md) | Central-bank holdings and transactions are exact books, separate from the sovereign fund | Partially superseded by 0047 |
| [0039](0039-the-atlas-is-a-scan-the-game-reads.md) | The atlas is a scan of the repository, and the game is the only thing that draws it | Accepted |
| [0040](0040-portable-normal-noise.md) | Normal noise is a portable sum of uniforms | Accepted |
| [0041](0041-engine-has-a-host-free-typecheck.md) | The engine has its own host-free typecheck | Accepted |
| [0042](0042-import-cycles-are-a-lint-rule.md) | Import cycles are a lint rule, not a scanner assertion | Accepted |
| [0043](0043-the-neutral-rate-is-estimated-downstream-of-the-fog.md) | The neutral rate is estimated downstream of the fog, by the desk | Partially superseded by 0047 |
| [0044](0044-wage-bargains-use-inflation-expectations.md) | Wage bargains use household inflation expectations | Accepted |
| [0045](0045-the-countryside-empties-toward-expected-income.md) | The countryside empties toward expected city income, not wage parity | Accepted |
| [0046](0046-the-world-has-a-turbulence-dial.md) | How often the world breaks is a replay input chosen at the posting | Accepted |
| [0047](0047-yields-price-duration-and-fixed-contracts.md) | Yields price duration; coupons are fixed contracts | Accepted; partially supersedes 0014, 0017, 0038, 0043 |
| [0048](0048-the-food-bill-pays-a-margin.md) | The food bill pays a margin, and the farm's share of it falls with income | Accepted |
| [0049](0049-trade-follows-markets-not-capacity.md) | Trade follows markets, not capacity: exports sell from a foothold the world grows, imports follow absorption | Accepted |
| [0050](0050-a-persistent-imbalance-stays-priced.md) | A persistent imbalance stays priced: the balance norm leaks back toward the inherited balance | Accepted; amends 0034 |
| [0051](0051-wealth-is-a-consolidated-balance-sheet.md) | Wealth is a consolidated balance sheet | Accepted |
| [0052](0052-source-file-limits.md) | Source file limits apply in the editor and CI | Accepted |
