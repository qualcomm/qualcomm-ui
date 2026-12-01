// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {useQdsTableRootContext} from "@qualcomm-ui/react/table"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

export interface TableTitleBarDescriptionProps extends ElementRenderProp<"div"> {}

/**
 * Supporting text displayed below the heading. Renders a `<div>` element by
 * default.
 */
export function TableTitleBarDescription(
  props: TableTitleBarDescriptionProps,
): ReactElement {
  const qdsContext = useQdsTableRootContext()

  const mergedProps = mergeProps(
    qdsContext.getTitleBarDescriptionBindings(),
    props,
  )
  return <PolymorphicElement as="div" {...mergedProps} />
}
