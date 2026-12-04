// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, Directive} from "@angular/core"

import {CoreRadioItemLabelDirective} from "@qualcomm-ui/angular-core/radio"

import {useQdsSegmentGroupContext} from "./qds-segment-group-context.service"

/**
 * The text of a segment group item.
 */
@Directive({
  selector: "[q-segment-group-item-text]",
  standalone: false,
})
export class SegmentGroupItemTextDirective extends CoreRadioItemLabelDirective {
  protected readonly qdsSegmentGroupContext = useQdsSegmentGroupContext()

  constructor() {
    super()
    this.trackBindings.extendWith(
      computed(() => this.qdsSegmentGroupContext().getItemTextBindings()),
    )
  }
}
