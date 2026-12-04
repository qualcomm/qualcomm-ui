// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {Explicit} from "@qualcomm-ui/utils/guard"
import type {PropNormalizer} from "@qualcomm-ui/utils/machine"

import {segmentGroupClasses} from "./segment-group.classes.js"
import type {
  QdsSegmentGroupApi,
  QdsSegmentGroupApiProps,
  QdsSegmentGroupItemBindings,
  QdsSegmentGroupItemHiddenInputBindings,
  QdsSegmentGroupItemTextBindings,
  QdsSegmentGroupRootBindings,
} from "./segment-group.types.js"

export function createQdsSegmentGroupApi(
  props: Explicit<QdsSegmentGroupApiProps>,
  normalize: PropNormalizer,
): QdsSegmentGroupApi {
  const density = props.density || "default"
  const emphasis = props.emphasis || "inverse"
  const layout = props.layout || "hug"
  const shape = props.shape || "square"
  const size = props.size || "md"

  return {
    density,
    emphasis,
    layout,
    shape,
    size,

    // group: bindings
    getItemBindings(): QdsSegmentGroupItemBindings {
      return normalize.element({
        className: segmentGroupClasses.item,
        "data-density": density,
        "data-size": size,
      })
    },
    getItemHiddenInputBindings(): QdsSegmentGroupItemHiddenInputBindings {
      return normalize.element({
        className: segmentGroupClasses.itemHiddenInput,
      })
    },
    getItemTextBindings(): QdsSegmentGroupItemTextBindings {
      return normalize.element({
        className: segmentGroupClasses.itemText,
      })
    },
    getRootBindings(): QdsSegmentGroupRootBindings {
      return normalize.element({
        className: segmentGroupClasses.root,
        "data-density": density,
        "data-emphasis": emphasis,
        "data-layout": layout,
        "data-shape": shape,
        "data-size": size,
      })
    },
  }
}
