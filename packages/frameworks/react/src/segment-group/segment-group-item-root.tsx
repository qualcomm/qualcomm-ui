// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement, ReactNode} from "react"

import type {RadioItemContext} from "@qualcomm-ui/core/radio"
import type {LucideIconOrElement} from "@qualcomm-ui/react-core/lucide"
import {
  RadioItemContextProvider,
  useRadioItem,
} from "@qualcomm-ui/react-core/radio"
import {
  type ElementRenderProp,
  type IdProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {IconOrNode} from "@qualcomm-ui/react/icon"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {useQdsSegmentGroupContext} from "./qds-segment-group-context.js"

export interface SegmentGroupItemRootProps
  extends RadioItemContext, IdProp, ElementRenderProp<"label"> {
  /**
   * React {@link https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children children} prop.
   */
  children?: ReactNode

  /**
   * Icon, positioned before the item text if there is one.
   */
  icon?: LucideIconOrElement
}

/**
 * A segment group item container. Renders a `<label>` element by default.
 */
export function SegmentGroupItemRoot({
  children,
  disabled,
  icon,
  id,
  value,
  ...props
}: SegmentGroupItemRootProps): ReactElement {
  const qdsContext = useQdsSegmentGroupContext()
  const {bindings, itemContext} = useRadioItem({disabled, id, value})
  const mergedProps = mergeProps(bindings, qdsContext.getItemBindings(), props)

  return (
    <RadioItemContextProvider value={itemContext}>
      <PolymorphicElement as="label" {...mergedProps}>
        {icon ? <IconOrNode icon={icon} /> : null}
        {children}
      </PolymorphicElement>
    </RadioItemContextProvider>
  )
}
