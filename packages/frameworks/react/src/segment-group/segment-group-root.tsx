// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactElement, type ReactNode, useMemo} from "react"

import {
  type RadioApiProps,
  type RadioOrientation,
  splitRadioProps,
} from "@qualcomm-ui/core/radio"
import {
  createQdsSegmentGroupApi,
  type QdsSegmentGroupApiProps,
} from "@qualcomm-ui/qds-core/segment-group"
import {useOnDestroy} from "@qualcomm-ui/react-core/effects"
import {normalizeProps} from "@qualcomm-ui/react-core/machine"
import {RadioContextProvider, useRadio} from "@qualcomm-ui/react-core/radio"
import {useControlledId} from "@qualcomm-ui/react-core/state"
import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {QdsSegmentGroupContextProvider} from "./qds-segment-group-context.js"

export interface SegmentGroupRootProps
  extends
    Omit<RadioApiProps, "invalid" | "orientation">,
    QdsSegmentGroupApiProps,
    Omit<ElementRenderProp<"fieldset">, "defaultValue" | "dir" | "disabled"> {
  /**
   * React {@link https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children children} prop.
   */
  children?: ReactNode

  /**
   * Orientation of the segment group.
   *
   * @default 'horizontal'
   */
  orientation?: RadioOrientation | undefined
}

/**
 * Groups the segment group's items. Renders a `<fieldset>` element by default.
 */
export function SegmentGroupRoot({
  children,
  density,
  emphasis,
  id,
  layout,
  orientation = "horizontal",
  shape,
  size,
  ...props
}: SegmentGroupRootProps): ReactElement {
  const [radioProps, localProps] = splitRadioProps({...props, orientation})
  const context = useRadio(radioProps)
  const qdsContext = useMemo(
    () =>
      createQdsSegmentGroupApi(
        {density, emphasis, layout, shape, size},
        normalizeProps,
      ),
    [density, emphasis, layout, shape, size],
  )
  const mergedProps = mergeProps(
    context.getGroupBindings({
      id: useControlledId(id),
      onDestroy: useOnDestroy(),
    }),
    qdsContext.getRootBindings(),
    localProps,
  )

  return (
    <QdsSegmentGroupContextProvider value={qdsContext}>
      <RadioContextProvider value={context}>
        <PolymorphicElement as="fieldset" {...mergedProps}>
          {children}
        </PolymorphicElement>
      </RadioContextProvider>
    </QdsSegmentGroupContextProvider>
  )
}
