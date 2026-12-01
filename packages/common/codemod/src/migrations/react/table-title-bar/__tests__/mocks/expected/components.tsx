import {Badge} from "@qualcomm-ui/react/badge"
import {Table} from "@qualcomm-ui/react/table"
import {TableTitleBar} from "@qualcomm-ui/react/table-title-bar"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export function Demo({count}: {count: number}) {
  return (
    <Table.Root size="lg">
      <TableTitleBar.Root className="px-4">
        <h2>Devices</h2>
        <Badge>{count}</Badge>
      </TableTitleBar.Root>
      <TableToolbar.Root />
      <Table.ScrollContainer>
        <Table.Table />
      </Table.ScrollContainer>
    </Table.Root>
  )
}
