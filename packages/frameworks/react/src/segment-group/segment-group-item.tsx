// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement, ReactNode} from "react"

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

export interface SegmentGroupItemProps extends SegmentGroupItemRootProps {
  /**
   * {@link https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label aria-label}
   * attribute, forwarded to the hidden input element. Required when the item
   * only renders an icon.
   */
  "aria-label"?: string | undefined

  /**
   * {@link https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-labelledby aria-labelledby}
   * attribute, forwarded to the hidden input element. If you provide
   * {@link children}, omit this prop.
   */
  "aria-labelledby"?: string | undefined

  /**
   * The item's content, rendered inside the text element.
   */
  children?: ReactNode

  /**
   * Props applied to the hidden input element.
   * @inheritDoc
   */
  hiddenInputProps?: SegmentGroupHiddenInputProps

  /**
   * Props applied to the text element.
   * @inheritDoc
   */
  textProps?: SegmentGroupItemTextProps
}

/**
 * A segment group item with its text and hidden input. Renders a `<label>`
 * element by default.
 */
export function SegmentGroupItem({
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  children,
  hiddenInputProps: hiddenInputPropsProp,
  textProps,
  ...props
}: SegmentGroupItemProps): ReactElement {
  const hiddenInputProps: SegmentGroupHiddenInputProps = {
    ...hiddenInputPropsProp,
  }
  if (ariaLabel !== undefined) {
    hiddenInputProps["aria-label"] = ariaLabel
  }
  if (ariaLabelledBy !== undefined) {
    hiddenInputProps["aria-labelledby"] = ariaLabelledBy
  }

  return (
    <SegmentGroupItemRoot {...props}>
      {children ? (
        <SegmentGroupItemText {...textProps}>{children}</SegmentGroupItemText>
      ) : null}
      <SegmentGroupHiddenInput {...hiddenInputProps} />
    </SegmentGroupItemRoot>
  )
}
