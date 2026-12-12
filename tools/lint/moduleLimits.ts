/** Physical source lines, including comments. ESLint and the atlas contract
 * share these limits. A split keeps its smaller budget so it stays split.
 * Only the three central engine records exceed the default (ADR-0052). */
export const NEW_MODULE_LINE_CAP = 600

export const MODULE_LINE_BASELINE = {
  'packages/engine/src/actions/apply.ts': 553,
  // Single tuning ledger (ADR-0007).
  'packages/engine/src/constants.ts': 2109,
  'packages/engine/src/countries.ts': 565,
  // Every dispatch in each press era (ADR-0031).
  'packages/engine/src/events/catalogue.ts': 2202,
  'packages/engine/src/events/conditions.ts': 259,
  'packages/engine/src/index.ts': 406,
  'packages/engine/src/pipeline/derive.ts': 339,
  'packages/engine/src/pipeline/institutions.ts': 466,
  'packages/engine/src/pipeline/statistics.ts': 509,
  'packages/engine/src/state/init.ts': 564,
  // Versioned state contracts and canonical IDs.
  'packages/engine/src/state/schema.ts': 1411,
  'packages/runner/src/country-fuzz.ts': 506,
  'packages/runner/src/export-feedback.ts': 507,
  'packages/runner/src/run.ts': 417,
  'packages/runner/src/stability.ts': 599,
  'packages/ui/src/App.tsx': 327,
  'packages/ui/src/components/ui/TimeSeriesChart/TimeSeriesChart.tsx': 555,
  'packages/ui/src/countryDraft.ts': 440,
  'packages/ui/src/manual.ts': 388,
  'packages/ui/src/panels/CensusOverlay.tsx': 501,
  'packages/ui/src/panels/ControlRail.tsx': 357,
  'packages/ui/src/panels/CountrySelect.tsx': 583,
  'packages/ui/src/panels/FinanceOverlay.tsx': 383,
  'packages/ui/src/panels/PolicyOverlay.tsx': 418,
  'packages/ui/src/plot.ts': 433,
} as const satisfies Record<string, number>
