// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, Directive, inject, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {
  provideQdsButtonPropsContext,
  QdsButtonPropsContextService,
} from "@qualcomm-ui/angular/button"
import {
  provideQdsInputPropsContext,
  QdsInputPropsContextService,
} from "@qualcomm-ui/angular/input"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"

/**
 * The root element of the toolbar. Must be rendered within a `q-table-root`.
 * Buttons and inputs rendered inside the toolbar inherit a size derived from
 * the table size, unless they set their own `size`.
 *
 * @example
 * ```angular-html
 * <div q-table-root>
 *   <div q-table-toolbar-root>
 *     <div q-table-toolbar-start>...</div>
 *     <div q-table-toolbar-end>...</div>
 *   </div>
 *   <div q-table-scroll-container>...</div>
 * </div>
 * ```
 */
@Directive({
  providers: [provideQdsButtonPropsContext(), provideQdsInputPropsContext()],
  selector: "[q-table-toolbar-root]",
  standalone: false,
})
export class TableToolbarRootDirective implements OnInit {
  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly buttonPropsService = inject(QdsButtonPropsContextService)

  protected readonly inputPropsService = inject(QdsInputPropsContextService)

  protected readonly trackBindings = useTrackBindings(() =>
    this.qdsTableRootContext().getToolbarBindings(),
  )

  ngOnInit() {
    this.buttonPropsService.init(
      computed(() => this.qdsTableRootContext().getToolbarButtonProps()),
    )
    this.inputPropsService.init(
      computed(() => this.qdsTableRootContext().getToolbarInputProps()),
    )
    this.trackBindings()
  }
}
