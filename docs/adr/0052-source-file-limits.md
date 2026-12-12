# ADR-0052 — Source file limits apply in the editor and CI

**Status** Accepted · **Date** 2026-12-12

## Context

The atlas contract limited new production modules to 600 lines and kept individual budgets
for files that had been split. The scanner covers only part of the workspace. A browser
suite reached 1,209 lines and an investment study reached 912 without triggering that test.

## Decision

ESLint enforces a default of **600 physical lines** per JavaScript or TypeScript file,
including tests, tools, blank lines and comments. A final newline terminates the last line.
The contract test and ESLint share the limits in `tools/lint/moduleLimits.ts`. Keep the
smaller budget after splitting a listed module. Split by responsibility before raising a limit.

Three engine records have larger, fixed budgets. The tuning ledger stays together under
ADR-0007, the event catalogue covers every press era under ADR-0031, and the schema collects
the versioned state contracts. Changes to these records may require an explicit budget
change alongside the new declarations. The generated atlas alone skips the line check.
CI regenerates it in memory and compares it with the checked-in snapshot.

## Alternatives

- Keeping the check in the atlas alone would leave studies, browser tests and the scanner
  itself outside the limit. Adding those files to the atlas would change the map players see.
- Counting only executable lines would let a single file grow well beyond the existing
  reading budget. A second counting method would also make editor and CI feedback disagree.
- Applying a uniform cap to the three central records would separate related tuning values
  and fragment the reference tables that contributors consult together.

## Consequences

Moving a listed file requires updating its path in the shared table. The contract test
rejects stale entries. Explanatory comments consume space, so keep them with the code they
explain when extracting a module. A length check cannot tell whether a file is cohesive.
Reviewers still need to check that a split leaves a clear owner for each decision.
