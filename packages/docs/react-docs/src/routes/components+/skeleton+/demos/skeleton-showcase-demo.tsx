import type {ReactElement} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

export function SkeletonShowcaseDemo(): ReactElement {
  return (
    <div className="w-80">
      {/* preview */}
      <div className="flex items-center gap-3">
        <Skeleton.Circle className="w-12" />
        <Skeleton.Block className="h-12" />
      </div>
      {/* preview */}
    </div>
  )
}
