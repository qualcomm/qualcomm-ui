// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {AnatomyPart, AnatomyPartName} from "@qualcomm-ui/utils/anatomy"

import type {qdsInputAnatomy} from "./input.anatomy.js"
import type {inputClasses} from "./input.classes.js"

export type QdsInputSize = "sm" | "md" | "lg"

export type QdsInputBackgroundColor = "neutral-00" | "neutral-01"

export interface QdsInputApiProps<IconType> {
  /**
   * The background color of the input field. Use `neutral-01` for an alternate,
   * subtle background.
   *
   * @default 'neutral-00'
   */
  backgroundColor?: QdsInputBackgroundColor

  /**
   * {@link https://lucide.dev lucide} icon, positioned at the end of the
   * input field.
   */
  endIcon?: IconType

  /**
   * The size of the input field and its elements. Governs properties like font size,
   * item padding, and icon sizes.
   *
   * @default 'md'
   */
  size?: QdsInputSize

  /**
   * {@link https://lucide.dev lucide} icon, positioned at the start of the
   * input field.
   */
  startIcon?: IconType
}

/**
 * The input props that a surrounding component, such as a table toolbar, can
 * pass down to the inputs within it. An input's own props take precedence.
 */
export interface QdsInputContextProps {
  /**
   * The size of the inputs within the surrounding component. Governs properties
   * like font size, item padding, and icon sizes.
   */
  size?: QdsInputSize
}

type InputClasses = typeof inputClasses

type PartName = AnatomyPartName<typeof qdsInputAnatomy>
interface Part<P extends PartName> extends AnatomyPart<"input", P> {}

export interface QdsInputInputBindings {
  className: InputClasses["input"]
  "data-size": QdsInputSize
}

export interface QdsInputRootBindings {
  className: InputClasses["root"]
  "data-size": QdsInputSize
}

export interface QdsInputLabelBindings {
  className: InputClasses["label"]
  "data-size": QdsInputSize
}

export interface QdsInputErrorTextBindings {
  className: InputClasses["errorText"]
}

export interface QdsInputGroupBindings {
  className: InputClasses["group"]
  "data-background": QdsInputBackgroundColor
  "data-size": QdsInputSize
}

export interface QdsInputHintBindings {
  className: InputClasses["hint"]
}

export interface QdsInputClearTriggerBindings {
  className: InputClasses["clearTrigger"]
  "data-size": QdsInputSize
}

export interface QdsInputStartIconBindings extends Part<"startIcon"> {
  className: InputClasses["icon"]
  "data-size": QdsInputSize
}

export interface QdsInputEndIconBindings extends Part<"endIcon"> {
  className: InputClasses["icon"]
  "data-size": QdsInputSize
}

export interface QdsInputErrorIndicatorBindings {
  className: InputClasses["errorIndicator"]
  "data-size": QdsInputSize
}

export interface QdsInputRequiredIndicatorBindings {
  className: InputClasses["requiredIndicator"]
}

export interface QdsInputApi<IconType> {
  endIcon?: IconType
  iconSize: number
  size: QdsInputSize
  startIcon?: IconType

  // group: prop getters
  getClearTriggerBindings(): QdsInputClearTriggerBindings
  getEndIconBindings(): QdsInputEndIconBindings
  getErrorIndicatorBindings(): QdsInputErrorIndicatorBindings
  getErrorTextBindings(): QdsInputErrorTextBindings
  getGroupBindings(): QdsInputGroupBindings
  getHintBindings(): QdsInputHintBindings
  getInputBindings(): QdsInputInputBindings
  getLabelBindings(): QdsInputLabelBindings
  getRequiredIndicatorBindings(): QdsInputRequiredIndicatorBindings
  getRootBindings(): QdsInputRootBindings
  getStartIconBindings(): QdsInputStartIconBindings
}
