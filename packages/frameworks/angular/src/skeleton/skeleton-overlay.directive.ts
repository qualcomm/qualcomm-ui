// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {booleanAttribute, Directive, input, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import type {
  QdsSkeletonOverlayProps,
  QdsSkeletonOverlayVariant,
} from "@qualcomm-ui/qds-core/skeleton"
import type {Booleanish} from "@qualcomm-ui/utils/coercion"

import {qdsSkeletonApi} from "./qds-skeleton-api"
import {useQdsSkeletonOverlayContext} from "./qds-skeleton-overlay-context.service"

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
   * When omitted, the overlay uses the `loading` value of the nearest
   * `q-skeleton-overlay-provider`.
   *
   * @default true
   */
  readonly loading = input<boolean | undefined, Booleanish>(undefined, {
    transform: booleanAttribute,
  })

  /**
   * The shape of the placeholder.
   * - `block`: covers the content with a single placeholder.
   * - `text`: draws a placeholder for each line of the wrapped text element,
   *   sized from that element's font size and line height, with a gap between
   *   lines. When the text wraps, the last line is shorter.
   *
   * @default 'block'
   */
  readonly variant = input<QdsSkeletonOverlayVariant>()

  protected readonly overlayContext = useQdsSkeletonOverlayContext({
    optional: true,
  })

  protected readonly trackBindings = useTrackBindings(() =>
    qdsSkeletonApi.getOverlayBindings({
      loading: this.loading() ?? this.overlayContext?.().loading,
      variant: this.variant(),
    }),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
