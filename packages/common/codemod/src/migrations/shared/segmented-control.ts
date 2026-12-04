// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {SourceFile} from "ts-morph"

import type {CodemodFileStatus} from "../types.js"

import {
  applyEdits,
  type Edit,
  moveNamedImports,
  parseSource,
  renameImportedNames,
} from "./source-edits.js"

export const QDS_SEGMENTED_CONTROL_MODULE =
  "@qualcomm-ui/qds-core/segmented-control"
export const QDS_SEGMENT_GROUP_MODULE = "@qualcomm-ui/qds-core/segment-group"

/**
 * qds-core types with a SegmentGroup equivalent. `createQdsSegmentedControlApi`
 * and `segmentedControlClasses` aren't renamed: SegmentGroup's API takes
 * different props, and its class keys differ.
 */
const QDS_TYPE_RENAMES: Readonly<Record<string, string>> = {
  QdsSegmentedControlApi: "QdsSegmentGroupApi",
  QdsSegmentedControlApiProps: "QdsSegmentGroupApiProps",
  QdsSegmentedControlEmphasis: "QdsSegmentGroupEmphasis",
  QdsSegmentedControlGroupBindings: "QdsSegmentGroupRootBindings",
  QdsSegmentedControlItemBindings: "QdsSegmentGroupItemBindings",
  QdsSegmentedControlItemHiddenInputBindings:
    "QdsSegmentGroupItemHiddenInputBindings",
  QdsSegmentedControlItemTextBindings: "QdsSegmentGroupItemTextBindings",
  QdsSegmentedControlLayout: "QdsSegmentGroupLayout",
  QdsSegmentedControlSize: "QdsSegmentGroupSize",
  QdsSegmentedControlVariant: "QdsSegmentGroupEmphasis",
}

/**
 * Headless SegmentedControl modules, and the radio modules that SegmentGroup is
 * built on.
 */
export const HEADLESS_REPLACEMENTS: Readonly<Record<string, string>> = {
  "@qualcomm-ui/angular-core/segmented-control":
    "@qualcomm-ui/angular-core/radio",
  "@qualcomm-ui/core/segmented-control": "@qualcomm-ui/core/radio",
  "@qualcomm-ui/react-core/segmented-control": "@qualcomm-ui/react-core/radio",
}

export interface SegmentedControlResult {
  content: string
  /** Usages the codemod can't rewrite safely. */
  manual: string[]
  /** Number of SegmentedControl elements replaced. */
  replaced: number
  /**
   * - `updated`: SegmentedControl usages or imports were replaced.
   * - `unchanged`: the file references SegmentedControl, but has nothing to
   *   replace.
   * - `skipped`: the file doesn't reference SegmentedControl.
   * - `conflict`: some usages must be updated manually. Other usages in the
   *   file may still have been updated.
   */
  status: CodemodFileStatus
}

export function getSegmentedControlStatus(
  original: string,
  content: string,
  manual: string[],
): CodemodFileStatus {
  return manual.length
    ? "conflict"
    : content !== original
      ? "updated"
      : "unchanged"
}

export function describeSegmentedControlResult(
  {manual, replaced, status}: SegmentedControlResult,
  dryRun: boolean,
  skippedMessage: string,
): string {
  const usages = `${replaced} SegmentedControl ${replaced === 1 ? "usage" : "usages"}`
  const verb = dryRun ? "would replace" : "replaced"
  switch (status) {
    case "updated":
      return replaced
        ? `${verb} ${usages}`
        : `${dryRun ? "would update" : "updated"} the SegmentedControl imports`
    case "unchanged":
      return "no SegmentedControl usages found"
    case "skipped":
      return skippedMessage
    case "conflict":
      return `${replaced ? `${verb} ${usages}, ` : ""}update manually: ${manual.join("; ")}`
  }
}

/**
 * Reports the imports and re-exports of the headless SegmentedControl modules.
 */
export function reportHeadlessImports(
  sourceFile: SourceFile,
  manual: string[],
): void {
  for (const decl of [
    ...sourceFile.getImportDeclarations(),
    ...sourceFile.getExportDeclarations(),
  ]) {
    const module = decl.getModuleSpecifierValue()
    if (module && Object.hasOwn(HEADLESS_REPLACEMENTS, module)) {
      manual.push(
        `replace "${module}" on line ${decl.getStartLineNumber()} with the radio equivalents from "${HEADLESS_REPLACEMENTS[module]}"`,
      )
    }
  }
}

/**
 * Renames the imports of `from` listed in `renames`, and their references.
 * Namespace imports and specifiers without a rename are reported and left
 * unchanged.
 */
