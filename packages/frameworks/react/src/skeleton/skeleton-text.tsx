// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {qdsSkeletonApi} from "./qds-skeleton-context.js"
import {SkeletonBox} from "./skeleton-box.js"

export interface SkeletonTextProps extends Omit<
  ElementRenderProp<"div">,
  "children"
> {
  /**
   * The number of lines to render. The last line is shorter than the rest.
   *
   * @default 3
   */
  lines?: number
}

/**
 * A stack of boxes that stands in for a paragraph of text. Renders a `<div>`
 * element by default.
 */
export function SkeletonText({
  lines = 3,
  ...props
}: SkeletonTextProps): ReactElement {
  const mergedProps = mergeProps(qdsSkeletonApi.getTextBindings(), props)

  return (
    <PolymorphicElement as="div" {...mergedProps}>
      {Array.from({length: lines}, (_, index) => (
        <SkeletonBox key={index} />
      ))}
    </PolymorphicElement>
  )
}
