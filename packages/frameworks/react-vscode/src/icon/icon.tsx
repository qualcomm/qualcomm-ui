// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {normalizeProps} from "@qualcomm-ui/react-core/machine"
import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"
import {
  getVscodeIconBindings,
  type VscodeIconApiProps,
} from "@qualcomm-ui/vscode-core/icon"

export interface IconProps
  extends VscodeIconApiProps, Omit<ElementRenderProp<"span">, "children"> {}

/**
 * Renders a Codicon glyph. Icons are decorative unless an accessible label is
 * provided. Requires the @qualcomm-ui/react-vscode/codicons.css stylesheet.
 */
export function Icon({icon, render, size, ...props}: IconProps): ReactElement {
  const labeled = Boolean(props["aria-label"] || props["aria-labelledby"])
  const mergedProps = mergeProps(
    {
      "aria-hidden": labeled ? undefined : true,
      role: labeled ? "img" : undefined,
    },
    getVscodeIconBindings({icon, size}, normalizeProps),
    props,
  )
  return <PolymorphicElement as="span" render={render} {...mergedProps} />
}
