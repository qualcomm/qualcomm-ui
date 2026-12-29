// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {JSX} from "@qualcomm-ui/utils/machine"

import type {Codicon} from "./codicon.js"

export interface VscodeIconApiProps {
  /**
   * The Codicon name.
   *
   * @inheritDoc
   */
  icon: Codicon

  /**
   * The icon size. Numbers are pixels; strings are CSS font sizes.
   *
   * @default 16
   */
  size?: number | string
}

export interface VscodeIconBindings {
  className: string
  style: JSX.CSSProperties
}
