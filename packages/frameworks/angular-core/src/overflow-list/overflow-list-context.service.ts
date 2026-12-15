// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Injectable} from "@angular/core"

import {
  type ApiContext,
  BaseApiContextService,
  createApiContext,
} from "@qualcomm-ui/angular-core/machine"
import type {OverflowListApi} from "@qualcomm-ui/core/overflow-list"

@Injectable()
export class OverflowListContextService extends BaseApiContextService<OverflowListApi> {}

export const [
  OVERFLOW_LIST_CONTEXT,
  useOverflowListContext,
  provideOverflowListContext,
]: ApiContext<OverflowListApi> = createApiContext<OverflowListApi>(
  "OverflowListContext",
  OverflowListContextService,
)
