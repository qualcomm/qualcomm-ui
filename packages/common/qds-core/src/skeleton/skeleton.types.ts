// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {AnatomyPart, AnatomyPartName} from "@qualcomm-ui/utils/anatomy"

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

export interface QdsSkeletonTextBindings extends Part<"text"> {
  className: SkeletonClasses["text"]
}

export interface QdsSkeletonRowBindings extends Part<"row"> {
  className: SkeletonClasses["row"]
}

export interface QdsSkeletonApi {
  // group: bindings
  getBarBindings(): QdsSkeletonBarBindings
  getCircleBindings(): QdsSkeletonCircleBindings
  getRowBindings(): QdsSkeletonRowBindings
  getTextBindings(): QdsSkeletonTextBindings
}
