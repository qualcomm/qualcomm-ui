import {type ReactElement, useState} from "react"

import {Avatar} from "@qualcomm-ui/react/avatar"
import {Skeleton} from "@qualcomm-ui/react/skeleton"
import {Switch} from "@qualcomm-ui/react/switch"

export function SkeletonOverlayDemo(): ReactElement {
  const [loading, setLoading] = useState<boolean>(true)

  return (
    <div className="flex w-80 flex-col gap-6">
      <Switch checked={loading} label="Loading" onCheckedChange={setLoading} />

      {/* preview */}
      <div aria-busy={loading} className="flex items-center gap-4">
        <Skeleton.Overlay className="rounded-full" loading={loading}>
          <Avatar.Root>
            <Avatar.Image alt="John Doe" src="/images/avatar-man.png" />
            <Avatar.Content>J</Avatar.Content>
          </Avatar.Root>
        </Skeleton.Overlay>
        <div className="flex flex-col gap-1">
          <Skeleton.Overlay loading={loading}>
            <span className="text-neutral-primary font-body-md-bold">
              John Doe
            </span>
          </Skeleton.Overlay>
          <Skeleton.Overlay loading={loading}>
            <span className="text-neutral-secondary font-body-sm">
              Software Engineer
            </span>
          </Skeleton.Overlay>
        </div>
      </div>
      {/* preview */}
    </div>
  )
}
