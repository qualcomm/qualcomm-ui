import type {
  QdsSegmentedControlEmphasis,
  QdsSegmentedControlSize,
} from "@qualcomm-ui/qds-core/segmented-control"
import type {
  SegmentedControlItemProps,
  SegmentedControlRootProps,
} from "@qualcomm-ui/react/segmented-control"

export interface ViewSwitcherProps extends SegmentedControlRootProps {
  emphasis?: QdsSegmentedControlEmphasis
  items: SegmentedControlItemProps[]
  size?: QdsSegmentedControlSize
}

export type {SegmentedControlItemProps as ViewSwitcherItemProps} from "@qualcomm-ui/react/segmented-control"
export type {QdsSegmentedControlLayout} from "@qualcomm-ui/qds-core/segmented-control"
