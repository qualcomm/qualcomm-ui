import type {ComponentProps} from "react"

import {Table, type TableTitleBarProps} from "@qualcomm-ui/react/table"

export type TitleProps = TableTitleBarProps & {title: string}

export type TitleElementProps = ComponentProps<typeof Table.TitleBar>

export function Title({title, ...props}: TitleProps) {
  return (
    <Table.Root>
      <Table.TitleBar {...props}>{title}</Table.TitleBar>
    </Table.Root>
  )
}
