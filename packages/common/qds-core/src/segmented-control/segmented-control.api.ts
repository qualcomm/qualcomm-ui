// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {Explicit} from "@qualcomm-ui/utils/guard"
import type {PropNormalizer} from "@qualcomm-ui/utils/machine"

import {segmentedControlClasses} from "./segmented-control.classes.js"
import type {
  QdsSegmentedControlApi,
  QdsSegmentedControlApiProps,
  QdsSegmentedControlGroupBindings,
  QdsSegmentedControlItemBindings,
  QdsSegmentedControlItemHiddenInputBindings,
  QdsSegmentedControlItemTextBindings,
} from "./segmented-control.types.js"

/**
 * @deprecated in next-release, migrate to `createQdsSegmentGroupApi` from
 * `@qualcomm-ui/qds-core/segment-group`
 */
export function createQdsSegmentedControlApi(
  props: Explicit<QdsSegmentedControlApiProps>,
  normalize: PropNormalizer,
): QdsSegmentedControlApi {
  const size = props.size || "md"
  const layout = props.layout || "hug"
  const emphasis = props.emphasis || props.variant || "brand"
  return {
    emphasis,
    layout,
    size,
    variant: emphasis,

    // group: bindings
    getGroupBindings(): QdsSegmentedControlGroupBindings {
      return normalize.element({
        className: segmentedControlClasses.group,
        "data-emphasis": emphasis,
        "data-layout": layout,
        "data-size": size,
      })
    },
    getItemBindings(): QdsSegmentedControlItemBindings {
      return normalize.element({
        className: segmentedControlClasses.item,
        "data-size": size,
      })
    },
    getItemHiddenInputBindings(): QdsSegmentedControlItemHiddenInputBindings {
      return normalize.element({
        className: segmentedControlClasses.itemHiddenInput,
      })
    },
    getItemTextBindings(): QdsSegmentedControlItemTextBindings {
      return normalize.element({
        className: segmentedControlClasses.itemText,
      })
    },
  }
}
