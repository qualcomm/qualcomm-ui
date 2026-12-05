// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  booleanAttribute,
  computed,
  Directive,
  inject,
  input,
  type OnInit,
} from "@angular/core"

import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import type {QdsSkeletonOverlayProviderProps} from "@qualcomm-ui/qds-core/skeleton"
import type {Booleanish} from "@qualcomm-ui/utils/coercion"

import {
  provideQdsSkeletonOverlayContext,
  QdsSkeletonOverlayContextService,
  type SkeletonOverlayContextValue,
  useQdsSkeletonOverlayContext,
} from "./qds-skeleton-overlay-context.service"

/**
 * Shares a `loading` value with every `q-skeleton-overlay` inside it. Adds no
 * bindings to its host, so it can be placed on an `ng-container`.
 */
@Directive({
  providers: [provideQdsSkeletonOverlayContext()],
  selector: "[q-skeleton-overlay-provider]",
  standalone: false,
})
export class SkeletonOverlayProviderDirective
  implements SignalifyInput<QdsSkeletonOverlayProviderProps>, OnInit
{
  /**
   * Whether the content inside the provider is still loading. Applies to every
   * overlay inside the provider that doesn't set its own `loading` input.
   * When omitted, the provider uses the value of the nearest outer provider.
   *
   * @default true
   */
  readonly loading = input<boolean | undefined, Booleanish>(undefined, {
    transform: booleanAttribute,
  })

  protected readonly overlayContextService = inject(
    QdsSkeletonOverlayContextService,
  )

  /**
   * Skips this directive's own provider so a nested provider can read the
   * value of the provider around it.
   */
  protected readonly parentOverlayContext = useQdsSkeletonOverlayContext({
    optional: true,
    skipSelf: true,
  })

  ngOnInit() {
    this.overlayContextService.init(
      computed<SkeletonOverlayContextValue>(() => ({
        loading: this.loading() ?? this.parentOverlayContext?.().loading,
      })),
    )
  }
}
