import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

import { analyzeRepo } from '../../packages/architecture-visualizer/scripts/analyze'
import type { ModuleNode } from '../../packages/architecture-visualizer/src/model'
import { MODULE_LINE_BASELINE, NEW_MODULE_LINE_CAP } from '../../tools/lint/moduleLimits'

const repoRoot = fileURLToPath(new URL('../..', import.meta.url))
const snapshot = analyzeRepo(repoRoot)

function isTestModule(module: ModuleNode): boolean {
  return /(?:^|\/)(?:__tests__|tests?)(?:\/|$)/.test(module.id) || /\.(?:spec|test)\.tsx?$/.test(module.id)
}

// The atlas counts the empty row after the final newline. ESLint's max-lines
// counts physical lines and eol-last requires the terminator.
const productionModules = snapshot.modules
  .filter((module) => !isTestModule(module))
  .map((module) => ({ ...module, lines: module.lines - 1 }))
const productionById = new Map(productionModules.map((module) => [module.id, module]))

function moduleHealth(module: ModuleNode): string {
  return [
    `category=${module.category}`,
    `fan-in=${module.importedBy.length}`,
    `fan-out=${module.imports.length}`,
    `exports=${module.exports.length}`,
  ].join(', ')
}

function expectNoViolations(rule: string, violations: string[]): void {
  expect(violations, `${rule}\n${violations.join('\n')}`).toEqual([])
}

describe('production module health', () => {
  it('keeps existing production modules within their individual limits', () => {
    const violations: string[] = []

    for (const [id, allowedLines] of Object.entries(MODULE_LINE_BASELINE)) {
      const module = productionById.get(id)
      if (!module) {
        violations.push(`${id}: measured=missing, allowed<=${allowedLines} lines; remove this stale baseline row`)
      } else if (module.lines > allowedLines) {
        violations.push(
          `${id}: measured=${module.lines} lines, allowed<=${allowedLines} lines (${moduleHealth(module)})`,
        )
      }
    }

    expectNoViolations(
      'Existing production hotspots may shrink but may not grow; remove stale rows after a module disappears.',
      violations,
    )
  })

  it(`caps unlisted production modules at ${NEW_MODULE_LINE_CAP} lines`, () => {
    const violations = productionModules
      .filter(
        (module) =>
          !Object.hasOwn(MODULE_LINE_BASELINE, module.id) && module.lines > NEW_MODULE_LINE_CAP,
      )
      .map(
        (module) =>
          `${module.id}: measured=${module.lines} lines, allowed<=${NEW_MODULE_LINE_CAP} lines (${moduleHealth(module)})`,
      )

    expectNoViolations('New production modules over the cap need to be split or justified in review.', violations)
  })
})
