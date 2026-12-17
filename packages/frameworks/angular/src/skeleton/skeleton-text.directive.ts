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
 * A stack of blocks that stands in for a paragraph of text.
 */
@Component({
  selector: "[q-skeleton-text]",
  standalone: false,
  template: `
    @for (line of lineIndexes(); track line) {
      <div q-skeleton-block></div>
    }
  `,
})
export class SkeletonTextDirective implements OnInit {
  /**
   * The number of lines to render. The last line is shorter than the rest.
   *
   * @default 3
   */
  readonly lines = input<number, unknown>(3, {
    transform: (value: unknown) => numberAttribute(value, 3),
  })

  protected readonly lineIndexes = computed(() =>
    Array.from({length: this.lines()}, (_, index) => index),
  )

  protected readonly trackBindings = useTrackBindings(() =>
    qdsSkeletonApi.getTextBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
