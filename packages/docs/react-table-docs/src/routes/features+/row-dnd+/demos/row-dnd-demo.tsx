import {useEffect, useMemo, useState} from "react"

import {type ColumnDef, getCoreRowModel} from "@qualcomm-ui/core/table"
import {Button} from "@qualcomm-ui/react/button"
import {ProgressRing} from "@qualcomm-ui/react/progress-ring"
import {RenderHeader, Table, useReactTable} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"
import {arrayMove} from "@qualcomm-ui/utils/array"

import {DraggableRow} from "./draggable-row"
import {type User, useUserData} from "./use-data"

export function RowDndDemo() {
  const {data = [], isFetching, refetch} = useUserData(10)

  // always memoize your data and columns
  const userColumns: ColumnDef<User>[] = useMemo(
    () => [
      {
        accessorKey: "username",
        header: "Username",
        id: "username",
      },
      {
        accessorKey: "role",
        header: "Role",
        id: "role",
        size: 120,
      },
      {
        accessorKey: "accountStatus",
        header: "Account Status",
        id: "accountStatus",
      },
      {
        accessorKey: "createdAt",
        header: "Account Created On",
        id: "createdAt",
        minSize: 205,
      },
      {
        accessorKey: "lastVisitedAt",
        header: "Last Visited At",
        id: "lastVisitedAt",
        minSize: 205,
      },
      {
        accessorKey: "visitCount",
        header: "Visit Count",
        id: "visitCount",
      },
    ],
    [],
  )

  const [mutableData, setMutableData] = useState<User[]>(data)

  useEffect(() => {
    setMutableData(data)
  }, [data])

  function reorderRow(sourceRowIndex: number, targetRowIndex: number) {
    setMutableData(arrayMove(mutableData, sourceRowIndex, targetRowIndex))
  }

  const regenerateData = () => refetch()

  const table = useReactTable({
    columns: userColumns,
    data: mutableData,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row.userId,
  })

  return (
    <Table.Root>
      <TableToolbar.Root>
        <TableToolbar.End>
          {isFetching ? <ProgressRing size="xs" /> : null}
          <Button onClick={() => void regenerateData()} variant="outline">
            Regenerate
          </Button>
        </TableToolbar.End>
      </TableToolbar.Root>
      <Table.ScrollContainer>
        <Table.Table>
          <Table.Header>
            {table.getHeaderGroups().map((headerGroup) => (
              <Table.Row key={headerGroup.id}>
                <Table.HeaderCell />
                {headerGroup.headers.map((header) => (
                  <Table.HeaderCell
                    key={header.id}
                    colSpan={header.colSpan}
                    style={{width: header.getSize()}}
                  >
                    <RenderHeader header={header} />
                  </Table.HeaderCell>
                ))}
              </Table.Row>
            ))}
          </Table.Header>
          <Table.Body>
            {table.getRowModel().rows.map((row) => (
              <DraggableRow key={row.id} reorderRow={reorderRow} row={row} />
            ))}
          </Table.Body>
        </Table.Table>
      </Table.ScrollContainer>
    </Table.Root>
  )
}
