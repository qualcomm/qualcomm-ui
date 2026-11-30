// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {glob} from "glob"
import {readFile, writeFile} from "node:fs/promises"
import {
  type ImportDeclaration,
  type JsxElement,
  Node,
  type SourceFile,
  SyntaxKind,
} from "ts-morph"

import {
  addSpecifiers,
  applyEdits,
  type Edit,
  getImportedLocals,
  getNamespaceMembers,
  getTopLevelBindings,
  moveNamedImports,
  type NamedImport,
  parseSource,
  referencesModule,
  renameReferences,
} from "../../shared/source-edits.js"
import type {CodemodFileResult, CodemodFileStatus} from "../../types.js"

export const TABLE_MODULE = "@qualcomm-ui/react/table"

/**
 * Describes a deprecated `Table.<member>` component and the deprecated
 * `@qualcomm-ui/react/table` exports that moved with it to a standalone module.
 */
export interface TableMemberMigration {
  /** The replacement's export name, e.g. `TableToolbar`. */
  component: string
  /**
   * Local name for the replacement import when the file already binds
   * `component`, e.g. `QuiTableToolbar`.
   */
  componentAlias: string
  /** The deprecated `Table` member, e.g. `ActionBar`. */
  member: string
  /** The module of the replacements, e.g. `@qualcomm-ui/react/table-toolbar`. */
  module: string
  /**
   * Called for each `<Table.<member>>` element that has a closing tag, after
   * its tags are renamed, e.g. to wrap its children.
   */
  onElement?: (
    element: JsxElement,
    local: string,
    content: string,
    edits: Edit[],
  ) => void
  /**
   * Deprecated `@qualcomm-ui/react/table` export to its replacement export of
   * `module`. Same-name entries only move the import.
   */
  renames: Readonly<Record<string, string>>
  /**
   * Returns the replacement for `Table.<member>`, given the local name of the
   * `component` import, e.g. `TableToolbar.Root`.
   */
  replacement: (local: string) => string
  /**
   * Returns the manual update message for a reference that isn't rendered as
   * JSX or used in a type query. Such references are only renamed when
   * omitted.
   */
  valueReferenceNote?: (replacement: string, local: string) => string
}

export interface TableMemberResult {
  content: string
  /** Usages the codemod can't rewrite safely. */
  manual: string[]
  /** Number of `Table.<member>` elements and references replaced. */
  replaced: number
  /**
   * - `updated`: `Table.<member>` usages or moved imports were replaced.
   * - `unchanged`: the file imports `@qualcomm-ui/react/table`, but has nothing
   *   to replace.
   * - `skipped`: the file doesn't import `@qualcomm-ui/react/table`.
   * - `conflict`: some usages must be updated or checked manually. Other usages
   *   in the file may still have been updated.
   */
  status: CodemodFileStatus
}

/**
 * Returns `Table.<member>` when `node` is the `Table` of a `Table.<member>`
 * property access or qualified type name.
 */
function getMemberAccess(node: Node, member: string): Node | undefined {
  const parent = node.getParent()
  if (
    (Node.isPropertyAccessExpression(parent) &&
      parent.getExpression() === node &&
      parent.getName() === member) ||
    (Node.isQualifiedName(parent) &&
      parent.getLeft() === node &&
      parent.getRight().getText() === member)
  ) {
    return parent
  }
}

/**
 * Returns the edit that imports `specifiers` from `module`, merging them into
 * an existing import. A new import goes after `anchor` and any following
 * imports that sort before `module`.
 */
function importFrom(
  sourceFile: SourceFile,
  module: string,
  specifiers: NamedImport[],
  anchor: ImportDeclaration,
): Edit | undefined {
  const hasValue = specifiers.some((specifier) => !specifier.isTypeOnly)
  const existing = sourceFile
    .getImportDeclarations()
    .find(
      (decl) =>
        decl.getModuleSpecifierValue() === module &&
        decl.getNamedImports().length > 0 &&
        (!hasValue || !decl.isTypeOnly()),
    )
  if (existing) {
    return addSpecifiers(existing, specifiers)
  }

  let after: ImportDeclaration = anchor
  for (
    let next = after.getNextSibling();
    Node.isImportDeclaration(next) &&
    next.getModuleSpecifierValue().startsWith("@qualcomm-ui/") &&
    next.getModuleSpecifierValue() < module;
    next = next.getNextSibling()
  ) {
    after = next
  }
  const names = specifiers.map(
    ({alias, isTypeOnly, name}) =>
      `${hasValue && isTypeOnly ? "type " : ""}${name}${alias ? ` as ${alias}` : ""}`,
  )
  return {
    end: after.getEnd(),
    start: after.getEnd(),
    text: `\nimport ${hasValue ? "" : "type "}{${names.join(", ")}} from "${module}"`,
  }
}

