// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {qdsSkeletonApi} from "./qds-skeleton-context.js"

export interface SkeletonBlockProps extends ElementRenderProp<"div"> {}

/**
 * A rectangular placeholder. Fills the width of its container and matches the
 * current font size by default. Renders a `<div>` element by default.
 */
export function SkeletonBlock(props: SkeletonBlockProps): ReactElement {
  const mergedProps = mergeProps(qdsSkeletonApi.getBlockBindings(), props)

  return <PolymorphicElement as="div" {...mergedProps} />
}