export function renameModuleImports(
  sourceFile: SourceFile,
  from: string,
  to: string,
  renames: Readonly<Record<string, string>>,
  edits: Edit[],
  manual: string[],
  isHandled: (name: string) => boolean = () => false,
): void {
  const decls = sourceFile
    .getImportDeclarations()
    .filter((decl) => decl.getModuleSpecifierValue() === from)
  if (decls.some((decl) => decl.getNamespaceImport())) {
    for (const decl of decls) {
      manual.push(
        decl.getNamespaceImport()
          ? `replace the namespace import of "${from}" on line ${decl.getStartLineNumber()} with imports from "${to}"`
          : `replace the imports of "${from}" on line ${decl.getStartLineNumber()} with imports from "${to}"`,
      )
    }
    return
  }
  for (const decl of decls) {
    for (const specifier of decl.getNamedImports()) {
      const name = specifier.getName()
      if (!Object.hasOwn(renames, name) && !isHandled(name)) {
        manual.push(
          `${name} on line ${decl.getStartLineNumber()} has no "${to}" equivalent, update it manually`,
        )
      }
    }
  }
  const collected: Edit[] = []
  renameImportedNames(sourceFile, {[from]: renames}, collected)
  // Re-exports are left to `retargetModule`, which also updates their module.
  const reExports = sourceFile
    .getExportDeclarations()
    .filter((decl) => decl.getModuleSpecifierValue() === from)
  for (const edit of collected) {
    if (
      !reExports.some(
        (decl) => edit.start >= decl.getStart() && edit.end <= decl.getEnd(),
      )
    ) {
      edits.push(edit)
    }
  }
}

/**
 * Moves the renamed imports of `from` to `to`, and points re-exports of `from`
 * at `to` when every re-exported name has a rename. Other re-exports are
 * reported. Returns the updated content.
 */
export function retargetModule(
  content: string,
  filePath: string,
  from: string,
  to: string,
  renames: Readonly<Record<string, string>>,
  replacementNames: ReadonlySet<string>,
  manual: string[],
): string {
  const result =
    moveNamedImports(parseSource(content, filePath), from, to, (name) =>
      replacementNames.has(name),
    ) ?? content

  const sourceFile = parseSource(result, filePath)
  const edits: Edit[] = []
  for (const decl of sourceFile.getExportDeclarations()) {
    if (decl.getModuleSpecifierValue() !== from) {
      continue
    }
    const specifiers = decl.getNamedExports()
    if (
      !specifiers.length ||
      specifiers.some(
        (specifier) => !Object.hasOwn(renames, specifier.getName()),
      )
    ) {
      manual.push(
        `replace the re-export of "${from}" on line ${decl.getStartLineNumber()} with exports from "${to}"`,
      )
      continue
    }
    for (const specifier of specifiers) {
      const name = specifier.getName()
      const nameNode = specifier.getNameNode()
      // Keep the exported name so this file's own API doesn't change.
      edits.push({
        end: nameNode.getEnd(),
        start: nameNode.getStart(),
        text: specifier.getAliasNode()
          ? renames[name]
          : `${renames[name]} as ${name}`,
      })
    }
    const module = decl.getModuleSpecifier()!
    edits.push({
      end: module.getEnd() - 1,
      start: module.getStart() + 1,
      text: to,
    })
  }
  return applyEdits(result, edits)
}

/**
 * Renames the qds-core SegmentedControl types to their SegmentGroup
 * equivalents. Call {@link retargetQdsTypes} on the edited content to move
 * their imports.
 */
export function renameQdsTypes(
  sourceFile: SourceFile,
  edits: Edit[],
  manual: string[],
): void {
  renameModuleImports(
    sourceFile,
    QDS_SEGMENTED_CONTROL_MODULE,
    QDS_SEGMENT_GROUP_MODULE,
    QDS_TYPE_RENAMES,
    edits,
    manual,
  )
}

const QDS_REPLACEMENT_NAMES = new Set(Object.values(QDS_TYPE_RENAMES))

/**
 * Moves the renamed qds-core imports to `@qualcomm-ui/qds-core/segment-group`.
 */
export function retargetQdsTypes(
  content: string,
  filePath: string,
  manual: string[],
): string {
  return retargetModule(
    content,
    filePath,
    QDS_SEGMENTED_CONTROL_MODULE,
    QDS_SEGMENT_GROUP_MODULE,
    QDS_TYPE_RENAMES,
    QDS_REPLACEMENT_NAMES,
    manual,
  )
}
