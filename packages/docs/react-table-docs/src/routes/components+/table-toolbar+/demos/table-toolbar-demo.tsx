import {useState} from "react"

import {Search} from "lucide-react"

import {
  createColumnHelper,
  getCoreRowModel,
  getFilteredRowModel,
} from "@qualcomm-ui/core/table"
import {Button} from "@qualcomm-ui/react/button"
import {flexRender, Table, useReactTable} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"
import {TextInput} from "@qualcomm-ui/react/text-input"

interface User {
  accountStatus: string
  country: string
  role: string
  username: string
}

const data: User[] = [
  {
    accountStatus: "active",
    country: "US",
    role: "admin",
    username: "john_pond1",
  },
  {
    accountStatus: "suspended",
    country: "CA",
    role: "user",
    username: "anne.m15",
  },
  {
    accountStatus: "pending",
    country: "US",
    role: "moderator",
    username: "joe_dirte",
  },
  {accountStatus: "active", country: "GB", role: "user", username: "sam.lee"},
]

const columnHelper = createColumnHelper<User>()

const columns = [
  columnHelper.accessor("username", {header: "Username"}),
  columnHelper.accessor("role", {header: "Role"}),
  columnHelper.accessor("accountStatus", {header: "Account Status"}),
  columnHelper.accessor("country", {header: "Country"}),
]

export function TableToolbarDemo() {
  const [globalFilter, setGlobalFilter] = useState("")

  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    state: {globalFilter},
  })

  return (
    <Table.Root>
      <TableToolbar.Root>
        <TableToolbar.Start>
          <TextInput
            aria-label="Search users"
            className="w-56"
            onValueChange={setGlobalFilter}
            placeholder="Search..."
            startIcon={Search}
            value={globalFilter}
          />
        </TableToolbar.Start>
        <TableToolbar.End>
          <Button variant="outline">Export</Button>
        </TableToolbar.End>
      </TableToolbar.Root>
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
    </Table.Root>
  )
}
