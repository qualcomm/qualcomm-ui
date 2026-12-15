// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"

import {qdsTableApi} from "./qds-table-api"

/**
 * @deprecated in next-release, replaced by `q-table-title-bar-root` from
 * `@qualcomm-ui/angular/table-title-bar`. Will be removed in the next major
 * version.
 */
@Directive({
  selector: "[q-table-title-bar]",
  standalone: false,
})
export class TableTitleBarDirective implements OnInit {
  protected readonly trackBindings = useTrackBindings(() => {
    return qdsTableApi.getTitleBarBindings()
  })

  ngOnInit() {
    this.trackBindings()
  }
}
