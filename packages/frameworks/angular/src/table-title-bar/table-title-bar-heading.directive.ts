// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"

/**
 * The title of the table.
 */
@Directive({
  selector: "[q-table-title-bar-heading]",
  standalone: false,
})
export class TableTitleBarHeadingDirective implements OnInit {
  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly trackBindings = useTrackBindings(() =>
    this.qdsTableRootContext().getTitleBarHeadingBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
