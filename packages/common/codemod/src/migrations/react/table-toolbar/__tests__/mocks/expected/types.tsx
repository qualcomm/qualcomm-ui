import type {ComponentProps} from "react"

import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar, type TableToolbarRootProps} from "@qualcomm-ui/react/table-toolbar"

export type ActionBarProps = TableToolbarRootProps & {label: string}

export type ActionBarElementProps = ComponentProps<typeof TableToolbar.Root>

export function ActionBar({label, ...props}: ActionBarProps) {
  return (
    <Table.Root>
      <TableToolbar.Root {...props}><TableToolbar.Start>{label}</TableToolbar.Start></TableToolbar.Root>
    </Table.Root>
  )
}
