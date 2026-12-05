import type {ReactElement} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

export function SkeletonShowcaseDemo(): ReactElement {
  return (
    <div className="w-80">
      {/* preview */}
      <div className="flex items-center gap-3">
        <Skeleton.Circle />
        <Skeleton.Text lines={2} />
      </div>
      {/* preview */}
    </div>
  )
}
