// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {segmentGroupClasses} from "./segment-group.classes.js"

export type QdsSegmentGroupSize = "sm" | "md" | "lg"

export type QdsSegmentGroupDensity = "default" | "compact"

export type QdsSegmentGroupLayout = "hug" | "fill"

export type QdsSegmentGroupEmphasis =
  | "inverse"
  | "brand"
  | "high-contrast"
  | "neutral"

export type QdsSegmentGroupShape = "square" | "rounded"

type SegmentGroupClasses = typeof segmentGroupClasses

export interface QdsSegmentGroupApiProps {
  /**
   * The density of the items. Governs padding and height.
   *
   * @default 'default'
   */
  density?: QdsSegmentGroupDensity

  /**
   * Governs the color of the checked item.
   *
   * @default 'inverse'
   */
  emphasis?: QdsSegmentGroupEmphasis

  /**
   * The layout used to display the segment group.
   * @option `'hug'`: Content-sized. The width matches the items only.
   * @option `'fill'`: Full width. Items share the available space evenly.
   *
   * @default 'hug'
   */
  layout?: QdsSegmentGroupLayout

  /**
   * Governs the corner shape of the track and the checked item.
   *
   * @default 'square'
   */
  shape?: QdsSegmentGroupShape

  /**
   * Governs the size of the items, text, and icons.
   *
   * @default 'md'
   */
  size?: QdsSegmentGroupSize
}

export interface QdsSegmentGroupRootBindings {
  className: SegmentGroupClasses["root"]
  "data-density": QdsSegmentGroupDensity
  "data-emphasis": QdsSegmentGroupEmphasis
  "data-layout": QdsSegmentGroupLayout
  "data-shape": QdsSegmentGroupShape
  "data-size": QdsSegmentGroupSize
}

export interface QdsSegmentGroupItemBindings {
  className: SegmentGroupClasses["item"]
  "data-density": QdsSegmentGroupDensity
  "data-size": QdsSegmentGroupSize
}

export interface QdsSegmentGroupItemTextBindings {
  className: SegmentGroupClasses["itemText"]
}

export interface QdsSegmentGroupItemHiddenInputBindings {
  className: SegmentGroupClasses["itemHiddenInput"]
}

export interface QdsSegmentGroupApi {
  density: QdsSegmentGroupDensity
  emphasis: QdsSegmentGroupEmphasis
  layout: QdsSegmentGroupLayout
  shape: QdsSegmentGroupShape
  size: QdsSegmentGroupSize

  // group: bindings
  getItemBindings(): QdsSegmentGroupItemBindings
  getItemHiddenInputBindings(): QdsSegmentGroupItemHiddenInputBindings
  getItemTextBindings(): QdsSegmentGroupItemTextBindings
  getRootBindings(): QdsSegmentGroupRootBindings
}
