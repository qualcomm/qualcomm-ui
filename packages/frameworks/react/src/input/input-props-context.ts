// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {QdsInputContextProps} from "@qualcomm-ui/qds-core/input"
import {createGuardedContext} from "@qualcomm-ui/react-core/context"

/**
 * Contextual input props. Explicit input props override these values.
 */
export const [InputPropsContextProvider, useInputPropsContext] =
  createGuardedContext<QdsInputContextProps>({
    hookName: "useInputPropsContext",
    providerName: "<InputPropsContextProvider>",
    strict: false,
  })
