import type {ReactElement} from "react"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupSimpleDemo(): ReactElement {
  return (
    // preview
    <SegmentGroup.Root aria-label="View" defaultValue="chart">
      <SegmentGroup.Item value="chart">Chart</SegmentGroup.Item>
      <SegmentGroup.Item value="table">Table</SegmentGroup.Item>
      <SegmentGroup.Item value="map">Map</SegmentGroup.Item>
    </SegmentGroup.Root>
    // preview
  )
}
