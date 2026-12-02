import {Pagination} from "@qualcomm-ui/react/pagination"
import {
  Table as QuiTable
} from "@qualcomm-ui/react/table"
import {TableFilterBar} from "@qualcomm-ui/react/table-filters"
import {TablePagination, type TablePaginationProps as PaginationProps, useTablePagination as usePagination} from "@qualcomm-ui/react/table-pagination"

export function Footer({table, ...props}: PaginationProps & {table: Table}) {
  return (
    <QuiTable.Root>
      <TableFilterBar />
      <TablePagination {...usePagination(table)} {...props}>
        <Pagination.PageButtons />
      </TablePagination>
    </QuiTable.Root>
  )
}
