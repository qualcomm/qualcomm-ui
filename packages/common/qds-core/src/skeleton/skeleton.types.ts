// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {AnatomyPart, AnatomyPartName} from "@qualcomm-ui/utils/anatomy"
import type {BooleanDataAttr} from "@qualcomm-ui/utils/attributes"

import type {skeletonAnatomy} from "./skeleton.anatomy.js"
import type {skeletonClasses} from "./skeleton.classes.js"

type SkeletonClasses = typeof skeletonClasses

type PartName = AnatomyPartName<typeof skeletonAnatomy>
interface Part<P extends PartName> extends AnatomyPart<"skeleton", P> {}

export interface QdsSkeletonBarBindings extends Part<"bar"> {
  className: SkeletonClasses["bar"]
}

export interface QdsSkeletonCircleBindings extends Part<"circle"> {
  className: SkeletonClasses["circle"]
}

export interface QdsSkeletonOverlayProps {
  /**
   * Whether the wrapped content is still loading. While `true`, the overlay
   * covers its children with a placeholder of the same size and makes them
   * inert. When `false`, the children render as if the overlay weren't there.
   *
   * @default true
   */
  loading?: boolean
}

export interface QdsSkeletonOverlayBindings extends Part<"overlay"> {
  className: SkeletonClasses["overlay"]
  "data-loading": BooleanDataAttr
  inert: boolean
}

export interface QdsSkeletonTextBindings extends Part<"text"> {
  className: SkeletonClasses["text"]
}

export interface QdsSkeletonApi {
  // group: bindings
  getBarBindings(): QdsSkeletonBarBindings
  getCircleBindings(): QdsSkeletonCircleBindings
  getOverlayBindings(props: QdsSkeletonOverlayProps): QdsSkeletonOverlayBindings
  getTextBindings(): QdsSkeletonTextBindings
}
