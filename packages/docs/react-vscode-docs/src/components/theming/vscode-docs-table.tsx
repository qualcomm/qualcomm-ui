import type {ReactElement, ReactNode} from "react"

import {Table} from "@qualcomm-ui/react/table"

export function VscodeDocsTable({
  children,
}: {
  children: ReactNode
}): ReactElement {
  return (
    <div className="mdx table-wrapper">
      <Table.Root className="mdx" size="sm">
        <Table.Table className="mdx">{children}</Table.Table>
      </Table.Root>
    </div>
  )
}
