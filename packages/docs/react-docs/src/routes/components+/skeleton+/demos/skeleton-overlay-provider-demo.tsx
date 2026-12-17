import {type ReactElement, useState} from "react"

import {User} from "lucide-react"

import {Avatar} from "@qualcomm-ui/react/avatar"
import {Card} from "@qualcomm-ui/react/card"
import {Skeleton} from "@qualcomm-ui/react/skeleton"
import {Switch} from "@qualcomm-ui/react/switch"

export function SkeletonOverlayProviderDemo(): ReactElement {
  const [loading, setLoading] = useState<boolean>(true)

  return (
    <div className="flex w-80 flex-col gap-6">
      <Switch checked={loading} label="Loading" onCheckedChange={setLoading} />

      {/* preview */}
      <Skeleton.OverlayProvider loading={loading}>
        <Card.Root aria-busy={loading} className="w-72" variant="outline">
          <Card.Media>
            <Skeleton.Overlay className="rounded-full">
              <Card.Avatar>
                <Avatar.Content icon={User} />
              </Card.Avatar>
            </Skeleton.Overlay>
          </Card.Media>
          <Card.Content>
            <Card.Heading>
              <Skeleton.Overlay variant="text">
                <Card.HeadingText>Card Title</Card.HeadingText>
              </Skeleton.Overlay>
              <Skeleton.Overlay variant="text">
                <Card.SubheadingText>Subheading</Card.SubheadingText>
              </Skeleton.Overlay>
            </Card.Heading>
            <Skeleton.Overlay variant="text">
              <Card.SubheadingText>Paragraph Subheading</Card.SubheadingText>
            </Skeleton.Overlay>
            <Skeleton.Overlay variant="text">
              <Card.ParagraphText>
                This is a small card with media, header, body text, and a footer
                with actions.
              </Card.ParagraphText>
            </Skeleton.Overlay>
          </Card.Content>
          <Card.Footer>
            <Skeleton.Overlay>
              <Card.Button variant="secondary">Cancel</Card.Button>
            </Skeleton.Overlay>
            <Skeleton.Overlay>
              <Card.Button variant="primary">Confirm</Card.Button>
            </Skeleton.Overlay>
          </Card.Footer>
        </Card.Root>
      </Skeleton.OverlayProvider>
      {/* preview */}
    </div>
  )
}
