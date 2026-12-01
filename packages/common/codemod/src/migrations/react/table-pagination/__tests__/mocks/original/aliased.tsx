import {Pagination} from "@qualcomm-ui/react/pagination"
import {
  Table as QuiTable,
  type TablePaginationProps as PaginationProps,
  useTablePagination as usePagination,
} from "@qualcomm-ui/react/table"
import {TableFilterBar} from "@qualcomm-ui/react/table-filters"

export function Footer({table, ...props}: PaginationProps & {table: Table}) {
  return (
    <QuiTable.Root>
      <TableFilterBar />
      <QuiTable.Pagination {...usePagination(table)} {...props}>
        <Pagination.PageButtons />
      </QuiTable.Pagination>
    </QuiTable.Root>
  )
}
