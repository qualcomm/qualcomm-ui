// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"

/**
 * Groups controls aligned to the end of the toolbar, such as view options and
 * primary actions.
 */
@Directive({
  selector: "[q-table-toolbar-end]",
  standalone: false,
})
export class TableToolbarEndDirective implements OnInit {
  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly trackBindings = useTrackBindings(() =>
    this.qdsTableRootContext().getToolbarEndBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
