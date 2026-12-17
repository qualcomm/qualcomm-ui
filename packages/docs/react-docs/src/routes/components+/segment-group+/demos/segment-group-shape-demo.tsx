import type {ReactElement} from "react"

import type {QdsSegmentGroupShape} from "@qualcomm-ui/qds-core/segment-group"
import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupShapeDemo(): ReactElement {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* preview */}
      {(["square", "rounded"] as QdsSegmentGroupShape[]).map((shape) => (
        <SegmentGroup.Root
          key={shape}
          aria-label={`View (${shape})`}
          defaultValue="chart"
          shape={shape}
        >
          <SegmentGroup.Item value="chart">Chart</SegmentGroup.Item>
          <SegmentGroup.Item value="table">Table</SegmentGroup.Item>
          <SegmentGroup.Item value="map">Map</SegmentGroup.Item>
        </SegmentGroup.Root>
      ))}
      {/* preview */}
    </div>
  )
}
