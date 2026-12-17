// Modified from https://github.com/chakra-ui/zag
// MIT License
// Changes from Qualcomm Technologies, Inc. are provided under the following license:
// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {trackFocusVisible} from "@qualcomm-ui/dom/focus-visible"
import {
  dispatchInputCheckedEvent,
  raf,
  trackFieldsetDisabled,
  trackFormReset,
} from "@qualcomm-ui/dom/query"
import {
  createGuards,
  createMachine,
  type MachineConfig,
} from "@qualcomm-ui/utils/machine"

import {
  domEls,
  getFirstEnabledAndCheckedInputEl,
  getFirstEnabledInputEl,
  getInputEls,
  syncInputCheckedState,
} from "./internal/index.js"
import type {RadioSchema} from "./radio.types.js"

const {not} = createGuards<RadioSchema>()

export const radioMachine: MachineConfig<RadioSchema> =
  createMachine<RadioSchema>({
    actions: {
      dispatchChangeEvent({context, scope}) {
        const inputEls = getInputEls(scope)
        for (const inputEl of inputEls) {
          const checked = inputEl.value === context.get("value")
          if (checked === inputEl.checked) {
            continue
          }
          dispatchInputCheckedEvent(inputEl, {checked})
        }
      },
      focusInput({scope}) {
        const nodeToFocus =
          getFirstEnabledAndCheckedInputEl(scope) ??
          getFirstEnabledInputEl(scope)
        nodeToFocus?.focus()
      },
      setActive({context, event}) {
        context.set("activeValue", event.value)
      },
      setFocused({context, event}) {
        context.set("focusedValue", event.value)
      },
      setHovered({context, event}) {
        context.set("hoveredValue", event.value)
      },
      setValue({context, event}) {
        context.set("value", event.value)
      },
      syncInputElements({context, scope}) {
        /**
         * The hidden inputs are uncontrolled, so a value change that doesn't
         * come from the user, like a controlled `value` update, has to be
         * written to each input's native checked state.
         */
        syncInputCheckedState(scope, context.get("value"))
      },
      syncInputElementsAfterUserChange({context, scope}) {
        /**
         * A click checks the native input before the value updates. When a
         * controlled parent rejects the change, the value never changes and the
         * value watcher doesn't run, so the inputs are synced again after the
         * parent has had a frame to respond.
         */
        raf(() => {
          syncInputCheckedState(scope, context.get("value"))
        })
      },
    },
    computed: {
      disabled: ({context, prop}) =>
        !!prop("disabled") || context.get("fieldsetDisabled"),
    },
    context({bindable, prop}) {
      return {
        activeValue: bindable<string | null>(() => ({
          defaultValue: null,
        })),
        fieldsetDisabled: bindable<boolean>(() => ({
          defaultValue: false,
        })),
        focusedValue: bindable<string | null>(() => ({
          defaultValue: null,
        })),
        hoveredValue: bindable<string | null>(() => ({
          defaultValue: null,
        })),
        value: bindable<string | null>(() => ({
          defaultValue: prop("defaultValue"),
          onChange(value) {
            prop("onValueChange")?.(value)
          },
          value: prop("value"),
        })),
      }
    },
    effects: {
      trackFocusVisible({scope}) {
        return trackFocusVisible({root: scope.getRootNode?.()})
      },
      trackFormControlState({context, prop, scope}) {
        const rootEl = domEls.root(scope)
        if (!rootEl) {
          return
        }
        /**
         * The root can itself be a fieldset, so the search for a disabled
         * ancestor fieldset starts at its parent. The form is resolved from the
         * `form` prop when set, because the inputs can belong to a form that
         * doesn't contain the root.
         */
        const formId = prop("form")
        const formEl = formId
          ? (rootEl.getRootNode() as Document | ShadowRoot).getElementById(
              formId,
            )
          : rootEl.closest("form")
        const cleanups = [
          trackFieldsetDisabled(rootEl.parentElement, (disabled) => {
            context.set("fieldsetDisabled", disabled)
          }),
          trackFormReset(formEl, () => {
            context.set("value", context.initial("value") ?? null)
          }),
        ]
        return () => {
          for (const cleanup of cleanups) {
            cleanup?.()
          }
        }
      },
    },
    guards: {
      isTrusted: ({event}) => !!event.isTrusted,
    },
    ids({bindableId, bindableIdCollection}) {
      return {
        errorText: bindableId(),
        hint: bindableId(),
        item: bindableIdCollection(),
        itemErrorText: bindableIdCollection(),
        itemHiddenInput: bindableIdCollection(),
        itemHint: bindableIdCollection(),
        itemLabel: bindableIdCollection(),
        label: bindableId(),
        root: bindableId(),
      }
    },
    initialState: () => "idle",
    on: {
      FOCUS_INPUT: {
        actions: ["focusInput"],
      },
      SET_ACTIVE: {
        actions: ["setActive"],
      },
      SET_FOCUSED: {
        actions: ["setFocused"],
      },
      SET_HOVERED: {
        actions: ["setHovered"],
      },
      SET_VALUE: [
        {
          actions: ["setValue", "dispatchChangeEvent"],
          guard: not("isTrusted"),
        },
        {
          actions: ["setValue", "syncInputElementsAfterUserChange"],
        },
      ],
    },
    onInit: {
      effects: ["trackFormControlState", "trackFocusVisible"],
    },
    props({props}) {
      return {dir: "ltr", orientation: "vertical", ...props}
    },
    states: {
      idle: {},
    },
    watch({action, context, track}) {
      track([() => context.get("value")], () => {
        action(["syncInputElements"])
      })
    },
  })
