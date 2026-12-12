import path from 'node:path'

// A package's dependencies enforced literally: an import is legal iff it is a
// relative specifier that resolves inside `root`, or a bare specifier on the
// `allow` list. For the engine that list is empty — "depends on nothing" —
// which subsumes React, the workspace siblings, node builtins and any npm
// package at once; observation allows exactly its one declared dependency.
// Resolution is the point: a relative path can still leave —
// `../../observation/src` from src/index.ts resolves, and the root tsconfig
// typechecks it — and no pattern over specifier TEXT can tell `./a/../../b`
// (stays) from `./../..` (leaves) or see through `../engine/./src`;
// resolving against the importing file can. Dynamic `import()` is not here
// because both blocks ban it outright — but `typeof import('x').y` in a
// TYPE position is a `TSImportType`, not an `ImportExpression`, and a
// type-only dependency on an unpublished module is still a dependency.
// `consistent-type-imports` already forbids that syntax repo-wide; the
// boundary checks it anyway so it does not hang off a style preference.
const RELATIVE_SPECIFIER = /^\.\.?(\/|$)/

export const importsStayWithin = {
  meta: {
    type: 'problem',
    schema: [
      {
        type: 'object',
        properties: {
          root: { type: 'string' },
          allow: { type: 'array', items: { type: 'string' } },
          message: { type: 'string' },
        },
        required: ['root', 'message'],
      },
    ],
  },
  create(context) {
    const { root, allow = [], message } = context.options[0]
    const dir = path.dirname(context.filename)
    const check = (source) => {
      const spec = source?.value
      if (typeof spec !== 'string') return
      const inside = RELATIVE_SPECIFIER.test(spec)
        ? !path.relative(root, path.resolve(dir, spec)).startsWith('..')
        : allow.includes(spec)
      if (!inside) context.report({ node: source, message })
    }
    const declaration = (node) => check(node.source)
    return {
      ImportDeclaration: declaration,
      ExportNamedDeclaration: declaration,
      ExportAllDeclaration: declaration,
      TSImportType: (node) => check(node.argument?.literal),
    }
  },
}
