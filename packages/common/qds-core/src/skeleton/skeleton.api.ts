// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {booleanDataAttr} from "@qualcomm-ui/utils/attributes"
import type {PropNormalizer} from "@qualcomm-ui/utils/machine"

import {skeletonAnatomy} from "./skeleton.anatomy.js"
import {skeletonClasses} from "./skeleton.classes.js"
import type {
  QdsSkeletonApi,
  QdsSkeletonBoxBindings,
  QdsSkeletonCircleBindings,
  QdsSkeletonOverlayBindings,
  QdsSkeletonOverlayProps,
  QdsSkeletonTextBindings,
} from "./skeleton.types.js"

const parts = skeletonAnatomy.parts

export function createQdsSkeletonApi(
  normalize: PropNormalizer,
): QdsSkeletonApi {
  return {
    // group: bindings
    getBoxBindings(): QdsSkeletonBoxBindings {
      return normalize.element({
        ...parts.box,
        className: skeletonClasses.box,
      })
    },
    getCircleBindings(): QdsSkeletonCircleBindings {
      return normalize.element({
        ...parts.circle,
        className: skeletonClasses.circle,
      })
    },
    getOverlayBindings(
      props: QdsSkeletonOverlayProps,
    ): QdsSkeletonOverlayBindings {
      const loading = props.loading ?? true

      return normalize.element({
        ...parts.overlay,
        className: skeletonClasses.overlay,
        "data-loading": booleanDataAttr(loading),
        "data-variant": props.variant ?? "block",
        inert: loading,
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
