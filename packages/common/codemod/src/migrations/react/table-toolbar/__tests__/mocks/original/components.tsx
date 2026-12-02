import {RefreshCw, Search} from "lucide-react"

import {Button} from "@qualcomm-ui/react/button"
import {ProgressRing} from "@qualcomm-ui/react/progress-ring"
import {Table} from "@qualcomm-ui/react/table"
import {TextInput} from "@qualcomm-ui/react/text-input"

export function Demo({isFetching}: {isFetching: boolean}) {
  return (
    <Table.Root>
      <Table.ActionBar className="gap-8">
        <TextInput placeholder="Search" startIcon={Search} />
        <Button startIcon={RefreshCw} variant="outline">
          Refresh
        </Button>

        {isFetching ? <ProgressRing size="xs" /> : null}
      </Table.ActionBar>
      <Table.ScrollContainer>
        <Table.Table />
      </Table.ScrollContainer>
    </Table.Root>
  )
}

export function Compact() {
  return (
    <Table.Root>
      <Table.ActionBar><Button>Refresh</Button></Table.ActionBar>
      <Table.ActionBar />
      <Table.ActionBar></Table.ActionBar>
    </Table.Root>
  )
}
