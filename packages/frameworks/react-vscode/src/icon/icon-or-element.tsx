// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {
  type ElementRenderProp,
  PolymorphicElement,
} from "@qualcomm-ui/react-core/system"
import type {Codicon} from "@qualcomm-ui/vscode-core/icon"

import {Icon} from "./icon.js"

/**
 * A Codicon name or a custom React element.
 *
 * @custom string | ReactElement
 */
export type CodiconOrElement = Codicon | ReactElement

export interface IconOrElementProps extends Omit<
  ElementRenderProp<"span">,
  "children"
> {
  /**
   * A Codicon name or custom icon element.
   */
  icon: CodiconOrElement

  /**
   * The Codicon size. Does not apply to custom elements.
   */
  size?: number | string
}

/**
 * Renders a Codicon name or wraps a custom icon element.
 */
export function IconOrElement({
  icon,
  render,
  size,
  ...props
}: IconOrElementProps): ReactElement {
  return typeof icon === "string" ? (
    <Icon icon={icon} render={render} size={size} {...props} />
  ) : (
    <PolymorphicElement as="span" render={render} {...props}>
      {icon}
    </PolymorphicElement>
  )
}
