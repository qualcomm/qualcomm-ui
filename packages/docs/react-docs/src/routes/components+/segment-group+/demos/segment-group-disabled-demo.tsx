import type {ReactElement} from "react"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupDisabledDemo(): ReactElement {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* preview */}
      <SegmentGroup.Root
        aria-label="View (disabled group)"
        defaultValue="chart"
        disabled
      >
        <SegmentGroup.Item value="chart">Chart</SegmentGroup.Item>
        <SegmentGroup.Item value="table">Table</SegmentGroup.Item>
        <SegmentGroup.Item value="map">Map</SegmentGroup.Item>
      </SegmentGroup.Root>
      <SegmentGroup.Root aria-label="View (disabled item)" defaultValue="chart">
        <SegmentGroup.Item value="chart">Chart</SegmentGroup.Item>
        <SegmentGroup.Item value="table">Table</SegmentGroup.Item>
        <SegmentGroup.Item disabled value="map">
          Map
        </SegmentGroup.Item>
      </SegmentGroup.Root>
      {/* preview */}
    </div>
  )
}
