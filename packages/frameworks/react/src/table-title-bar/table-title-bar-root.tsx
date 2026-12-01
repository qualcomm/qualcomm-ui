// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {useQdsTableRootContext} from "@qualcomm-ui/react/table"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

export interface TableTitleBarRootProps extends ElementRenderProp<"div"> {}

/**
 * The root element of the title bar. Must be rendered within a `Table.Root`.
 * The heading and description sizes are derived from the table size. Renders a
 * `<div>` element by default.
 */
export function TableTitleBarRoot(props: TableTitleBarRootProps): ReactElement {
  const qdsContext = useQdsTableRootContext()

  const mergedProps = mergeProps(qdsContext.getTitleBarBindings(), props)
  return <PolymorphicElement as="div" {...mergedProps} />
}
