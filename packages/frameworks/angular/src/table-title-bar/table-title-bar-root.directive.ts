// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"

/**
 * The root element of the title bar. Must be rendered within a `q-table-root`.
 * The heading and description sizes are derived from the table size.
 *
 * @example
 * ```angular-html
 * <div q-table-root>
 *   <div q-table-title-bar-root>
 *     <div q-table-title-bar-heading>Devices</div>
 *     <div q-table-title-bar-description>
 *       Devices registered to your organization.
 *     </div>
 *   </div>
 *   <div q-table-scroll-container>...</div>
 * </div>
 * ```
 */
@Directive({
  selector: "[q-table-title-bar-root]",
  standalone: false,
})
export class TableTitleBarRootDirective implements OnInit {
  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly trackBindings = useTrackBindings(() =>
    this.qdsTableRootContext().getTitleBarBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
