import {Button} from "@qualcomm-ui/react/button"
import {
  Table as QuiTable,
  type TableActionBarProps as ActionBarProps,
} from "@qualcomm-ui/react/table"
import {TableFilterBar} from "@qualcomm-ui/react/table-filters"

export function Toolbar(props: ActionBarProps) {
  return (
    <QuiTable.Root>
      <TableFilterBar />
      <QuiTable.ActionBar {...props}>
        <Button>Export</Button>
      </QuiTable.ActionBar>
    </QuiTable.Root>
  )
}