/**
 * Replaces `Table.<member>` and renames the moved imports and their
 * references. The moved imports are added to the import of the replacement
 * module, and removed from the Table import afterward.
 */
function replaceTableMember(
  sourceFile: SourceFile,
  migration: TableMemberMigration,
): Omit<TableMemberResult, "status"> {
  const {component, member, module, renames} = migration
  const content = sourceFile.getFullText()
  const edits: Edit[] = []
  const manual: string[] = []
  const bindings = getTopLevelBindings(sourceFile)
  const typeImports = getImportedLocals(sourceFile, module, true)
  const existingComponent = getImportedLocals(sourceFile, module, false).get(
    component,
  )
  const local =
    existingComponent ??
    (bindings.has(component) ? migration.componentAlias : component)
  const replacement = migration.replacement(local)
  const tableLocals = new Set<string>()
  const accesses: Node[] = []
  const moduleImports: NamedImport[] = []
  let anchor: ImportDeclaration | undefined
  let replaced = 0

  for (const decl of sourceFile.getImportDeclarations()) {
    if (decl.getModuleSpecifierValue() !== TABLE_MODULE) {
      continue
    }

    const namespace = decl.getNamespaceImport()?.getText()
    if (namespace) {
      for (const name of getNamespaceMembers(sourceFile, namespace)) {
        const text = name.getText()
        const isRenamed = Object.hasOwn(renames, text)
        const usage = isRenamed
          ? name.getParentOrThrow()
          : text === "Table"
            ? getMemberAccess(name.getParentOrThrow(), member)
            : undefined
        if (usage) {
          manual.push(
            `replace ${usage.getText()} on line ${usage.getStartLineNumber()} with ${isRenamed ? renames[text] : migration.replacement(component)} from "${module}"`,
          )
        }
      }
      continue
    }

    for (const specifier of decl.getNamedImports()) {
      const name = specifier.getName()
      const localNode = specifier.getAliasNode() ?? specifier.getNameNode()
      const specifierLocal = localNode.getText()

      if (name === "Table") {
        tableLocals.add(specifierLocal)
        for (const reference of localNode
          .asKindOrThrow(SyntaxKind.Identifier)
          .findReferencesAsNodes()) {
          const access =
            reference.getSourceFile() === sourceFile
              ? getMemberAccess(reference, member)
              : undefined
          if (access) {
            accesses.push(access)
            anchor ??= decl
          }
        }
        continue
      }

      if (!Object.hasOwn(renames, name)) {
        continue
      }
      const newName = renames[name]
      const existing = typeImports.get(newName)
      let target: string
      if (existing) {
        // Reuse the existing import, which the move then deduplicates.
        target = existing
      } else if (specifier.getAliasNode()) {
        target = specifierLocal
      } else if (newName !== name && bindings.has(newName)) {
        // The new name is already bound in this file, so keep the old one.
        target = name
      } else {
        target = newName
      }
      if (target !== specifierLocal) {
        renameReferences(localNode, specifierLocal, target, edits)
      }
      const alias = target === newName ? undefined : target
      if (newName !== name || alias !== specifier.getAliasNode()?.getText()) {
        edits.push({
          end: specifier.getEnd(),
          start: specifier.getNameNode().getStart(),
          text: alias ? `${newName} as ${alias}` : newName,
        })
      }
      if (!existing) {
        moduleImports.push({
          alias,
          isTypeOnly: decl.isTypeOnly() || specifier.isTypeOnly(),
          name: newName,
        })
      }
      anchor ??= decl
    }
  }

  for (const decl of sourceFile.getExportDeclarations()) {
    if (decl.getModuleSpecifierValue() !== TABLE_MODULE) {
      continue
    }
    for (const specifier of decl.getNamedExports()) {
      const name = specifier.getName()
      if (Object.hasOwn(renames, name)) {
        manual.push(
          `replace the re-export of ${name} from "${TABLE_MODULE}" on line ${decl.getStartLineNumber()} with ${renames[name]} from "${module}"`,
        )
      }
    }
  }

  const isTableRoot = (node: Node): boolean =>
    Node.isJsxElement(node) &&
    [...tableLocals].some(
      (tableLocal) =>
        node.getOpeningElement().getTagNameNode().getText() ===
        `${tableLocal}.Root`,
    )

  for (const access of accesses) {
    const parent = access.getParentOrThrow()
    edits.push({
      end: access.getEnd(),
      start: access.getStart(),
      text: replacement,
    })

    if (Node.isJsxClosingElement(parent)) {
      continue
    }
    replaced++
    if (
      Node.isJsxOpeningElement(parent) ||
      Node.isJsxSelfClosingElement(parent)
    ) {
      if (Node.isJsxOpeningElement(parent)) {
        migration.onElement?.(
          parent.getParentIfKindOrThrow(SyntaxKind.JsxElement),
          local,
          content,
          edits,
        )
      }
      if (!parent.getAncestors().some(isTableRoot)) {
        manual.push(
          `${replacement} on line ${access.getStartLineNumber()} isn't inside a Table.Root in this file, make sure it's rendered within one`,
        )
      }
      continue
    }
    if (!Node.isTypeQuery(parent) && migration.valueReferenceNote) {
      manual.push(
        `${replacement} on line ${access.getStartLineNumber()} ${migration.valueReferenceNote(replacement, local)}`,
      )
    }
  }

  if (replaced && !existingComponent) {
    moduleImports.unshift({
      alias: local === component ? undefined : local,
      isTypeOnly: accesses.every((access) =>
        Node.isTypeQuery(access.getParent()),
      ),
      name: component,
    })
  }
  if (moduleImports.length && anchor) {
    const edit = importFrom(sourceFile, module, moduleImports, anchor)
    if (edit) {
      edits.push(edit)
    }
  }

  return {content: applyEdits(content, edits), manual, replaced}
}

