import type {ReactNode} from "react"

import {
  createColumnHelper,
  getCoreRowModel,
  getPaginationRowModel,
  type TableInstance,
} from "@qualcomm-ui/core/table"
import {Button} from "@qualcomm-ui/react/button"
import {Pagination} from "@qualcomm-ui/react/pagination"
import {
  flexRender,
  Table,
  type TableRootProps,
  useReactTable,
} from "@qualcomm-ui/react/table"
import {
  TablePagination,
  useTablePagination,
} from "@qualcomm-ui/react/table-pagination"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

interface Person {
  age: number
  firstName: string
  lastName: string
  progress: number
  status: string
  visits: number
}

const defaultData: Person[] = [
  {
    age: 24,
    firstName: "tanner",
    lastName: "linsley",
    progress: 50,
    status: "In Relationship",
    visits: 100,
  },
  {
    age: 40,
    firstName: "tandy",
    lastName: "miller",
    progress: 80,
    status: "Single",
    visits: 40,
  },
  {
    age: 45,
    firstName: "joe",
    lastName: "dirte",
    progress: 10,
    status: "Complicated",
    visits: 20,
  },
]

const columnHelper = createColumnHelper<Person>()

const columns = [
  columnHelper.accessor("firstName", {
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id,
    header: () => "First Name",
  }),
  columnHelper.accessor((row) => row.lastName, {
    cell: (info) => <i>{info.getValue()}</i>,
    footer: (info) => info.column.id,
    header: "Last Name",
    id: "lastName",
  }),
  columnHelper.accessor("age", {
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id,
    header: "Age",
  }),
  columnHelper.accessor("visits", {
    footer: (info) => info.column.id,
    header: "Visits",
  }),
  columnHelper.accessor("status", {
    footer: (info) => info.column.id,
    header: "Status",
  }),
  columnHelper.accessor("progress", {
    footer: (info) => info.column.id,
    header: "Profile Progress",
  }),
]

interface Props {
  table: TableInstance<Person>
}

function TableBody({table}: Props) {
  return (
    <Table.Table>
      <Table.Header>
        {table.getHeaderGroups().map((headerGroup) => (
          <Table.Row key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <Table.HeaderCell key={header.id}>
                {header.isPlaceholder
                  ? null
                  : flexRender(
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
  )
}

function SizeExample({size}: Pick<TableRootProps, "size">) {
  const table = useReactTable({
    columns,
    data: defaultData,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })
  const paginationProps = useTablePagination(table)

  return (
    <Table.Root size={size}>
      <TableToolbar.Root>
        <TableToolbar.Start>
          <Button variant="outline">Filters</Button>
        </TableToolbar.Start>
        <TableToolbar.End>
          <Button variant="outline">Export</Button>
        </TableToolbar.End>
      </TableToolbar.Root>
      <TableBody table={table} />
      <TablePagination {...paginationProps}>
        <Pagination.PageMetadata>
          {({count, pageEnd, pageStart}) => (
            <>
              {pageStart}-{pageEnd} of {count} results
            </>
          )}
        </Pagination.PageMetadata>
        <Pagination.PageButtons />
      </TablePagination>
    </Table.Root>
  )
}

export function SizesDemo(): ReactNode {
  return (
    <div className="flex flex-col gap-4">
      <SizeExample size="sm" />
      <SizeExample />
      <SizeExample size="lg" />
    </div>
  )
}
