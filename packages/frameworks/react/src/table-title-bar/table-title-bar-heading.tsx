// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {useQdsTableRootContext} from "@qualcomm-ui/react/table"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

export interface TableTitleBarHeadingProps extends ElementRenderProp<"div"> {}

/**
 * The title of the table. Renders a `<div>` element by default.
 */
export function TableTitleBarHeading(
  props: TableTitleBarHeadingProps,
): ReactElement {
  const qdsContext = useQdsTableRootContext()

  const mergedProps = mergeProps(qdsContext.getTitleBarHeadingBindings(), props)
  return <PolymorphicElement as="div" {...mergedProps} />
}
