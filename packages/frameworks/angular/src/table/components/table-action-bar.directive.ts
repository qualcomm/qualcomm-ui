// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"

import {qdsTableApi} from "./qds-table-api"

/**
 * @deprecated in next-release, replaced by `q-table-toolbar-root` from
 * `@qualcomm-ui/angular/table-toolbar`. Will be removed in the next major
 * version.
 */
@Directive({
  selector: "[q-table-action-bar]",
  standalone: false,
})
export class TableActionBarDirective implements OnInit {
  protected readonly trackBindings = useTrackBindings(() => {
    return qdsTableApi.getActionBarBindings()
  })

  ngOnInit() {
    this.trackBindings()
  }
}
