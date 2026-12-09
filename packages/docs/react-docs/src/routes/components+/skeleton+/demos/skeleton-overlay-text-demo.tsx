import {type ReactElement, useState} from "react"

import {Skeleton} from "@qualcomm-ui/react/skeleton"
import {Switch} from "@qualcomm-ui/react/switch"

export function SkeletonOverlayTextDemo(): ReactElement {
  const [loading, setLoading] = useState<boolean>(true)

  return (
    <div className="flex w-80 flex-col gap-6">
      <Switch checked={loading} label="Loading" onCheckedChange={setLoading} />

      {/* preview */}
      <Skeleton.OverlayProvider loading={loading}>
        <div aria-busy={loading} className="flex flex-col gap-2">
          <div className="flex flex-col">
            <Skeleton.Overlay variant="text">
              <span className="text-neutral-primary font-body-md-bold">
                John Doe
              </span>
            </Skeleton.Overlay>
            <Skeleton.Overlay variant="text">
              <span className="text-neutral-secondary font-body-sm">
                Software Engineer
              </span>
            </Skeleton.Overlay>
          </div>
          <Skeleton.Overlay variant="text">
            <p className="text-neutral-primary font-body-sm">
              Shipped the new onboarding flow today. Thanks to everyone who
              reviewed the designs and tested the early builds.
            </p>
          </Skeleton.Overlay>
        </div>
      </Skeleton.OverlayProvider>
      {/* preview */}
    </div>
  )
}
