// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"

/**
 * Supporting text displayed below the heading.
 */
@Directive({
  selector: "[q-table-title-bar-description]",
  standalone: false,
})
export class TableTitleBarDescriptionDirective implements OnInit {
  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly trackBindings = useTrackBindings(() =>
    this.qdsTableRootContext().getTitleBarDescriptionBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
