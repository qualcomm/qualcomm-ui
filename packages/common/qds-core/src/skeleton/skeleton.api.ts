// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {booleanDataAttr} from "@qualcomm-ui/utils/attributes"
import type {PropNormalizer} from "@qualcomm-ui/utils/machine"

import {skeletonAnatomy} from "./skeleton.anatomy.js"
import {skeletonClasses} from "./skeleton.classes.js"
import type {
  QdsSkeletonApi,
  QdsSkeletonBlockBindings,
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
    getBlockBindings(): QdsSkeletonBlockBindings {
      return normalize.element({
        ...parts.block,
        className: skeletonClasses.block,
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
