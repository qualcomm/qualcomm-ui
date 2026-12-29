// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {coercePixelProperty} from "@qualcomm-ui/utils/coercion"
import type {PropNormalizer} from "@qualcomm-ui/utils/machine"

import type {VscodeIconApiProps, VscodeIconBindings} from "./icon.types.js"

export function getVscodeIconBindings(
  props: VscodeIconApiProps,
  normalize: PropNormalizer,
): VscodeIconBindings {
  return normalize.element({
    className: `codicon codicon-${props.icon}`,
    style: {fontSize: coercePixelProperty(props.size ?? 16)},
  })
}
