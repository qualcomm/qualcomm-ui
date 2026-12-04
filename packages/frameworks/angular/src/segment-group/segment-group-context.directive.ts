// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, inject} from "@angular/core"

import {ApiContextDirective} from "@qualcomm-ui/angular-core/machine"
import {RadioContextService} from "@qualcomm-ui/angular-core/radio"
import type {RadioApi} from "@qualcomm-ui/core/radio"

/**
 * Access the API of the {@link SegmentGroupDirective} in the template.
 *
 * @example
 * ```angular-html
 * <fieldset q-segment-group>
 *   <ng-container *segmentGroupContext="let segmentGroupApi">
 *     <button (click)="segmentGroupApi.clearValue()">Clear</button>
 *   </ng-container>
 * </fieldset>
 * ```
 */
@Directive({
  selector: "[segmentGroupContext]",
  standalone: false,
})
export class SegmentGroupContextDirective extends ApiContextDirective<RadioApi> {
  constructor() {
    const contextService = inject(RadioContextService)
    super(contextService, "segmentGroupContext")
  }

  /**
   * Provides intellisense for the context in the template.
   */
  static ngTemplateContextGuard(
    _dir: SegmentGroupContextDirective,
    _ctx: unknown,
  ): _ctx is {$implicit: RadioApi} {
    return true
  }
}
