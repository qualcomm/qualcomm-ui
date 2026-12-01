import {Button} from "@qualcomm-ui/react/button"
import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export function Demo() {
  return (
    <>
      <Table.Root>
        <TableToolbar.Root>
          <TableToolbar.End>
            <Button>Export</Button>
          </TableToolbar.End>
        </TableToolbar.Root>
      </Table.Root>
      <Table.Root>
        <Table.ActionBar>
          <Button>Export</Button>
        </Table.ActionBar>
      </Table.Root>
    </>
  )
}
