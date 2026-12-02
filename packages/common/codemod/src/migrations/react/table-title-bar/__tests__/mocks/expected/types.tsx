import type {ComponentProps} from "react"

import {Table} from "@qualcomm-ui/react/table"
import {TableTitleBar, type TableTitleBarRootProps} from "@qualcomm-ui/react/table-title-bar"

export type TitleProps = TableTitleBarRootProps & {title: string}

export type TitleElementProps = ComponentProps<typeof TableTitleBar.Root>

export function Title({title, ...props}: TitleProps) {
  return (
    <Table.Root>
      <TableTitleBar.Root {...props}>{title}</TableTitleBar.Root>
    </Table.Root>
  )
}
