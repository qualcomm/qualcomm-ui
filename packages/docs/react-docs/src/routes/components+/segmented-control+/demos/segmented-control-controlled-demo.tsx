import {useState} from "react"

import {Button} from "@qualcomm-ui/react/button"
import {SegmentedControl} from "@qualcomm-ui/react/segmented-control"

export function SegmentedControlControlledDemo() {
  const [value, setValue] = useState<string[] | null | undefined>(["staging"])

  return (
    <div className="flex flex-col items-center gap-4">
      {/* preview */}
      <SegmentedControl.Root
        multiple
        onValueChange={(values) => {
          console.log("Selected values:", values?.length ? values : "<none>")
          setValue(values)
        }}
        value={value}
      >
        <SegmentedControl.Item text="Production" value="prod" />
        <SegmentedControl.Item text="Staging" value="staging" />
        <SegmentedControl.Item text="Development" value="dev" />
        <SegmentedControl.Item text="QA" value="qa" />
      </SegmentedControl.Root>
      <div className="flex items-center gap-4">
        <output className="font-body-sm text-neutral-primary">
          Selected: {value?.length ? value.join(", ") : "None"}
        </output>
        <Button onClick={() => setValue([])} size="sm" variant="outline">
          Clear
        </Button>
      </div>
      {/* preview */}
    </div>
  )
}
