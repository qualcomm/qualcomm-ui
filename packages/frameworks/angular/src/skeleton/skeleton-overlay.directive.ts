// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {booleanAttribute, Directive, input, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import type {QdsSkeletonOverlayProps} from "@qualcomm-ui/qds-core/skeleton"
import type {Booleanish} from "@qualcomm-ui/utils/coercion"

import {qdsSkeletonApi} from "./qds-skeleton-api"

/**
 * Covers its children with a placeholder of the same size while they load.
 */
@Directive({
  selector: "[q-skeleton-overlay]",
  standalone: false,
})
export class SkeletonOverlayDirective
  implements SignalifyInput<QdsSkeletonOverlayProps>, OnInit
{
  /**
   * Whether the wrapped content is still loading. While `true`, the overlay
   * covers its children with a placeholder of the same size and makes them
   * inert. When `false`, the children render as if the overlay weren't there.
   *
   * @default true
   */
  readonly loading = input<boolean | undefined, Booleanish>(undefined, {
    transform: booleanAttribute,
  })

  protected readonly trackBindings = useTrackBindings(() =>
    qdsSkeletonApi.getOverlayBindings({loading: this.loading()}),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
