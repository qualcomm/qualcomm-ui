// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {QdsSkeletonOverlayProviderProps} from "@qualcomm-ui/qds-core/skeleton"
import {createGuardedContext} from "@qualcomm-ui/react-core/context"
import type {Explicit} from "@qualcomm-ui/utils/guard"

type SkeletonOverlayContextValue = Explicit<QdsSkeletonOverlayProviderProps>

export const [SkeletonOverlayContextProvider, useSkeletonOverlayContext] =
  createGuardedContext<SkeletonOverlayContextValue>({
    hookName: "useSkeletonOverlayContext",
    providerName: "<SkeletonOverlayContextProvider>",
    strict: false,
  })
