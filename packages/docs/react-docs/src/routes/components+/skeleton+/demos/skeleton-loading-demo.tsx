import {type ReactElement, useState} from "react"

import {Avatar} from "@qualcomm-ui/react/avatar"
import {Skeleton} from "@qualcomm-ui/react/skeleton"
import {Switch} from "@qualcomm-ui/react/switch"

export function SkeletonLoadingDemo(): ReactElement {
  const [loading, setLoading] = useState<boolean>(true)

  return (
    <div className="flex w-80 flex-col gap-6">
      <Switch checked={loading} label="Loading" onCheckedChange={setLoading} />

      {/* preview */}
      <div aria-busy={loading} className="flex items-center gap-4">
        {loading ? (
          <>
            <Skeleton.Circle className="w-12" />
            <Skeleton.Text className="font-body-md-bold" lines={2} />
          </>
        ) : (
          <>
            <Avatar.Root>
              <Avatar.Image alt="John Doe" src="/images/avatar-man.png" />
              <Avatar.Content>J</Avatar.Content>
            </Avatar.Root>
            <div className="flex flex-col">
              <span className="text-neutral-primary font-body-md-bold">
                John Doe
              </span>
              <span className="text-neutral-secondary font-body-sm">
                Software Engineer
              </span>
            </div>
          </>
        )}
      </div>
      {/* preview */}
    </div>
  )
}
