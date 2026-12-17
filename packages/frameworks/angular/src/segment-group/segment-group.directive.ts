// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, Directive, inject, input} from "@angular/core"

import {normalizeProps} from "@qualcomm-ui/angular-core/machine"
import {
  CoreRadioGroupDirective,
  provideRadioContext,
} from "@qualcomm-ui/angular-core/radio"
import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import type {RadioOrientation} from "@qualcomm-ui/core/radio"
import {
  createQdsSegmentGroupApi,
  type QdsSegmentGroupApiProps,
  type QdsSegmentGroupDensity,
  type QdsSegmentGroupEmphasis,
  type QdsSegmentGroupLayout,
  type QdsSegmentGroupShape,
  type QdsSegmentGroupSize,
} from "@qualcomm-ui/qds-core/segment-group"

import {
  provideQdsSegmentGroupContext,
  QdsSegmentGroupContextService,
} from "./qds-segment-group-context.service"

/**
 * Groups the segment group's items. Apply to a `<fieldset>` element. Supports
 * `ngModel`, `formControl`, and `formControlName` bindings with a
 * `string | null` value.
 */
@Directive({
  providers: [provideRadioContext(), provideQdsSegmentGroupContext()],
  selector: "[q-segment-group]",
  standalone: false,
})
export class SegmentGroupDirective
  extends CoreRadioGroupDirective
  implements SignalifyInput<QdsSegmentGroupApiProps>
{
  /**
   * The density of the items. Governs padding and height.
   *
   * @default 'default'
   */
  readonly density = input<QdsSegmentGroupDensity | undefined>()

  /**
   * Governs the color of the checked item.
   *
   * @default 'inverse'
   */
  readonly emphasis = input<QdsSegmentGroupEmphasis | undefined>()

  /**
   * The layout used to display the segment group.
   * @option `'hug'`: Content-sized. The width matches the items only.
   * @option `'fill'`: Full width. Items share the available space evenly.
   *
   * @default 'hug'
   */
  readonly layout = input<QdsSegmentGroupLayout | undefined>()

  /**
   * Orientation of the segment group.
   *
   * @default 'horizontal'
   */
  override readonly orientation = input<RadioOrientation | undefined>(
    "horizontal",
  )

  /**
   * Governs the corner shape of the track and the checked item.
   *
   * @default 'square'
   */
  readonly shape = input<QdsSegmentGroupShape | undefined>()

  /**
   * Governs the size of the items, text, and icons.
   *
   * @default 'md'
   */
  readonly size = input<QdsSegmentGroupSize | undefined>()

  protected override readonly orientationDefault: RadioOrientation =
    "horizontal"

  protected readonly qdsSegmentGroupService = inject(
    QdsSegmentGroupContextService,
  )

  override ngOnInit() {
    super.ngOnInit()

    this.qdsSegmentGroupService.init(
      computed(() =>
        createQdsSegmentGroupApi(
          {
            density: this.density(),
            emphasis: this.emphasis(),
            layout: this.layout(),
            shape: this.shape(),
            size: this.size(),
          },
          normalizeProps,
        ),
      ),
    )

    this.trackBindings.extendWith(
      computed(() => this.qdsSegmentGroupService.context().getRootBindings()),
    )
  }
}
