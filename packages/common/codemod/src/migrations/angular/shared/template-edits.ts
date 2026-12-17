// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  BindingType,
  type TmplAstBoundAttribute,
  type TmplAstElement,
  type TmplAstTextAttribute,
} from "@angular/compiler"

/**
 * Returns the static attribute or property binding (`[name]`, `bind-name`,
 * `name="{{ value }}"`) for the directive input `name`. `[attr.name]` doesn't
 * bind to the input.
 */
export function findInput(
  element: TmplAstElement,
  name: string,
): TmplAstTextAttribute | TmplAstBoundAttribute | undefined {
  return (
    element.attributes.find((attribute) => attribute.name === name) ??
    element.inputs.find(
      (input) => input.type === BindingType.Property && input.name === name,
    )
  )
}
