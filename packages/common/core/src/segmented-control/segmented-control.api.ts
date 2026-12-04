// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {booleanDataAttr} from "@qualcomm-ui/utils/attributes"
import type {Machine, PropNormalizer} from "@qualcomm-ui/utils/machine"

import {domIds} from "./internal/index.js"
import {segmentedControlAnatomy} from "./segmented-control.anatomy.js"
import type {
  SegmentedControlApi,
  SegmentedControlSchema,
} from "./segmented-control.types.js"

const parts = segmentedControlAnatomy.parts

/**
 * @deprecated in next-release, migrate to `createRadioApi` from `@qualcomm-ui/core/radio`
 */
export function createSegmentedControlApi(
  machine: Machine<SegmentedControlSchema>,
  normalize: PropNormalizer,
): SegmentedControlApi {
  const {computed, context, prop, scope, send} = machine

  const groupDisabled = computed("disabled")

  function getName() {
    return prop("name") || domIds.root(scope)
  }

  function handleChange(itemValue: string, checked: boolean) {
    send({checked, itemValue, type: "CONTEXT.SET"})
  }

  return {
    defaultValue: prop("defaultValue"),
    dir: prop("dir"),
    disabled: groupDisabled,
    getName,
    handleChange,
    value: context.get("value"),

    // group: prop getters
    getGroupBindings(props) {
      scope.ids.register("root", props)
      return normalize.element({
        ...parts.group,
        "aria-orientation": prop("orientation"),
        "data-disabled": booleanDataAttr(groupDisabled),
        "data-orientation": prop("orientation"),
        dir: prop("dir"),
        id: props.id,
      })
    },
    getItemBindings({id}) {
      return normalize.element({
        "data-orientation": prop("orientation"),
        onKeyDown(event) {
          if (event.defaultPrevented) {
            return
          }
          if (event.key === "Enter") {
            event.preventDefault()
            send({sourceId: id, type: "SELECT"})
          }
        },
      })
    },
  }
}
