import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { createNodeResolver, importX } from 'eslint-plugin-import-x'
import { defineConfig, globalIgnores } from 'eslint/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { importsStayWithin } from './tools/lint/importsStayWithin.js'
import { MODULE_LINE_BASELINE, NEW_MODULE_LINE_CAP } from './tools/lint/moduleLimits.ts'

// Every extension TypeScript compiles. A matcher spelled `*.ts` skips an
// `.mts` beside it, and a file no block matches is not linted at all — so
// the engine gate below would simply not run on one.
const TS = '**/*.{ts,tsx,mts,cts}'
const UI_CODE = 'packages/ui/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'

const NO_IO = 'engine depends on nothing and reads no environment (§1.1) — relative imports only.'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const ENGINE_SRC = path.join(ROOT, 'packages/engine/src')
const OBSERVATION_SRC = path.join(ROOT, 'packages/observation/src')

const NO_CLOCK = 'The sim must be pure — no wall-clock reads. `new Date(value)` is arithmetic and is fine.'

// The constructor forms no-restricted-properties cannot see. `Date()` called
// as a function ignores its arguments and returns the current time, so every
// call is the clock; only `new Date(value)` is arithmetic. Hoisted because the
// engine and observation both ban them, and flat config REPLACES a rule's
// options — a block that restated one selector would drop the other.
const CLOCK_SYNTAX = [
  { selector: "NewExpression[callee.name='Date'][arguments.length=0]", message: NO_CLOCK },
  { selector: "CallExpression[callee.name='Date']", message: NO_CLOCK },
]

// Determinism (§1.1, §6). Hoisted because the engine block extends this list,
// and flat config REPLACES a rule's options rather than merging them — an
// engine-only `no-restricted-properties` that did not restate these would
// silently un-ban them in the package that most needs them banned.
const DETERMINISM_PROPERTIES = [
  {
    object: 'Math',
    property: 'random',
    message: 'Use the seeded RNG (packages/engine/src/rng) — Math.random breaks replay determinism.',
  },
  {
    object: 'Date',
    property: 'now',
    message: NO_CLOCK,
  },
]

// Every spelling of a path into the engine from the UI: the workspace alias
// (with or without a subpath) and any relative route into packages/engine.
// Gitignore-style groups do match a leading `../`, which is what the
// true-state ban has always relied on. Both engine bans below are stated
// over paths, never over a literal specifier, because `no-restricted-imports`
// `paths` matches the specifier text and any other route to the same module
// walks straight past it (#236).
const ENGINE_PATHS = ['@terrarium/engine', '@terrarium/engine/**', '**/engine', '**/engine/**']

// The functions that build or advance TrueState. Only the sim worker may
// call them (§1.1); everything else in the UI sees PublishedState. The
// singular `applyAction` is one order's worth of `applyActions` and returns
// the same altered state, so it is on the list — and so are the two
// exported `PipelineStep` objects, because a step's `.run(state, rng)` is
// one tick's worth of `step`. The manual hand-copies the tick order rather
// than import it for exactly this reason (ADR-0024).
const ENGINE_RUNNERS = [
  'init',
  'step',
  'replay',
  'applyAction',
  'applyActions',
  'runTick',
  'runInterregnum',
  'TICK_ORDER',
  'institutions',
]

// The engine's RNG primitive and every exported function that calls it on
// the caller's behalf. `fileDispatch` is the one that matters — it draws
// on `obs:news:*` to word a dispatch, i.e. it MAKES wire — and the three
// country generators draw on the country seed to author a recipe. A
// projection has no reason to do either. Re-derive with
// `grep -l 'rngFor(' packages/engine/src` against what index.ts exports.
const ENGINE_DRAWERS = [
  'rngFor',
  'fileDispatch',
  'generateParams',
  'generateCountryParams',
  'createCountryParams',
]

// The true-state internals no UI file may see, worker included. A function
// so the two blocks that state it cannot drift apart while carrying
// different messages.
const TRUE_STATE_BAN = (message) => ({
  group: ['@terrarium/engine/src/state/*', '**/engine/src/state/*'],
  message,
})

