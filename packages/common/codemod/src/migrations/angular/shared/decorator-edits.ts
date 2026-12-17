// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  type Expression,
  Node,
  type ObjectLiteralExpression,
  type SourceFile,
} from "ts-morph"

import {
  addSpecifiers,
  applyEdits,
  type Edit,
  parseSource,
} from "../../shared/source-edits.js"

export function getPropertyInitializer(
  options: ObjectLiteralExpression,
  name: string,
): Expression | undefined {
  const property = options.getProperty(name)
  return Node.isPropertyAssignment(property)
    ? property.getInitializer()
    : undefined
}

/**
 * Returns the indentation of a node that starts its own line, or `undefined`
 * if it shares its line with a previous token.
 */
export function getOwnLineIndent(
  node: Node,
  content: string,
): string | undefined {
  const indent = content.slice(node.getStartLinePos(), node.getStart())
  return /^\s*$/.test(indent) ? indent : undefined
}

/**
 * Appends `text` after the last element of a comma-separated list, on its own
 * line if the last element is on its own line.
 */
export function appendToList(last: Node, text: string, content: string): Edit {
  const indent = getOwnLineIndent(last, content)
  return {
    end: last.getEnd(),
    start: last.getEnd(),
    text: indent === undefined ? `, ${text}` : `,\n${indent}${text}`,
  }
}

/**
 * Removes an element from an array literal, along with its separator.
 */
export function removeArrayElement(elements: Node[], index: number): Edit {
  return index > 0
    ? {
        end: elements[index].getEnd(),
        start: elements[index - 1].getEnd(),
        text: "",
      }
    : {end: elements[1].getStart(), start: elements[0].getStart(), text: ""}
}

function getCommonPrefixLength(a: string, b: string): number {
  let length = 0
  while (length < a.length && a[length] === b[length]) {
    length++
  }
  return length
}

/**
 * Adds a named import of `module`, unless it's already imported. A new import
 * goes next to the import whose module shares the longest prefix with
 * `module`, which keeps it within its import group.
 */
export function ensureNamedImport(
  content: string,
  module: string,
  name: string,
): string {
  const sourceFile = parseSource(content, "file.ts")
  const imports = sourceFile.getImportDeclarations()
  const decls = imports.filter(
    (decl) => decl.getModuleSpecifierValue() === module && !decl.isTypeOnly(),
  )
  if (
    decls.some((decl) =>
      decl.getNamedImports().some((specifier) => specifier.getName() === name),
    )
  ) {
    return content
  }

  const target = decls.find((decl) => decl.getNamedImports().length > 0)
  const edit = target ? addSpecifiers(target, [{name}]) : undefined
  if (edit) {
    return applyEdits(content, [edit])
  }

  const text = `import {${name}} from "${module}"`
  if (!imports.length) {
    return `${text}

${content}`
  }
  let nearest = imports[0]
  let longest = -1
  for (const decl of imports) {
    const specifier = decl.getModuleSpecifierValue()
    const length = getCommonPrefixLength(specifier, module)
    // Ties go to the last import that sorts before `module`.
    if (length > longest || (length === longest && specifier < module)) {
      nearest = decl
      longest = length
    }
  }
  const before = module < nearest.getModuleSpecifierValue()
  const offset = before ? nearest.getStart() : nearest.getEnd()
  return applyEdits(content, [
    {end: offset, start: offset, text: before ? `${text}\n` : `\n${text}`},
  ])
}

/**
 * Returns the local name of a value import, or `undefined` if the name isn't
 * imported from `module`.
 */
export function getImportedLocal(
  sourceFile: SourceFile,
  module: string,
  name: string,
): string | undefined {
  for (const decl of sourceFile.getImportDeclarations()) {
    if (decl.getModuleSpecifierValue() !== module || decl.isTypeOnly()) {
      continue
    }
    const specifier = decl
      .getNamedImports()
      .find((s) => s.getName() === name && !s.isTypeOnly())
    if (specifier) {
      return specifier.getAliasNode()?.getText() ?? name
    }
  }
  return undefined
}
