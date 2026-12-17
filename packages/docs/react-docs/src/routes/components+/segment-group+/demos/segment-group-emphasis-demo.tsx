import type {ReactElement} from "react"

import type {QdsSegmentGroupEmphasis} from "@qualcomm-ui/qds-core/segment-group"
import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupEmphasisDemo(): ReactElement {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* preview */}
      {(
        [
          "brand",
          "neutral",
          "inverse",
          "high-contrast",
        ] as QdsSegmentGroupEmphasis[]
      ).map((emphasis) => (
        <SegmentGroup.Root
          key={emphasis}
          aria-label={`View (${emphasis})`}
          defaultValue="chart"
          emphasis={emphasis}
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
