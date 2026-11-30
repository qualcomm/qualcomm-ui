import type {ComponentProps} from "react"

import type {Table} from "@qualcomm-ui/react/table"
import type {TablePagination, UseTablePaginationOptions} from "@qualcomm-ui/react/table-pagination"

export type FooterProps = ComponentProps<typeof TablePagination>

export interface DataTableProps {
  pagination?: UseTablePaginationOptions
}
