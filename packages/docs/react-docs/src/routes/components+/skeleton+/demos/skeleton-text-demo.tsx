import type {ReactElement} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

export function SkeletonTextDemo(): ReactElement {
  return (
    <div className="flex w-80 flex-col gap-6">
      {/* preview */}
      <Skeleton.Text className="font-body-lg" lines={4} />
      <Skeleton.Text lines={2} style={{fontSize: 32, lineHeight: 1.5}} />
      {/* preview */}
    </div>
  )
}
