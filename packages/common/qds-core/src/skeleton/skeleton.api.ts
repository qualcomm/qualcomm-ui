// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {PropNormalizer} from "@qualcomm-ui/utils/machine"

import {skeletonAnatomy} from "./skeleton.anatomy.js"
import {skeletonClasses} from "./skeleton.classes.js"
import type {
  QdsSkeletonApi,
  QdsSkeletonBarBindings,
  QdsSkeletonCircleBindings,
  QdsSkeletonRowBindings,
  QdsSkeletonTextBindings,
} from "./skeleton.types.js"

const parts = skeletonAnatomy.parts

export function createQdsSkeletonApi(
  normalize: PropNormalizer,
): QdsSkeletonApi {
  return {
    // group: bindings
    getBarBindings(): QdsSkeletonBarBindings {
      return normalize.element({
        ...parts.bar,
        className: skeletonClasses.bar,
      })
    },
    getCircleBindings(): QdsSkeletonCircleBindings {
      return normalize.element({
        ...parts.circle,
        className: skeletonClasses.circle,
      })
    },
    getRowBindings(): QdsSkeletonRowBindings {
      return normalize.element({
        ...parts.row,
        className: skeletonClasses.row,
      })
    },
    getTextBindings(): QdsSkeletonTextBindings {
      return normalize.element({
        ...parts.text,
        className: skeletonClasses.text,
      })
    },
  }
}
