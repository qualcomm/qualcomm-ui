import {Map} from "lucide-react"

import {SegmentedControl} from "@qualcomm-ui/react/segmented-control"

export function Demo({label}: {label: string}) {
  return (
    <SegmentedControl.Root defaultValue={["chart"]} layout="fill" size="sm">
      <SegmentedControl.Item text="Chart" value="chart" />
      <SegmentedControl.Item aria-label="Map" icon={Map} value="map" />
      <SegmentedControl.Item
        disabled
        text={label}
        value="label"
      />
      <SegmentedControl.Item text=" Padded " value="padded" />
      <SegmentedControl.ItemRoot value="table">
        <SegmentedControl.ItemText>Table</SegmentedControl.ItemText>
        <SegmentedControl.HiddenInput />
      </SegmentedControl.ItemRoot>
    </SegmentedControl.Root>
  )
}

export function Empty() {
  return (
    <SegmentedControl.Root defaultValue={[]} multiple={false} value={null}>
      <SegmentedControl.Item text="A" value="a" />
    </SegmentedControl.Root>
  )
}
