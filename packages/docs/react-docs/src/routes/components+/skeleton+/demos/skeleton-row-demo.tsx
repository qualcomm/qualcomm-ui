import type {ReactElement} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

export function SkeletonRowDemo(): ReactElement {
  return (
    <div className="w-full max-w-2xl">
      {/* preview */}
      {Array.from({length: 5}, (_, index) => (
        <Skeleton.Row key={index} columns={4} />
      ))}
      {/* preview */}
    </div>
  )
}
