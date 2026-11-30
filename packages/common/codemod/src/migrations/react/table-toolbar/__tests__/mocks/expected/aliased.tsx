import {Button} from "@qualcomm-ui/react/button"
import {
  Table as QuiTable
} from "@qualcomm-ui/react/table"
import {TableFilterBar} from "@qualcomm-ui/react/table-filters"
import {TableToolbar, type TableToolbarRootProps as ActionBarProps} from "@qualcomm-ui/react/table-toolbar"

export function Toolbar(props: ActionBarProps) {
  return (
    <QuiTable.Root>
      <TableFilterBar />
      <TableToolbar.Root {...props}>
        <TableToolbar.Start>
          <Button>Export</Button>
        </TableToolbar.Start>
      </TableToolbar.Root>
    </QuiTable.Root>
  )
}
