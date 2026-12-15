// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"

/**
 * Groups controls aligned to the start of the toolbar, such as filters.
 */
@Directive({
  selector: "[q-table-toolbar-start]",
  standalone: false,
})
export class TableToolbarStartDirective implements OnInit {
  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly trackBindings = useTrackBindings(() =>
    this.qdsTableRootContext().getToolbarStartBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
