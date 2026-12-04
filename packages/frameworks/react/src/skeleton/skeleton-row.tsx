// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {qdsSkeletonApi} from "./qds-skeleton-context.js"
import {SkeletonBar} from "./skeleton-bar.js"

export interface SkeletonRowProps extends Omit<
  ElementRenderProp<"div">,
  "children"
> {
  /**
   * The number of bars to render side by side.
   *
   * @default 4
   */
  columns?: number
}

/**
 * A horizontal row of equal-width bars, typically a placeholder for table or
 * list rows. Renders a `<div>` element by default.
 */
export function SkeletonRow({
  columns = 4,
  ...props
}: SkeletonRowProps): ReactElement {
  const mergedProps = mergeProps(qdsSkeletonApi.getRowBindings(), props)

  return (
    <PolymorphicElement as="div" {...mergedProps}>
      {Array.from({length: columns}, (_, index) => (
        <SkeletonBar key={index} />
      ))}
    </PolymorphicElement>
  )
}
