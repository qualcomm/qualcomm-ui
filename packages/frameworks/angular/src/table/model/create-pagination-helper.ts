// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, type Signal} from "@angular/core"

import type {RowData} from "@qualcomm-ui/core/table"
import {defined} from "@qualcomm-ui/utils/guard"
import {warnOnce} from "@qualcomm-ui/utils/warning"

import type {AngularTable} from "./create-angular-table"
import {lazyInit} from "./lazy-signal-initializer"

export interface CreateTablePaginationOptions {
  /**
   * The total number of data items. When using manual pagination, you must provide
   * this for accurate page counts.
   */
  totalCount?: Signal<number | undefined>
}

export interface TablePagination {
  count: Signal<number>
  onPageChange: (page: number) => void
  onPageSizeChange: (rows: number) => void
  page: Signal<number>
  pageSize: Signal<number>
}

function getCount<TData extends RowData>(
  table: AngularTable<TData>,
  opts: CreateTablePaginationOptions,
): number {
  const totalCount = opts.totalCount?.()
  if (defined(totalCount)) {
    return totalCount
  }
  /**
   * `totalCount` is often undefined while the first page loads, so only a
   * missing option counts as a mistake.
   */
  if (table.options.manualPagination && !("totalCount" in opts)) {
    warnOnce(
      "createTablePagination-totalCount",
      "createTablePagination: pass `totalCount` when the table uses `manualPagination`. Without it, the count is estimated as `pageCount * pageSize`, which rounds the last page up to a full page.",
    )
  }
  if (table.options.manualPagination || defined(table.options.pageCount)) {
    /**
     * The table only holds the current page, so the page count is the only
     * measure of the full dataset.
     */
    return table.getPageCount() * table.getState().pagination.pageSize
  }
  return table.getPrePaginationRowModel().rows.length
}

/**
 * A helper function that creates an object. The properties on the object derive the
 * QUI Pagination state from the current table state, or update it.
 */
export function createTablePagination<TData extends RowData>(
  table: AngularTable<TData>,
  opts: CreateTablePaginationOptions = {},
): TablePagination {
  return lazyInit<TablePagination>(() => {
    return {
      count: computed(() => {
        // recompute whenever state changes
        table.getState()
        return getCount(table, opts)
      }),
      onPageChange: (page: number) => table.setPageIndex(page - 1),
      onPageSizeChange: table.setPageSize,
      page: computed(() => table.getState().pagination.pageIndex + 1),
      pageSize: computed(() => table.getState().pagination.pageSize),
    }
  })
}
