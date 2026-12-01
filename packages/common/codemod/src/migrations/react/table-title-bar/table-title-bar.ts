// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {Codemod} from "../../types.js"
import {
  runTableMemberCodemod,
  type TableMemberMessages,
  type TableMemberMigration,
  type TableMemberResult,
  transformTableMember,
} from "../shared/table-member.js"

const migration: TableMemberMigration = {
  component: "TableTitleBar",
  componentAlias: "QuiTableTitleBar",
  member: "TitleBar",
  module: "@qualcomm-ui/react/table-title-bar",
  renames: {TableTitleBarProps: "TableTitleBarRootProps"},
  replacement: (local) => `${local}.Root`,
  valueReferenceNote: () =>
    "isn't rendered as JSX, make sure it's rendered within a Table.Root",
}

const messages: TableMemberMessages = {
  imports: "the TableTitleBarProps imports",
  usage: "Table.TitleBar",
}

/**
 * Replaces the deprecated Table.TitleBar with TableTitleBar.Root, and moves
 * TableTitleBarProps to TableTitleBarRootProps from
 * `@qualcomm-ui/react/table-title-bar`. Edited code isn't reformatted.
 */
export function transformReactTableTitleBar(
  content: string,
  filePath = "file.tsx",
): TableMemberResult {
  return transformTableMember(migration, content, filePath)
}

export const reactTableTitleBar: Codemod<"@qualcomm-ui/react"> = {
  name: "table-title-bar",
  noMatchMessage: "no Table.TitleBar usages found, nothing to change",
  run: ({cwd, dryRun}) =>
    runTableMemberCodemod(
      cwd,
      dryRun,
      "TitleBar",
      transformReactTableTitleBar,
      messages,
    ),
  title: "Replace Table.TitleBar with TableTitleBar",
  versions: {
    "@qualcomm-ui/react": {from: 2, to: 2},
  },
}
