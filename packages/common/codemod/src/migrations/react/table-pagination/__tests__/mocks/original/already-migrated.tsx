import {Pagination} from "@qualcomm-ui/react/pagination"
import {Table} from "@qualcomm-ui/react/table"
import {
  TablePagination,
  useTablePagination,
} from "@qualcomm-ui/react/table-pagination"

export function Footer({table}: {table: Table}) {
  return (
    <Table.Root>
      <TablePagination {...useTablePagination(table)}>
        <Pagination.PageButtons />
      </TablePagination>
    </Table.Root>
  )
}
