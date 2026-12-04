import {SegmentedControl} from "@qualcomm-ui/react/segmented-control"

export function SegmentedControlDisabledDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-4">
      {/* preview */}
      <SegmentedControl.Root defaultValue={["chart"]} disabled>
        <SegmentedControl.Item text="Chart" value="chart" />
        <SegmentedControl.Item text="Table" value="table" />
        <SegmentedControl.Item text="Map" value="map" />
      </SegmentedControl.Root>
      <SegmentedControl.Root defaultValue={["chart"]}>
        <SegmentedControl.Item text="Chart" value="chart" />
        <SegmentedControl.Item text="Table" value="table" />
        <SegmentedControl.Item disabled text="Map" value="map" />
      </SegmentedControl.Root>
      {/* preview */}
    </div>
  )
}
