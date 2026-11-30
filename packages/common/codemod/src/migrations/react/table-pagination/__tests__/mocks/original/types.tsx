import type {ComponentProps} from "react"

import type {Table, UseTablePaginationOptions} from "@qualcomm-ui/react/table"

export type FooterProps = ComponentProps<typeof Table.Pagination>

export interface DataTableProps {
  pagination?: UseTablePaginationOptions
}
