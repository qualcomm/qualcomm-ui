import {SegmentGroup} from "@qualcomm-ui/react/segment-group"
import {SegmentedControl} from "@qualcomm-ui/react/segmented-control"

export const views = (
  <SegmentGroup.Root defaultValue="grid">
    <SegmentGroup.Item value="grid">Grid</SegmentGroup.Item>
  </SegmentGroup.Root>
)

export const sort = (
  <SegmentedControl.Root defaultValue={["asc"]}>
    <SegmentedControl.Item text="Ascending" value="asc" />
  </SegmentedControl.Root>
)
