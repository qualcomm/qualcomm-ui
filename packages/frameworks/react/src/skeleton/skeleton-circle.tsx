// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {qdsSkeletonApi} from "./qds-skeleton-context.js"

export interface SkeletonCircleProps extends ElementRenderProp<"div"> {}

/**
 * A circular placeholder, typically for avatars or icons. The height follows the
 * width. Renders a `<div>` element by default.
 */
export function SkeletonCircle(props: SkeletonCircleProps): ReactElement {
  const mergedProps = mergeProps(qdsSkeletonApi.getCircleBindings(), props)

  return <PolymorphicElement as="div" {...mergedProps} />
}
