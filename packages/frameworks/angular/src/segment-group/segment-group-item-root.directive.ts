// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, Directive} from "@angular/core"

import {
  CoreRadioRootDirective,
  provideRadioItemContext,
} from "@qualcomm-ui/angular-core/radio"
import {QuiPreloadDirective} from "@qualcomm-ui/angular/transitions"

import {useQdsSegmentGroupContext} from "./qds-segment-group-context.service"

/**
 * A segment group item container. Apply to a `<label>` element.
 */
@Directive({
  hostDirectives: [QuiPreloadDirective],
  providers: [provideRadioItemContext()],
  selector: "[q-segment-group-item-root]",
  standalone: false,
})
export class SegmentGroupItemRootDirective extends CoreRadioRootDirective {
  protected readonly qdsSegmentGroupContext = useQdsSegmentGroupContext()

  override ngOnInit() {
    super.ngOnInit()

    this.trackBindings.extendWith(
      computed(() => this.qdsSegmentGroupContext().getItemBindings()),
    )
  }
}
