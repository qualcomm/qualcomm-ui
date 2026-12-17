// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import type {QdsSkeletonOverlayProps} from "@qualcomm-ui/qds-core/skeleton"
import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {qdsSkeletonApi} from "./qds-skeleton-context.js"
import {useSkeletonOverlayContext} from "./skeleton-overlay-context.js"

export interface SkeletonOverlayProps
  extends QdsSkeletonOverlayProps, ElementRenderProp<"div"> {}

/**
 * Covers its children with a placeholder of the same size while they load.
 * Renders a `<div>` element by default.
 */
export function SkeletonOverlay({
  loading,
  variant,
  ...props
}: SkeletonOverlayProps): ReactElement {
  const context = useSkeletonOverlayContext()
  const mergedProps = mergeProps(
    qdsSkeletonApi.getOverlayBindings({
      loading: loading ?? context?.loading,
      variant,
    }),
    props,
  )

  return <PolymorphicElement as="div" {...mergedProps} />
}
