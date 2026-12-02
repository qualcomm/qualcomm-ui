import type {ComponentProps} from "react"

import {Table, type TableActionBarProps} from "@qualcomm-ui/react/table"

export type ActionBarProps = TableActionBarProps & {label: string}

export type ActionBarElementProps = ComponentProps<typeof Table.ActionBar>

export function ActionBar({label, ...props}: ActionBarProps) {
  return (
    <Table.Root>
      <Table.ActionBar {...props}>{label}</Table.ActionBar>
    </Table.Root>
  )
}
