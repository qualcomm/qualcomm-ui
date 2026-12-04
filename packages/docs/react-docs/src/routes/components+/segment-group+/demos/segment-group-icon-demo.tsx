import type {ReactElement} from "react"

import {ChartArea, Map, Table} from "lucide-react"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupIconDemo(): ReactElement {
  return (
    // preview
    <SegmentGroup.Root aria-label="View" defaultValue="chart">
      <SegmentGroup.Item icon={ChartArea} value="chart">
        Chart
      </SegmentGroup.Item>
      <SegmentGroup.Item icon={Table} value="table">
        Table
      </SegmentGroup.Item>
      <SegmentGroup.Item icon={Map} value="map">
        Map
      </SegmentGroup.Item>
    </SegmentGroup.Root>
    // preview
  )
}
