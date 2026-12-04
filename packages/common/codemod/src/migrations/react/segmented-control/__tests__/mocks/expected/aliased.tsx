import {SegmentGroup as SC} from "@qualcomm-ui/react/segment-group"

export const items = ["a", "b"].map((value) => (
  <SC.Item key={value} value={value}>{value.toUpperCase()}</SC.Item>
))

export type RootComponent = typeof SC.Root
