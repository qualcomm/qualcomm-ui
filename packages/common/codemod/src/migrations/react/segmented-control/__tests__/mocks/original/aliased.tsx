import {SegmentedControl as SC} from "@qualcomm-ui/react/segmented-control"

export const items = ["a", "b"].map((value) => (
  <SC.Item key={value} text={value.toUpperCase()} value={value} />
))

export type RootComponent = typeof SC.Root
