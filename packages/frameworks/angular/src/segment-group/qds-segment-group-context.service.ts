// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Injectable} from "@angular/core"

import {
  type ApiContext,
  BaseApiContextService,
  createApiContext,
} from "@qualcomm-ui/angular-core/machine"
import type {QdsSegmentGroupApi} from "@qualcomm-ui/qds-core/segment-group"

@Injectable()
export class QdsSegmentGroupContextService extends BaseApiContextService<QdsSegmentGroupApi> {}

export const [
  QDS_SEGMENT_GROUP_CONTEXT,
  useQdsSegmentGroupContext,
  provideQdsSegmentGroupContext,
]: ApiContext<QdsSegmentGroupApi> = createApiContext<QdsSegmentGroupApi>(
  "QdsSegmentGroupContext",
  QdsSegmentGroupContextService,
)