/**
 * Replaces the deprecated `Table.<member>` and moves the deprecated
 * `@qualcomm-ui/react/table` exports in `renames` to their replacements.
 * Edited code isn't reformatted.
 */
export function transformTableMember(
  migration: TableMemberMigration,
  content: string,
  filePath: string,
): TableMemberResult {
  const sourceFile = parseSource(content, filePath)
  if (!referencesModule(sourceFile, (module) => module === TABLE_MODULE)) {
    return {content, manual: [], replaced: 0, status: "skipped"}
  }

  const result = replaceTableMember(sourceFile, migration)
  const moved = new Set(Object.values(migration.renames))
  result.content =
    moveNamedImports(
      parseSource(result.content, filePath),
      TABLE_MODULE,
      migration.module,
      (name) => moved.has(name),
    ) ?? result.content

  return {
    ...result,
    status: result.manual.length
      ? "conflict"
      : result.content !== content
        ? "updated"
        : "unchanged",
  }
}

export interface TableMemberMessages {
  /** e.g. `the TableActionBarProps imports` */
  imports: string
  /** e.g. `Table.ActionBar` */
  usage: string
}

export function describeTableMemberResult(
  {manual, replaced, status}: TableMemberResult,
  dryRun: boolean,
  messages: TableMemberMessages,
): string {
  const usages = `${replaced} ${messages.usage} ${replaced === 1 ? "usage" : "usages"}`
  const verb = dryRun ? "would replace" : "replaced"
  switch (status) {
    case "updated":
      return replaced
        ? `${verb} ${usages}`
        : `${dryRun ? "would update" : "updated"} ${messages.imports}`
    case "unchanged":
      return `no ${messages.usage} usages found`
    case "skipped":
      return `doesn't import "${TABLE_MODULE}", ignored`
    case "conflict":
      return `${replaced ? `${verb} ${usages}, ` : ""}update manually: ${manual.join("; ")}`
  }
}

/**
 * Transforms the source files under `cwd` that import
 * `@qualcomm-ui/react/table` and mention `filter`.
 */
export async function runTableMemberCodemod(
  cwd: string,
  dryRun: boolean,
  filter: string,
  transform: (content: string, filePath: string) => TableMemberResult,
  messages: TableMemberMessages,
): Promise<CodemodFileResult[]> {
  const files = await glob("**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}", {
    absolute: true,
    cwd,
    ignore: [
      "**/node_modules/**",
      "**/dist/**",
      "**/build/**",
      "**/coverage/**",
      "**/.react-router/**",
    ],
    nodir: true,
  })

  const results: CodemodFileResult[] = []
  for (const file of files.sort()) {
    const original = await readFile(file, "utf-8")
    if (!original.includes(TABLE_MODULE) || !original.includes(filter)) {
      continue
    }
    const result = transform(original, file)
    if (result.content !== original && !dryRun) {
      await writeFile(file, result.content, "utf-8")
    }
    results.push({
      file,
      message: describeTableMemberResult(result, dryRun, messages),
      status: result.status,
    })
  }
  return results
}
