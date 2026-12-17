import type {ReactElement} from "react"

import {ChartArea, Map, Table} from "lucide-react"

import type {QdsSegmentGroupSize} from "@qualcomm-ui/qds-core/segment-group"
import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupDensityDemo(): ReactElement {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* preview */}
      {(["sm", "md"] as QdsSegmentGroupSize[]).map((size) => (
        <SegmentGroup.Root
          key={size}
          aria-label={`View (${size})`}
          defaultValue="chart"
          density="compact"
          size={size}
        >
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
      ))}
      {/* preview */}
      {(["sm", "md"] as QdsSegmentGroupSize[]).map((size) => (
        <SegmentGroup.Root
          key={size}
          aria-label={`View (${size})`}
          defaultValue="chart"
          density="compact"
          size={size}
        >
          <SegmentGroup.Item icon={ChartArea} value="chart" />
          <SegmentGroup.Item icon={Table} value="table" />
          <SegmentGroup.Item icon={Map} value="map" />
        </SegmentGroup.Root>
      ))}
    </div>
  )
}
