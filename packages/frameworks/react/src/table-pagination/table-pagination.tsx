// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  Pagination,
  type PaginationRootProps,
} from "@qualcomm-ui/react/pagination"
import {qdsTableApi, useQdsTableRootContext} from "@qualcomm-ui/react/table"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

export interface TablePaginationProps extends PaginationRootProps {}

/**
 * Pagination controls displayed at the bottom of the table. Wraps
 * `Pagination.Root`, so its children are the `Pagination` parts. Must be
 * rendered within a `Table.Root`. The pagination size is derived from the
 * table size. Renders a `<nav>` element by default.
 *
 * @example
 * ```tsx
 * import {Table} from "@qualcomm-ui/react/table"
 * import {Pagination} from "@qualcomm-ui/react/pagination"
 * import {
 *   TablePagination,
 *   useTablePagination,
 * } from "@qualcomm-ui/react/table-pagination"
 *
 * const paginationProps = useTablePagination(table)
 *
 * <Table.Root>
 *   <Table.ScrollContainer>...</Table.ScrollContainer>
 *   <TablePagination {...paginationProps}>
 *     <Pagination.PageMetadata>
 *       {({pageStart, pageEnd, count}) => `${pageStart}-${pageEnd} of ${count}`}
 *     </Pagination.PageMetadata>
 *     <Pagination.PageButtons />
 *   </TablePagination>
 * </Table.Root>
 * ```
 */
export function TablePagination(props: TablePaginationProps): ReactElement {
  const qdsContext = useQdsTableRootContext()

  const mergedProps = mergeProps(
    qdsContext.getPaginationProps(),
    qdsTableApi.getPaginationBindings(),
    props,
  )
  return <Pagination.Root {...mergedProps} />
}
