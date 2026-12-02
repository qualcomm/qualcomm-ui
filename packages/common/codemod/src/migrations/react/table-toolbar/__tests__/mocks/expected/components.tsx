import {RefreshCw, Search} from "lucide-react"

import {Button} from "@qualcomm-ui/react/button"
import {ProgressRing} from "@qualcomm-ui/react/progress-ring"
import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"
import {TextInput} from "@qualcomm-ui/react/text-input"

export function Demo({isFetching}: {isFetching: boolean}) {
  return (
    <Table.Root>
      <TableToolbar.Root className="gap-8">
        <TableToolbar.Start>
          <TextInput placeholder="Search" startIcon={Search} />
          <Button startIcon={RefreshCw} variant="outline">
            Refresh
          </Button>

          {isFetching ? <ProgressRing size="xs" /> : null}
        </TableToolbar.Start>
      </TableToolbar.Root>
      <Table.ScrollContainer>
        <Table.Table />
      </Table.ScrollContainer>
    </Table.Root>
  )
}

export function Compact() {
  return (
    <Table.Root>
      <TableToolbar.Root><TableToolbar.Start><Button>Refresh</Button></TableToolbar.Start></TableToolbar.Root>
      <TableToolbar.Root />
      <TableToolbar.Root></TableToolbar.Root>
    </Table.Root>
  )
}
