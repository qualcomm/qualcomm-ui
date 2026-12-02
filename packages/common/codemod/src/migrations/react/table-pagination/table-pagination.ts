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
  component: "TablePagination",
  componentAlias: "QuiTablePagination",
  member: "Pagination",
  module: "@qualcomm-ui/react/table-pagination",
  renames: {
    TablePaginationProps: "TablePaginationProps",
    useTablePagination: "useTablePagination",
    UseTablePaginationOptions: "UseTablePaginationOptions",
  },
  replacement: (local) => local,
  valueReferenceNote: () =>
    "isn't rendered as JSX, make sure it's rendered within a Table.Root",
}

const messages: TableMemberMessages = {
  imports: "the useTablePagination imports",
  usage: "Table.Pagination",
}

/**
 * Replaces the deprecated Table.Pagination with TablePagination, and moves
 * TablePaginationProps, useTablePagination, and UseTablePaginationOptions to
 * `@qualcomm-ui/react/table-pagination`. Edited code isn't reformatted.
 */
export function transformReactTablePagination(
  content: string,
  filePath = "file.tsx",
): TableMemberResult {
  return transformTableMember(migration, content, filePath)
}

export const reactTablePagination: Codemod<"@qualcomm-ui/react"> = {
  name: "table-pagination",
  noMatchMessage: "no Table.Pagination usages found, nothing to change",
  run: ({cwd, dryRun}) =>
    runTableMemberCodemod(
      cwd,
      dryRun,
      "Pagination",
      transformReactTablePagination,
      messages,
    ),
  title: "Replace Table.Pagination with TablePagination",
  versions: {
    "@qualcomm-ui/react": {from: 2, to: 2},
  },
}
