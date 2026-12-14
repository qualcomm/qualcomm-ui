// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Injectable} from "@angular/core"

import {
  type ApiContext,
  BaseApiContextService,
  createApiContext,
} from "@qualcomm-ui/angular-core/machine"
import type {QdsInputContextProps} from "@qualcomm-ui/qds-core/input"

/**
 * Contextual input props. Explicit input inputs override these values.
 */
@Injectable()
export class QdsInputPropsContextService extends BaseApiContextService<QdsInputContextProps> {}

export const [
  QDS_INPUT_PROPS_CONTEXT,
  useQdsInputPropsContext,
  provideQdsInputPropsContext,
]: ApiContext<QdsInputContextProps> = createApiContext<QdsInputContextProps>(
  "QdsInputPropsContext",
  QdsInputPropsContextService,
)
