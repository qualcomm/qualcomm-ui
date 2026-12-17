import type {QdsSegmentGroupEmphasis, QdsSegmentGroupSize} from "@qualcomm-ui/qds-core/segment-group"
import type {SegmentGroupItemProps, SegmentGroupRootProps} from "@qualcomm-ui/react/segment-group"

export interface ViewSwitcherProps extends SegmentGroupRootProps {
  emphasis?: QdsSegmentGroupEmphasis
  items: SegmentGroupItemProps[]
  size?: QdsSegmentGroupSize
}

export type {SegmentGroupItemProps as ViewSwitcherItemProps} from "@qualcomm-ui/react/segment-group"
export type {QdsSegmentGroupLayout as QdsSegmentedControlLayout} from "@qualcomm-ui/qds-core/segment-group"
