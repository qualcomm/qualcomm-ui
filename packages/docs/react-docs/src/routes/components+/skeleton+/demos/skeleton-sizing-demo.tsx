import type {ReactElement} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

export function SkeletonSizingDemo(): ReactElement {
  return (
    <div className="flex w-80 flex-col gap-4">
      {/* preview */}
      <Skeleton.Bar className="h-40 rounded-lg" />
      <div className="flex items-center gap-3">
        <Skeleton.Circle className="w-6" />
        <Skeleton.Bar className="h-3 w-32" />
      </div>
      {/* preview */}
    </div>
  )
}
