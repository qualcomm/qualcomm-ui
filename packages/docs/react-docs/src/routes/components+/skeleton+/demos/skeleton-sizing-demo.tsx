import type {ReactElement} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

export function SkeletonSizingDemo(): ReactElement {
  return (
    <div className="flex w-80 flex-col gap-4">
      {/* preview */}
      <Skeleton.Box className="h-16 rounded-md" />
      <div className="flex items-center gap-3">
        <Skeleton.Circle className="w-8" />
        <Skeleton.Box className="h-4 w-32" />
      </div>
      {/* preview */}
    </div>
  )
}
