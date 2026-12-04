// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement, ReactNode} from "react"

import {useRadioItemLabel} from "@qualcomm-ui/react-core/radio"
import {
  type ElementRenderProp,
  type IdProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {useQdsSegmentGroupContext} from "./qds-segment-group-context.js"

export interface SegmentGroupItemTextProps
  extends IdProp, ElementRenderProp<"span"> {
  /**
   * React {@link https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children children} prop.
   */
  children?: ReactNode
}

/**
 * A segment group item's text. Renders a `<span>` element by default.
 */
export function SegmentGroupItemText({
  children,
  id,
  ...props
}: SegmentGroupItemTextProps): ReactElement {
  const qdsContext = useQdsSegmentGroupContext()
  const mergedProps = mergeProps(
    useRadioItemLabel({id}),
    qdsContext.getItemTextBindings(),
    props,
  )

  return (
    <PolymorphicElement as="span" {...mergedProps}>
      {children}
    </PolymorphicElement>
  )
}
