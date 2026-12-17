import type {ReactElement} from "react"

import {ChartArea, Map, Table} from "lucide-react"

import type {QdsSegmentGroupLayout} from "@qualcomm-ui/qds-core/segment-group"
import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupLayoutDemo(): ReactElement {
  return (
    <div className="flex w-full flex-col gap-4">
      {/* preview */}
      {(["hug", "fill"] as QdsSegmentGroupLayout[]).map((layout) => (
        <SegmentGroup.Root
          key={layout}
          aria-label={`View (${layout})`}
          defaultValue="chart"
          layout={layout}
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
    </div>
  )
}
