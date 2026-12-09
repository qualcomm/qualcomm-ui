// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Injectable} from "@angular/core"

import {
  type ApiContext,
  BaseApiContextService,
  createApiContext,
} from "@qualcomm-ui/angular-core/machine"
import type {QdsSkeletonOverlayProviderProps} from "@qualcomm-ui/qds-core/skeleton"

export type SkeletonOverlayContextValue = QdsSkeletonOverlayProviderProps

@Injectable()
export class QdsSkeletonOverlayContextService extends BaseApiContextService<SkeletonOverlayContextValue> {}

export const [
  QDS_SKELETON_OVERLAY_CONTEXT,
  useQdsSkeletonOverlayContext,
  provideQdsSkeletonOverlayContext,
]: ApiContext<SkeletonOverlayContextValue> =
  createApiContext<SkeletonOverlayContextValue>(
    "QdsSkeletonOverlayContext",
    QdsSkeletonOverlayContextService,
  )
