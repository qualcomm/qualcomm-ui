import {createColumnHelper, getCoreRowModel} from "@qualcomm-ui/core/table"
import {flexRender, Table, useReactTable} from "@qualcomm-ui/react/table"
import {TableTitleBar} from "@qualcomm-ui/react/table-title-bar"

interface Member {
  email: string
  name: string
  role: string
}

const data: Member[] = [
  {email: "jpond@example.com", name: "John Pond", role: "Owner"},
  {email: "amiller@example.com", name: "Anne Miller", role: "Editor"},
  {email: "jdirte@example.com", name: "Joe Dirte", role: "Viewer"},
]

const columnHelper = createColumnHelper<Member>()

const columns = [
  columnHelper.accessor("name", {header: "Name"}),
  columnHelper.accessor("email", {header: "Email"}),
  columnHelper.accessor("role", {header: "Role"}),
]

export function TableTitleBarDemo() {
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <Table.Root>
      <TableTitleBar.Root>
        <TableTitleBar.Heading>Team Members</TableTitleBar.Heading>
        <TableTitleBar.Description>
          Everyone with access to this workspace.
        </TableTitleBar.Description>
      </TableTitleBar.Root>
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
