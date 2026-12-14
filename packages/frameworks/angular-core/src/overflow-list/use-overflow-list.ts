// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, inject, Injector, type Signal} from "@angular/core"

import {normalizeProps, useMachine} from "@qualcomm-ui/angular-core/machine"
import {
  createOverflowListApi,
  type OverflowListApi,
  type OverflowListApiProps,
  overflowListMachine,
} from "@qualcomm-ui/core/overflow-list"

/**
 * Creates the state of a list that hides the items that don't fit within its
 * allowed rows. Must be called in an injection context, such as a field
 * initializer, unless an `injector` is passed. Pass a signal to update the
 * props after creation.
 */
export function useOverflowList(
  props: OverflowListApiProps | Signal<OverflowListApiProps>,
  injector: Injector = inject(Injector),
): Signal<OverflowListApi> {
  const machine = useMachine(overflowListMachine, props, injector)
  return computed(() => createOverflowListApi(machine, normalizeProps))
}
