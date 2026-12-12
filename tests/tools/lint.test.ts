import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'
import { MODULE_LINE_BASELINE, NEW_MODULE_LINE_CAP } from '../../tools/lint/moduleLimits'

// Exercise the merged config. Later flat-config blocks can replace a rule
// even if its original definition is still present.
const eslint = new ESLint()

async function violations(filePath: string, source: string) {
  const [result] = await eslint.lintText(source, { filePath })
  expect(result.fatalErrorCount, result.messages[0]?.message).toBe(0)
  return result.messages.map((message) => message.ruleId)
}

describe('source guardrails', () => {
  it('counts physical lines in tooling, including comments and blank lines', async () => {
    const file = 'tools/lint/importsStayWithin.js'
    const atLimit = '// comment\n' + '\n'.repeat(NEW_MODULE_LINE_CAP - 1)
    expect(await violations(file, atLimit)).toEqual([])
    expect(await violations(file, atLimit + '\n')).toContain('max-lines')
  })

  it('keeps the smaller limit after splitting an engine module', async () => {
    const file = 'packages/engine/src/pipeline/derive.ts'
    const lines = MODULE_LINE_BASELINE[file] + 1
    expect(lines).toBeLessThan(NEW_MODULE_LINE_CAP)
    expect(await violations(file, '// comment\n'.repeat(lines))).toContain('max-lines')
  })

  it('combines typed rules with engine dependency and determinism checks', async () => {
    const failures = await violations('packages/engine/src/math.ts', [
      "import 'node:fs'",
      'export const roll = Math.random()',
      "export function fail() { throw 'failed' }",
      '',
    ].join('\n'))
    expect(failures).toEqual(expect.arrayContaining([
      'boundary/imports-stay-within',
      'no-restricted-properties',
      '@typescript-eslint/only-throw-error',
    ]))
  })
})
