// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, Directive} from "@angular/core"

import {CoreRadioItemHiddenInputDirective} from "@qualcomm-ui/angular-core/radio"

import {useQdsSegmentGroupContext} from "./qds-segment-group-context.service"

/**
 * The hidden radio input of a segment group item.
 */
@Directive({
  selector: "input[q-segment-group-hidden-input]",
  standalone: false,
})
export class SegmentGroupHiddenInputDirective extends CoreRadioItemHiddenInputDirective {
  protected readonly qdsSegmentGroupContext = useQdsSegmentGroupContext()

  constructor() {
    super()
    this.trackBindings.extendWith(
      computed(() =>
        this.qdsSegmentGroupContext().getItemHiddenInputBindings(),
      ),
    )
  }
}
