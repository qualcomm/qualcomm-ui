import {
  SegmentGroupContext,
  type SegmentGroupContextProps,
} from "./segment-group-context.js"
import {
  SegmentGroupHiddenInput,
  type SegmentGroupHiddenInputProps,
} from "./segment-group-hidden-input.js"
import {
  SegmentGroupItemRoot,
  type SegmentGroupItemRootProps,
} from "./segment-group-item-root.js"
import {
  SegmentGroupItemText,
  type SegmentGroupItemTextProps,
} from "./segment-group-item-text.js"
import {
  SegmentGroupItem,
  type SegmentGroupItemProps,
} from "./segment-group-item.js"
import {
  SegmentGroupRoot,
  type SegmentGroupRootProps,
} from "./segment-group-root.js"

export * from "./qds-segment-group-context.js"

export type {
  SegmentGroupContextProps,
  SegmentGroupHiddenInputProps,
  SegmentGroupItemProps,
  SegmentGroupItemRootProps,
  SegmentGroupItemTextProps,
  SegmentGroupRootProps,
}

type SegmentGroupComponent = {
  /**
   * Render prop that provides the current segment group API context.
   */
  Context: typeof SegmentGroupContext
  /**
   * A segment group item's hidden input. Renders an `<input type="radio">`
   * element.
   */
  HiddenInput: typeof SegmentGroupHiddenInput
  /**
   * A segment group item with its text and hidden input. Renders a `<label>`
   * element by default.
   */
  Item: typeof SegmentGroupItem
  /**
   * A segment group item container. Renders a `<label>` element by default.
   */
  ItemRoot: typeof SegmentGroupItemRoot
  /**
   * A segment group item's text. Renders a `<span>` element by default.
   */
  ItemText: typeof SegmentGroupItemText
  /**
   * Groups the segment group's items. Renders a `<fieldset>`
   * element by default.
   */
  Root: typeof SegmentGroupRoot
}

export const SegmentGroup: SegmentGroupComponent = {
  Context: SegmentGroupContext,
  HiddenInput: SegmentGroupHiddenInput,
  Item: SegmentGroupItem,
  ItemRoot: SegmentGroupItemRoot,
  ItemText: SegmentGroupItemText,
  Root: SegmentGroupRoot,
}
