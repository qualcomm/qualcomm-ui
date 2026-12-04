import {Map} from "lucide-react"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function Demo({label}: {label: string}) {
  return (
    <SegmentGroup.Root defaultValue="chart" layout="fill" size="sm">
      <SegmentGroup.Item value="chart">Chart</SegmentGroup.Item>
      <SegmentGroup.Item aria-label="Map" icon={Map} value="map" />
      <SegmentGroup.Item
        disabled
        value="label"
      >
        {label}
      </SegmentGroup.Item>
      <SegmentGroup.Item value="padded">{" Padded "}</SegmentGroup.Item>
      <SegmentGroup.ItemRoot value="table">
        <SegmentGroup.ItemText>Table</SegmentGroup.ItemText>
        <SegmentGroup.HiddenInput />
      </SegmentGroup.ItemRoot>
    </SegmentGroup.Root>
  )
}

export function Empty() {
  return (
    <SegmentGroup.Root value={null}>
      <SegmentGroup.Item value="a">A</SegmentGroup.Item>
    </SegmentGroup.Root>
  )
}
