import {Table, useReactTable} from "@qualcomm-ui/react/table"
import {useTablePagination} from "@qualcomm-ui/react/table-pagination"

export function usePaginatedTable(options: Options) {
  const table = useReactTable(options)
  return {pagination: useTablePagination(table, {totalCount: 100}), table}
}
