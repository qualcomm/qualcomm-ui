import {
  createColumnHelper,
  getCoreRowModel,
  getPaginationRowModel,
} from "@qualcomm-ui/core/table"
import {Pagination} from "@qualcomm-ui/react/pagination"
import {flexRender, Table, useReactTable} from "@qualcomm-ui/react/table"
import {
  TablePagination,
  useTablePagination,
} from "@qualcomm-ui/react/table-pagination"

interface Device {
  id: string
  location: string
  status: string
}

const locations = ["San Diego", "Austin", "Boulder", "Raleigh"]
const statuses = ["online", "offline", "updating"]

const data: Device[] = Array.from({length: 24}, (_, index) => ({
  id: `device-${String(index + 1).padStart(3, "0")}`,
  location: locations[index % locations.length],
  status: statuses[index % statuses.length],
}))

const columnHelper = createColumnHelper<Device>()

const columns = [
  columnHelper.accessor("id", {header: "Device"}),
  columnHelper.accessor("location", {header: "Location"}),
  columnHelper.accessor("status", {header: "Status"}),
]

export function TablePaginationDemo() {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {pagination: {pageSize: 5}},
  })

  const paginationProps = useTablePagination(table)

  return (
    <Table.Root>
      <Table.ScrollContainer>
        <Table.Table>
          <Table.Header>
            {table.getHeaderGroups().map((headerGroup) => (
              <Table.Row key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <Table.HeaderCell key={header.id}>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </Table.HeaderCell>
                ))}
              </Table.Row>
            ))}
          </Table.Header>
          <Table.Body>
            {table.getRowModel().rows.map((row) => (
              <Table.Row key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <Table.Cell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Table>
      </Table.ScrollContainer>
      <TablePagination {...paginationProps}>
        <Pagination.PageMetadata>
          {({count, pageEnd, pageStart}) => (
            <>
              {pageStart}-{pageEnd} of {count} devices
            </>
          )}
        </Pagination.PageMetadata>
        <Pagination.PageButtons />
      </TablePagination>
    </Table.Root>
  )
}
