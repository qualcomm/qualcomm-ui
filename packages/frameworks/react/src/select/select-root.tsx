// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactElement, useMemo} from "react"

import {createQdsInputApi} from "@qualcomm-ui/qds-core/input"
import {
  createQdsSelectApi,
  type QdsSelectApiProps,
} from "@qualcomm-ui/qds-core/select"
import type {LucideIconOrElement} from "@qualcomm-ui/react-core/lucide"
import {normalizeProps} from "@qualcomm-ui/react-core/machine"
import {
  CoreSelect,
  type CoreSelectRootProps,
} from "@qualcomm-ui/react-core/select"
import {
  QdsInputContextProvider,
  type QdsReactInputApi,
  useInputPropsContext,
} from "@qualcomm-ui/react/input"
import type {Explicit} from "@qualcomm-ui/utils/guard"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {QdsSelectContextProvider} from "./qds-select-context.js"

export interface SelectRootProps
  extends CoreSelectRootProps, QdsSelectApiProps {
  /**
   * {@link https://lucide.dev lucide} icon, positioned at the start of the
   * input field.
   */
  icon?: LucideIconOrElement
}

/**
 * Groups all parts of the select. Renders a `<div>` element by default.
 */
export function SelectRoot({
  backgroundColor,
  children,
  icon,
  selectionIndicator,
  size: sizeProp,
  ...props
}: SelectRootProps): ReactElement {
  const inputDefaults = useInputPropsContext()
  const size = sizeProp ?? inputDefaults?.size
  const qdsSelectApi = useMemo(
    () =>
      createQdsSelectApi(
        {
          backgroundColor,
          selectionIndicator,
          size,
        } satisfies Explicit<QdsSelectApiProps>,
        normalizeProps,
      ),
    [backgroundColor, selectionIndicator, size],
  )
  const mergedProps = mergeProps(qdsSelectApi.getRootBindings(), props)
  const qdsInputApi: QdsReactInputApi = useMemo(
    () =>
      createQdsInputApi(
        {backgroundColor, size, startIcon: icon},
        normalizeProps,
      ),
    [backgroundColor, icon, size],
  )

  return (
    <QdsInputContextProvider value={qdsInputApi}>
      <QdsSelectContextProvider value={qdsSelectApi}>
        <CoreSelect.Root {...mergedProps}>{children}</CoreSelect.Root>
      </QdsSelectContextProvider>
    </QdsInputContextProvider>
  )
}
