// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type JsxElement, Node} from "ts-morph"

import type {Edit} from "../../shared/source-edits.js"
import type {Codemod} from "../../types.js"
import {
  runTableMemberCodemod,
  type TableMemberMessages,
  type TableMemberMigration,
  type TableMemberResult,
  transformTableMember,
} from "../shared/table-member.js"

function getLineIndent(content: string, offset: number): string {
  const lineStart = content.lastIndexOf("\n", offset - 1) + 1
  return /^[ \t]*/.exec(content.slice(lineStart))![0]
}

/**
 * Whether the element's children contain a string or template literal that
 * spans lines, whose value would change if its lines were re-indented.
 */
function hasMultilineLiteral(element: JsxElement): boolean {
  return element
    .getJsxChildren()
    .some((child) =>
      child
        .getDescendants()
        .some(
          (node) =>
            (Node.isStringLiteral(node) ||
              Node.isNoSubstitutionTemplateLiteral(node) ||
              Node.isTemplateExpression(node)) &&
            node.getText().includes("\n"),
        ),
    )
}

/**
 * Wraps the element's children in `<Toolbar.Start>`, which keeps them
 * start-aligned like they were in Table.ActionBar. TableToolbar.Root spreads
 * its children with `justify-content: space-between`. Multiline children are
 * indented one level further. Only inserts text, so edits inside the children
 * don't overlap.
 */
function wrapChildren(
  element: JsxElement,
  toolbar: string,
  content: string,
  edits: Edit[],
): void {
  const start = element.getOpeningElement().getEnd()
  const end = element.getClosingElement().getStart()
  const inner = content.slice(start, end)
  if (!inner.trim()) {
    return
  }

  const open = `<${toolbar}.Start>`
  const close = `</${toolbar}.Start>`
  if (!inner.includes("\n")) {
    edits.push({end: start, start, text: open}, {end, start: end, text: close})
    return
  }

  const lines = inner.split("\n")
  const lastLine = lines[lines.length - 1]
  const closingOnOwnLine = !lastLine.trim()
  const closingIndent = closingOnOwnLine
    ? lastLine
    : getLineIndent(content, element.getStart())
  const body = closingOnOwnLine ? lines.slice(0, -1) : lines
  const childIndent = /^[ \t]*/.exec(
    body.slice(1).find((line) => line.trim()) ?? "",
  )![0]
  const unit =
    childIndent.length > closingIndent.length &&
    childIndent.startsWith(closingIndent)
      ? childIndent.slice(closingIndent.length)
      : "  "
  const indent = `${closingIndent}${unit}`

  const firstLeading = /^[ \t]*/.exec(body[0])![0].length
  edits.push({
    end: start + firstLeading,
    start,
    text: `\n${indent}${open}${body[0].trim() ? `\n${indent}${unit}` : ""}`,
  })

  const reindent = !hasMultilineLiteral(element)
  let lineStart = start + body[0].length + 1
  for (const line of body.slice(1)) {
    if (reindent && line.trim()) {
      edits.push({end: lineStart, start: lineStart, text: unit})
    }
    lineStart += line.length + 1
  }

  edits.push(
    closingOnOwnLine
      ? {end: lineStart, start: lineStart, text: `${indent}${close}\n`}
      : {end, start: end, text: `\n${indent}${close}\n${closingIndent}`},
  )
}

const migration: TableMemberMigration = {
  component: "TableToolbar",
  componentAlias: "QuiTableToolbar",
  member: "ActionBar",
  module: "@qualcomm-ui/react/table-toolbar",
  onElement: wrapChildren,
  renames: {TableActionBarProps: "TableToolbarRootProps"},
  replacement: (local) => `${local}.Root`,
  valueReferenceNote: (_, local) =>
    `isn't rendered as JSX, wrap its children in ${local}.Start where it's rendered`,
}

const messages: TableMemberMessages = {
  imports: "the TableActionBarProps imports",
  usage: "Table.ActionBar",
}

/**
 * Replaces the deprecated Table.ActionBar with TableToolbar.Root and wraps its
 * children in TableToolbar.Start, and moves TableActionBarProps to
 * TableToolbarRootProps from `@qualcomm-ui/react/table-toolbar`. Edited code
 * isn't reformatted.
 */
export function transformReactTableToolbar(
  content: string,
  filePath = "file.tsx",
): TableMemberResult {
  return transformTableMember(migration, content, filePath)
}

export const reactTableToolbar: Codemod<"@qualcomm-ui/react"> = {
  name: "table-toolbar",
  noMatchMessage: "no Table.ActionBar usages found, nothing to change",
  run: ({cwd, dryRun}) =>
    runTableMemberCodemod(
      cwd,
      dryRun,
      "ActionBar",
      transformReactTableToolbar,
      messages,
    ),
  title: "Replace Table.ActionBar with TableToolbar",
  versions: {
    "@qualcomm-ui/react": {from: 2, to: 2},
  },
}
