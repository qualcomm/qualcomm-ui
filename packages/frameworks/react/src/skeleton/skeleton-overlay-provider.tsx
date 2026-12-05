// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactElement, type ReactNode, useMemo} from "react"

import type {QdsSkeletonOverlayProviderProps} from "@qualcomm-ui/qds-core/skeleton"

import {
  SkeletonOverlayContextProvider,
  useSkeletonOverlayContext,
} from "./skeleton-overlay-context.js"

export interface SkeletonOverlayProviderProps extends QdsSkeletonOverlayProviderProps {
  /**
   * React {@link https://react.dev/learn/passing-props-to-a-component#passing-jsx-as-children children} prop.
   */
  children?: ReactNode
}

/**
 * Shares a `loading` value with every `Skeleton.Overlay` inside it. Renders no
 * element.
 */
export function SkeletonOverlayProvider({
  children,
  loading,
}: SkeletonOverlayProviderProps): ReactElement {
  const parentContext = useSkeletonOverlayContext()
  const resolvedLoading = loading ?? parentContext?.loading
  const context = useMemo(() => ({loading: resolvedLoading}), [resolvedLoading])

  return (
    <SkeletonOverlayContextProvider value={context}>
      {children}
    </SkeletonOverlayContextProvider>
  )
}
