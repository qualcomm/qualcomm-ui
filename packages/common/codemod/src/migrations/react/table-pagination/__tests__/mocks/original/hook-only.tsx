import {Table, useReactTable, useTablePagination} from "@qualcomm-ui/react/table"

export function usePaginatedTable(options: Options) {
  const table = useReactTable(options)
  return {pagination: useTablePagination(table, {totalCount: 100}), table}
}
