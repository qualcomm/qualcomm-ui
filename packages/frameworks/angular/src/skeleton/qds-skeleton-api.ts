// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {normalizeProps} from "@qualcomm-ui/angular-core/machine"
import {
  createQdsSkeletonApi,
  type QdsSkeletonApi,
} from "@qualcomm-ui/qds-core/skeleton"

export const qdsSkeletonApi: QdsSkeletonApi =
  createQdsSkeletonApi(normalizeProps)