// Every behavioral constant lives in constants.ts, tune there, nowhere else
// (ADR-0007, #179). This does not flag a literal assigned to a named `const`
// — that IS the fix — only one used bare inside an expression. `ignore`
// covers structural uses ADR-0007 itself carves out: array indices, unit
// identities, and the odd sign flip. One object for the engine and the
// observation package, so the two lists cannot drift.
const MAGIC_NUMBER_OPTIONS = {
  // structural: identities, divide-by-zero epsilons, and the
  // calendar/rate unit conversions ADR-0007 names outright (quarters
  // per year, per-cent, per-mille)
  ignore: [0, 1, -1, 2, 1e-12, 1e-9, 1e-6, 4, 100, 400, 1000, 4000],
  ignoreArrayIndexes: true,
  ignoreEnums: true,
  ignoreReadonlyClassProperties: true,
  ignoreTypeIndexes: true,
}

export default defineConfig([
  globalIgnores(['**/dist', '**/node_modules', '**/coverage', 'playwright-report', 'test-results']),
  {
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
      reportUnusedInlineConfigs: 'error',
    },
    rules: {
      'array-callback-return': 'error',
      'no-duplicate-imports': ['error', { allowSeparateTypeImports: true }],
      'no-promise-executor-return': 'error',
      'no-return-assign': 'error',
      'no-template-curly-in-string': 'error',
      'no-unmodified-loop-condition': 'error',
      'no-unreachable-loop': 'error',
      'no-useless-return': 'error',
      'prefer-object-spread': 'error',
      'eol-last': ['error', 'always'],
      'max-lines': ['error', NEW_MODULE_LINE_CAP],
    },
  },
  ...Object.entries(MODULE_LINE_BASELINE).map(([file, limit]) => ({
    files: [file],
    rules: { 'max-lines': ['error', limit] },
  })),
  {
    // This exact file is regenerated and verified by architecture:check.
    files: ['packages/architecture-visualizer/src/generated/architecture.ts'],
    rules: { 'max-lines': 'off' },
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: [TS],
    // The type-checked set, not `recommended` (#237): the store talks to the
    // worker over postMessage, and every rule that can see a dropped or
    // mis-awaited Promise needs the type checker. `projectService` hands each
    // file to the tsconfig that owns it, which is why every linted file has
    // to be in one — a file no project includes is a parse error here, not
    // a skipped file. The checker it resolves is the TS 6 API pinned as
    // `typescript` (ADR-0009), not the TS 7 `tsc` alias.
    extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: ROOT,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-confusing-void-expression': ['error', { ignoreArrowShorthand: true }],
      '@typescript-eslint/no-deprecated': 'error',
      '@typescript-eslint/no-dynamic-delete': 'error',
      '@typescript-eslint/no-misused-spread': 'error',
      '@typescript-eslint/no-non-null-asserted-optional-chain': 'error',
      '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'error',
      '@typescript-eslint/no-unnecessary-template-expression': 'error',
      '@typescript-eslint/no-unnecessary-type-arguments': 'error',
      '@typescript-eslint/no-unnecessary-type-conversion': 'error',
      '@typescript-eslint/no-unnecessary-type-parameters': 'error',
      '@typescript-eslint/only-throw-error': 'error',
      '@typescript-eslint/restrict-plus-operands': ['error', { allowNumberAndString: false }],
      '@typescript-eslint/use-unknown-in-catch-callback-variable': 'error',
      // What the type checker was wired in for. All four reported zero when
      // switched on — the async code was already right — so these hold a
      // line rather than clear a backlog, and they are spelled out so a
      // preset change cannot quietly drop one.
      '@typescript-eslint/await-thenable': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/require-await': 'error',
      // The rest of the type-checked set, cleared in code rather than
      // exempted (#238). `unbound-method` in particular is not disabled for
      // the store: its actions are typed as function properties, not method
      // signatures, which is what a zustand closure actually is.
      '@typescript-eslint/no-base-to-string': 'error',
      '@typescript-eslint/no-unsafe-argument': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/no-unsafe-call': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'error',
      '@typescript-eslint/no-unsafe-return': 'error',
      '@typescript-eslint/prefer-promise-reject-errors': 'error',
      '@typescript-eslint/unbound-method': 'error',
      // A `switch` over a protocol union gets the same check a total `Record`
      // over an id list already gets from the compiler (#244). Defaults on
      // purpose: a `default` arm does NOT count as covering a union, so the
      // next message id added to protocol.ts fails here rather than falling
      // through it.
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      // `x == null` stays legal: the null/undefined/0 distinction is
      // load-bearing (ui/src/finance.ts returns null, never 0, when unfunded).
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      // type-only imports stay marked as such (reinforces verbatimModuleSyntax)
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      // Determinism: all randomness must come from the seeded RNG (§6).
      'no-restricted-properties': ['error', ...DETERMINISM_PROPERTIES],
    },
  },
  {
    // No value-level import cycles (ADR-0042). Type-only edges are skipped by
    // the rule itself. Every setting here is load-bearing: the plugin's
    // defaults are JavaScript's, and with any one missing the rule does not
    // fail, it stops looking — each was proved by removing it against a
    // planted cycle. Known upstream bug: `export type { X } from './y'` is
    // read as a value edge (the export map checks `importKind`; the AST says
    // `exportKind`), so a type re-export on a cycle must be a bare
    // `export type { X }` beside an `import type`.
    files: [TS],
    plugins: { 'import-x': importX },
    settings: {
      // the export map refuses any extension it has not been told about
      'import-x/extensions': ['.ts', '.tsx', '.mts', '.cts', '.js', '.mjs', '.cjs'],
      // `ignoreExternal` calls anything outside the LINTED file's package
      // external — which @terrarium/engine is, seen from packages/ui, once
      // the pnpm symlink is realpathed. This is consulted first.
      'import-x/internal-regex': '^@terrarium/',
      // the resolver's extension list is also JavaScript's; the workspace
      // aliases go through each package's `exports`, symlinks followed, so
      // both spellings of a module land on the one path the walk compares
      'import-x/resolver-next': [
        createNodeResolver({ extensions: ['.ts', '.tsx', '.mts', '.cts', '.js', '.mjs', '.cjs', '.json'] }),
      ],
    },
    rules: {
      // `ignoreExternal` keeps the walk out of node_modules
      'import-x/no-cycle': ['error', { ignoreExternal: true }],
    },
  },
  {
    // engine is pure: no DOM, no React, no other packages, no I/O (§1.1)
    files: [`packages/engine/${TS}`],
    plugins: { boundary: { rules: { 'imports-stay-within': importsStayWithin } } },
    rules: {
      // a pure deterministic core has nothing to say to the console
      'no-console': 'error',
      // Engine-scoped: reading a clock is legitimate elsewhere — runner,
      // worker/trial.ts and every tools/studies/measure-*.ts time themselves.
      'no-restricted-properties': ['error', ...DETERMINISM_PROPERTIES],
      // "Reads no environment" as an allowlist rather than a list of names:
      // this block declares no `globals`, so the only identifiers the engine
      // may reach for are the language's own builtins. Node's ambient surface
      // (`process`, `Buffer`, `require`, `__dirname`), the web's (`fetch`,
      // `crypto`, `setTimeout`, `structuredClone`) and the clock
      // (`performance`, #249) are all simply undefined here, and the next
      // host API to ship is too. typescript-eslint turns this rule off
      // because the typechecker covers it. The engine's own tsconfig removes
      // ambient Node types; this lint gate also protects consumer projects
      // that check engine source with Node types. Never give this block
      // `globals`: flat config MERGES them, so one `globals.node` upstream
      // would quietly reopen the whole surface.
      'no-undef': ['error', { typeof: true }],
      // The one language builtin that is a door to all of the above.
      'no-restricted-globals': ['error', { name: 'globalThis', message: NO_IO }],
      'no-restricted-syntax': [
        'error',
        ...CLOCK_SYNTAX,
        // A dynamic import is a Promise a synchronous engine cannot await,
        // and it is invisible to the static-import rule below.
        { selector: 'ImportExpression', message: NO_IO },
        // `import.meta` is where the host tells a module where it lives —
        // url, dirname, resolve — and it is a MetaProperty, not an
        // identifier, so no-undef never sees it.
        { selector: "MetaProperty[meta.name='import']", message: NO_IO },
        // JSX compiles to an import of a runtime the file never writes down,
        // so the import rule cannot see it either.
        { selector: 'JSXElement, JSXFragment', message: NO_IO },
      ],
      'boundary/imports-stay-within': ['error', { root: ENGINE_SRC, message: NO_IO }],
    },
  },
  {
    files: [`packages/engine/src/${TS}`],
    plugins: { '@typescript-eslint': tseslint.plugin },
    rules: {
      '@typescript-eslint/no-magic-numbers': ['error', MAGIC_NUMBER_OPTIONS],
    },
  },
  {
    // Declarative catalogues, not tuning surfaces: each entry is authored
    // once, commented in place, and read exactly once. Naming every entry
    // into constants.ts would force a reader back and forth between two
    // files to understand one line, which is the opposite of ADR-0007's
    // point — it exists so a REUSED coefficient is findable, not so a
    // one-off catalog row is renamed.
    files: [
      'packages/engine/src/constants.ts',
      'packages/engine/src/countries.ts',
      'packages/engine/src/countryDocument.ts',
      'packages/engine/src/hash.ts',
      'packages/engine/src/interregnum.ts',
      'packages/engine/src/pipeline/indicatorSpecs.ts',
      'packages/engine/src/events/catalogue.ts',
      'packages/engine/src/events/eras.ts',
      'packages/engine/src/events/rules.ts',
      // xmur3/mulberry32: named, standard bit-mixing constants for a specific
      // published PRNG algorithm, not a tunable behavior of the simulation.
      'packages/engine/src/rng/rng.ts',
      // canonical schema contracts and id lists, not tuning knobs — a band
      // index tuple like WORKING_BANDS is already the named constant; its
      // own array elements are not a second thing to name.
      'packages/engine/src/state/schema.ts',
    ],
    rules: {
      '@typescript-eslint/no-magic-numbers': 'off',
    },
  },
  {
    // observation is presentation-only (ADR-0003): it projects TrueState into
    // PublishedState and owns the prints' labels and units. The fog is MADE in
    // the engine's statistics step because politics reads the published
    // headline, so measurement growing back in here — a coefficient, a draw,
    // a lag — would be a second statistical office the electorate never sees.
    // Nothing mechanical defended that before this block (#239).
    files: [`packages/observation/${TS}`],
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      boundary: { rules: { 'imports-stay-within': importsStayWithin } },
    },
    languageOptions: {
      // The engine's "reads no environment" allowlist (see its block) with
      // ONE host API let through: `structuredClone` is how the projection
      // hands the desk copies rather than the office's own archive, and it
      // is deterministic. Every other host surface — `process`, `performance`,
      // `console`, `fetch`, the next one to ship — stays undefined here, so a
      // clock that is not `Date` is refused by name without a list of clocks.
      globals: { structuredClone: 'readonly' },
    },
    rules: {
      'no-undef': ['error', { typeof: true }],
      'no-restricted-globals': ['error', { name: 'globalThis', message: 'observation reads no environment (§1.1).' }],
      // A bare coefficient in a projection is close to the definition of
      // measurement logic. Same ignore list as the engine; the one hit when
      // this landed was a legitimacy grade cut, now in constants.ts.
      '@typescript-eslint/no-magic-numbers': ['error', MAGIC_NUMBER_OPTIONS],
      // A projection of one state at one tick has no clock to read, and the
      // data export promises the same run at the same tick files the same
      // artifact.
      'no-restricted-syntax': [
        'error',
        ...CLOCK_SYNTAX,
        // `no-restricted-imports` and the boundary rule below both see only
        // static declarations; a dynamic `import()` walks past every ban.
        {
          selector: 'ImportExpression',
          message: 'observation is a synchronous projection — no dynamic imports.',
        },
      ],
      // `ui → observation → engine`, never the reverse (§1.1), stated as
      // the package.json reads: the engine is the one dependency, and the
      // only spelling of it is the alias. Resolved, not pattern-matched, so
      // `../../engine/./src/x` is refused like `../../engine/src/x`. This
      // is what closes the UI direction too — `@terrarium/ui` is not on the
      // list and a relative route into packages/ui leaves this root.
      // The UI's true-state ban does not apply here in its own terms:
      // observation is the one package that legitimately projects FROM
      // TrueState, and the type comes from `@terrarium/engine`. What it may
      // not do is path past the engine's index — a relative route into
      // engine/src imports a module the engine never published, which is
      // how `treasuryFinancing` was being read straight out of
      // state/accounts before #239.
      'boundary/imports-stay-within': [
        'error',
        {
          root: OBSERVATION_SRC,
          allow: ['@terrarium/engine'],
          message:
            'observation depends on @terrarium/engine and nothing else, and reads it only through that alias — a path into engine/src imports a module the engine never published; export it from engine/src/index.ts (§1.1).',
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              // A projection that draws is measurement: a second draw over
              // the truth is a back door around the fog (ADR-0033). A
              // namespace import or `export *` is refused by the same rule.
              group: ENGINE_PATHS,
              importNames: ENGINE_DRAWERS,
              message: 'observation projects the prints the office already made; it never draws (ADR-0003).',
            },
            {
              // The projection is handed a state; it never advances one.
              group: ENGINE_PATHS,
              importNames: ENGINE_RUNNERS,
              message: 'Only packages/ui/src/worker may run the engine (ADR-0004).',
            },
          ],
        },
      ],
    },
  },
  {
    // `import.meta.env.DEV` follows ambient NODE_ENV, so even `vite build`
    // can include dev-only UI code. Vite's command-based define is the safe
    // gate for code that must disappear from every shipped bundle (ADR-0010).
    files: [UI_CODE],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "MemberExpression[property.name='DEV'][object.property.name='env'][object.object.meta.name='import'][object.object.property.name='meta']",
          message: 'Use __DEV_TOOLS__ instead of import.meta.env.DEV (ADR-0010).',
        },
        {
          selector: "MemberExpression[computed=true][property.value='DEV'][object.property.name='env'][object.object.meta.name='import'][object.object.property.name='meta']",
          message: 'Use __DEV_TOOLS__ instead of import.meta.env.DEV (ADR-0010).',
        },
        // `const { DEV } = import.meta.env` reads the same ambient flag
        // through destructuring, invisible to the MemberExpression selectors
        // above. Aliasing the whole object (`const env = import.meta.env`)
        // is banned too, since a later `env.DEV` off that alias is equally
        // invisible and unbounded to chase through reference tracking.
        {
          selector: "VariableDeclarator[init.property.name='env'][init.object.meta.name='import'][init.object.property.name='meta']",
          message: 'Use __DEV_TOOLS__ instead of destructuring or aliasing import.meta.env (ADR-0010).',
        },
        {
          selector: "AssignmentExpression[right.property.name='env'][right.object.meta.name='import'][right.object.property.name='meta']",
          message: 'Use __DEV_TOOLS__ instead of destructuring or aliasing import.meta.env (ADR-0010).',
        },
      ],
    },
  },
  {
    // ui may only see PublishedState — never true state internals (§1.1)
    files: [`packages/ui/${TS}`],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser,
    },
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            TRUE_STATE_BAN('ui must not import true-state types; use @terrarium/observation.'),
            {
              // components may import constants and action/save TYPES from the
              // engine, but never the functions that build or advance TrueState
              // — only the sim worker runs the engine (§1.1). Bound to every
              // PATH into the engine, not to the alias: a `paths` entry
              // matches the literal specifier, so `../../engine/src/index`
              // reached the same `init` and linted clean (#236). And the
              // module is not always index — `runTick` lives in
              // pipeline/pipeline.ts and `runInterregnum` in interregnum.ts,
              // so the group covers the whole tree, not just its entry.
              group: ENGINE_PATHS,
              importNames: ENGINE_RUNNERS,
              message:
                'Only packages/ui/src/worker may run the engine; components see PublishedState via @terrarium/observation.',
            },
          ],
        },
      ],
    },
  },
  {
    // the sim worker is the one place in the UI that may run the engine — it
    // holds TrueState privately and posts only PublishedState across the wire.
    // Flat config REPLACES a rule's options, so restating only the state ban
    // here is what lifts the function ban above — by every spelling, not just
    // the alias. Adding the function group back to this block would lock the
    // worker out of the engine it exists to run.
    files: [`packages/ui/src/worker/${TS}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            TRUE_STATE_BAN('even the worker uses the public engine API, not its state internals.'),
          ],
        },
      ],
    },
  },
])
