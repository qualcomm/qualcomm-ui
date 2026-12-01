import {getCoreRowModel, getPaginationRowModel} from "@qualcomm-ui/core/table"
import {Pagination} from "@qualcomm-ui/react/pagination"
import {
  flexRender,
  Table,
  useReactTable
} from "@qualcomm-ui/react/table"
import {TablePagination, useTablePagination} from "@qualcomm-ui/react/table-pagination"
import {TextInput} from "@qualcomm-ui/react/text-input"

export function Demo({columns, data}: DemoProps) {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })
  const paginationProps = useTablePagination(table)

  return (
    <Table.Root>
      <TextInput placeholder="Search" />
      <Table.ScrollContainer>
        <Table.Table>{flexRender(table)}</Table.Table>
      </Table.ScrollContainer>
      <TablePagination {...paginationProps}>
        <Pagination.PageMetadata>
          {({count, pageEnd, pageStart}) => `${pageStart}-${pageEnd} of ${count}`}
        </Pagination.PageMetadata>
        <Pagination.PageButtons />
      </TablePagination>
    </Table.Root>
  )
}
