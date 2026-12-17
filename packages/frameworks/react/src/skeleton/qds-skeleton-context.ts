// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  createQdsSkeletonApi,
  type QdsSkeletonApi,
} from "@qualcomm-ui/qds-core/skeleton"
import {normalizeProps} from "@qualcomm-ui/react-core/machine"

export const qdsSkeletonApi: QdsSkeletonApi =
  createQdsSkeletonApi(normalizeProps)
