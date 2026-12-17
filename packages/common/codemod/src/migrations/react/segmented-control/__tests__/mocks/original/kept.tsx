import {useState} from "react"

import {SegmentedControl} from "@qualcomm-ui/react/segmented-control"

export function Demo(props: {multiple: boolean}) {
  const [value, setValue] = useState<string[]>(["a"])
  return (
    <>
      <SegmentedControl.Root defaultValue={["a", "b"]} multiple>
        <SegmentedControl.Item text="A" value="a" />
      </SegmentedControl.Root>
      <SegmentedControl.Root onValueChange={setValue} value={value}>
        <SegmentedControl.Item text="A" value="a" />
      </SegmentedControl.Root>
      <SegmentedControl.Root {...props}>
        <SegmentedControl.Item text="A" value="a" />
      </SegmentedControl.Root>
      <SegmentedControl.Root defaultValue={["b"]}>
        <SegmentedControl.Item text="B" value="b" />
      </SegmentedControl.Root>
    </>
  )
}
