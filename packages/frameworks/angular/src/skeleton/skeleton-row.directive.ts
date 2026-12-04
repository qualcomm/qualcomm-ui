// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  Component,
  computed,
  input,
  numberAttribute,
  type OnInit,
} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"

import {qdsSkeletonApi} from "./qds-skeleton-api"

/**
 * A horizontal row of equal-width bars, typically a placeholder for table or
 * list rows.
 */
@Component({
  selector: "[q-skeleton-row]",
  standalone: false,
  template: `
    @for (column of columnIndexes(); track column) {
      <div q-skeleton-bar></div>
    }
  `,
})
export class SkeletonRowDirective implements OnInit {
  /**
   * The number of bars to render side by side.
   *
   * @default 4
   */
  readonly columns = input<number, unknown>(4, {
    transform: (value: unknown) => numberAttribute(value, 4),
  })

  protected readonly columnIndexes = computed(() =>
    Array.from({length: this.columns()}, (_, index) => index),
  )

  protected readonly trackBindings = useTrackBindings(() =>
    qdsSkeletonApi.getRowBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
