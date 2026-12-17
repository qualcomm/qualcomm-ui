import {type ReactElement, useState} from "react"

import {Button} from "@qualcomm-ui/react/button"
import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export function SegmentGroupControlledDemo(): ReactElement {
  const [value, setValue] = useState<string | null>("staging")

  return (
    <div className="flex flex-col items-center gap-4">
      {/* preview */}
      <SegmentGroup.Root
        aria-label="Environment"
        onValueChange={(nextValue) => {
          console.log("Selected value:", nextValue ?? "<none>")
          setValue(nextValue)
        }}
        value={value}
      >
        <SegmentGroup.Item value="prod">Production</SegmentGroup.Item>
        <SegmentGroup.Item value="staging">Staging</SegmentGroup.Item>
        <SegmentGroup.Item value="dev">Development</SegmentGroup.Item>
        <SegmentGroup.Item value="qa">QA</SegmentGroup.Item>
      </SegmentGroup.Root>
      <div className="flex items-center gap-4">
        <output className="font-body-sm text-neutral-primary">
          Selected: {value ?? "None"}
        </output>
        <Button onClick={() => setValue(null)} size="sm" variant="outline">
          Clear
        </Button>
      </div>
      {/* preview */}
    </div>
  )
}
