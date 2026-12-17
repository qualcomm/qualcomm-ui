import type {ReactElement} from "react"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupCompositeDemo(): ReactElement {
  return (
    // preview
    <SegmentGroup.Root aria-label="View" defaultValue="chart">
      <SegmentGroup.ItemRoot value="chart">
        <SegmentGroup.ItemText>Chart</SegmentGroup.ItemText>
        <SegmentGroup.HiddenInput />
      </SegmentGroup.ItemRoot>
      <SegmentGroup.ItemRoot value="table">
        <SegmentGroup.ItemText>Table</SegmentGroup.ItemText>
        <SegmentGroup.HiddenInput />
      </SegmentGroup.ItemRoot>
      <SegmentGroup.ItemRoot value="map">
        <SegmentGroup.ItemText>Map</SegmentGroup.ItemText>
        <SegmentGroup.HiddenInput />
      </SegmentGroup.ItemRoot>
    </SegmentGroup.Root>
    // preview
  )
}
