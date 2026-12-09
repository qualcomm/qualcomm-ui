// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {AnatomyPart, AnatomyPartName} from "@qualcomm-ui/utils/anatomy"
import type {BooleanDataAttr} from "@qualcomm-ui/utils/attributes"

import type {skeletonAnatomy} from "./skeleton.anatomy.js"
import type {skeletonClasses} from "./skeleton.classes.js"

type SkeletonClasses = typeof skeletonClasses

type PartName = AnatomyPartName<typeof skeletonAnatomy>
interface Part<P extends PartName> extends AnatomyPart<"skeleton", P> {}

export interface QdsSkeletonBlockBindings extends Part<"block"> {
  className: SkeletonClasses["block"]
}

export interface QdsSkeletonCircleBindings extends Part<"circle"> {
  className: SkeletonClasses["circle"]
}

export type QdsSkeletonOverlayVariant = "block" | "text"

export interface QdsSkeletonOverlayProps {
  /**
   * Whether the wrapped content is still loading. While `true`, the overlay
   * covers its children with a placeholder of the same size and makes them
   * inert. When `false`, the children render as if the overlay weren't there.
   * When omitted, the overlay uses the `loading` value of the nearest overlay
   * provider.
   *
   * @default true
   */
  loading?: boolean | undefined

  /**
   * The shape of the placeholder.
   * - `block`: covers the content with a single placeholder.
   * - `text`: draws a placeholder for each line of the wrapped text element,
   *   sized from that element's font size and line height, with a gap between
   *   lines. When the text wraps, the last line is shorter.
   *
   * @default 'block'
   */
  variant?: QdsSkeletonOverlayVariant | undefined
}

export interface QdsSkeletonOverlayProviderProps {
  /**
   * Whether the content inside the provider is still loading. Applies to every
   * overlay inside the provider that doesn't set its own `loading` prop.
   * When omitted, the provider uses the value of the nearest outer provider.
   *
   * @default true
   */
  loading?: boolean | undefined
}

export interface QdsSkeletonOverlayBindings extends Part<"overlay"> {
  className: SkeletonClasses["overlay"]
  "data-loading": BooleanDataAttr
  "data-variant": QdsSkeletonOverlayVariant
  inert: boolean
}

export interface QdsSkeletonTextBindings extends Part<"text"> {
  className: SkeletonClasses["text"]
}

export interface QdsSkeletonApi {
  // group: bindings
  getBlockBindings(): QdsSkeletonBlockBindings
  getCircleBindings(): QdsSkeletonCircleBindings
  getOverlayBindings(props: QdsSkeletonOverlayProps): QdsSkeletonOverlayBindings
  getTextBindings(): QdsSkeletonTextBindings
}
