import type {ReactElement} from "react"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupOrientationDemo(): ReactElement {
  return (
    // preview
    <SegmentGroup.Root
      aria-label="View"
      defaultValue="chart"
      orientation="vertical"
    >
      <SegmentGroup.Item value="chart">Chart</SegmentGroup.Item>
      <SegmentGroup.Item value="table">Table</SegmentGroup.Item>
      <SegmentGroup.Item value="map">Map</SegmentGroup.Item>
    </SegmentGroup.Root>
    // preview
  )
}
