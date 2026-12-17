// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {raf, syncElementValue, trackFormControl} from "@qualcomm-ui/dom/query"
import {createMachine, type MachineConfig} from "@qualcomm-ui/utils/machine"

import {domEls} from "./internal/index.js"
import type {TextAreaSchema} from "./text-area.types.js"

export const textAreaMachine: MachineConfig<TextAreaSchema> = createMachine({
  actions: {
    focusInputEl({computed, scope}) {
      if (!computed("disabled")) {
        domEls.input(scope)?.focus()
      }
    },
    setFocused({context, event}) {
      if (event.type !== "FOCUSED.SET") {
        return
      }
      context.set("focused", event.focused)
      context.set("focusVisible", event.focusVisible)
    },
    setValue: ({context, event, scope}) => {
      if (event.type !== "VALUE.SET") {
        return
      }
      context.set("value", event.value)
      /**
       * The input element is uncontrolled to keep the caret in place while
       * editing. A controlled parent can reject or rewrite the value, so write
       * the resolved value back before the next keystroke reaches the element.
       * Skipping identical values leaves the caret where the user put it.
       */
      const inputEl = domEls.input(scope)
      const value = context.get("value")
      if (inputEl && inputEl.value !== value) {
        syncElementValue(inputEl, value)
      }
    },
    syncInputValue({context, scope}) {
      const inputEl = domEls.input(scope)
      raf(() => {
        syncElementValue(inputEl, context.get("value"))
      })
    },
  },
  computed: {
    disabled: ({context, prop}) =>
      prop("disabled") || context.get("fieldsetDisabled"),
  },
  context: ({bindable, prop}) => {
    return {
      fieldsetDisabled: bindable<boolean>(() => ({defaultValue: false})),
      focused: bindable<boolean>(() => ({
        defaultValue: false,
        onChange: prop("onFocusChange"),
      })),
      focusVisible: bindable<boolean>(() => ({defaultValue: false})),
      value: bindable<string>(() => ({
        defaultValue: prop("defaultValue"),
        onChange: prop("onValueChange"),
        sync: true,
        value: prop("value"),
      })),
    }
  },
  effects: {
    trackFormControlState({context, scope}) {
      return trackFormControl(domEls.input(scope), {
        onFieldsetDisabledChange: (disabled) => {
          context.set("fieldsetDisabled", disabled)
        },
        onFormReset: () => {
          context.set("value", context.initial("value") || "")
        },
      })
    },
  },
  ids: ({bindableId, ids}) => {
    return {
      counter: bindableId<string>(ids?.counter),
      errorText: bindableId<string>(ids?.errorText),
      hint: bindableId<string>(ids?.hint),
      input: bindableId<string>(ids?.input),
      label: bindableId<string>(ids?.label),
    }
  },
  initialState: () => "idle",
  props({props}) {
    return {
      defaultValue: "",
      dir: "ltr",
      ...props,
    }
  },
  states: {
    idle: {
      on: {
        "FOCUSED.SET": {
          actions: ["setFocused"],
        },
        "INPUT.FOCUS": {
          actions: ["focusInputEl"],
        },
        "VALUE.SET": {
          actions: ["setValue"],
        },
      },
    },
  },
  watch({action, context, track}) {
    track([() => context.get("value")], () => {
      action(["syncInputValue"])
    })
  },
})
