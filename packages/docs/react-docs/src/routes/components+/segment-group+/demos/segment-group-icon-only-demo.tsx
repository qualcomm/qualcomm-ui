import type {ReactElement} from "react"

import {ChartArea, Map, Table} from "lucide-react"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupIconOnlyDemo(): ReactElement {
  return (
    // preview
    <SegmentGroup.Root aria-label="View" defaultValue="chart">
      <SegmentGroup.Item
        aria-label="Chart view"
        icon={ChartArea}
        value="chart"
      />
      <SegmentGroup.Item aria-label="Table view" icon={Table} value="table" />
      <SegmentGroup.Item aria-label="Map view" icon={Map} value="map" />
    </SegmentGroup.Root>
    // preview
  )
}
