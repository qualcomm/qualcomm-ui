import type {ReactElement} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

export function SkeletonTextDemo(): ReactElement {
  return (
    <div className="w-80">
      {/* preview */}
      <Skeleton.Text lines={4} />
      {/* preview */}
    </div>
  )
}
