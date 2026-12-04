import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export const views = (
  <SegmentGroup.Root defaultValue="grid">
    <SegmentGroup.Item value="grid">Grid</SegmentGroup.Item>
  </SegmentGroup.Root>
)

export const sort = (
  <SegmentGroup.Root defaultValue="asc">
    <SegmentGroup.Item value="asc">Ascending</SegmentGroup.Item>
  </SegmentGroup.Root>
)
