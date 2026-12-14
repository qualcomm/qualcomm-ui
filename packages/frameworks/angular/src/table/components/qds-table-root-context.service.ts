// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Injectable} from "@angular/core"

import {
  type ApiContext,
  BaseApiContextService,
  createApiContext,
} from "@qualcomm-ui/angular-core/machine"
import type {QdsTableRootApi} from "@qualcomm-ui/qds-core/table"

/**
 * The QDS state of the surrounding `q-table-root`, such as its size.
 */
@Injectable()
export class QdsTableRootContextService extends BaseApiContextService<QdsTableRootApi> {}

export const [
  QDS_TABLE_ROOT_CONTEXT,
  useQdsTableRootContext,
  provideQdsTableRootContext,
]: ApiContext<QdsTableRootApi> = createApiContext<QdsTableRootApi>(
  "QdsTableRootContext",
  QdsTableRootContextService,
)
