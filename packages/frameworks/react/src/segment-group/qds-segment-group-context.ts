// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {QdsSegmentGroupApi} from "@qualcomm-ui/qds-core/segment-group"
import {createGuardedContext} from "@qualcomm-ui/react-core/context"

export const [QdsSegmentGroupContextProvider, useQdsSegmentGroupContext] =
  createGuardedContext<QdsSegmentGroupApi>({
    hookName: "useQdsSegmentGroupContext",
    providerName: "<QdsSegmentGroupContextProvider>",
    strict: true,
  })
