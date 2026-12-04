// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"

import {qdsSkeletonApi} from "./qds-skeleton-api"

/**
 * A rectangular placeholder. Fills the width of its container and matches the
 * current font size by default.
 */
@Directive({
  selector: "[q-skeleton-bar]",
  standalone: false,
})
export class SkeletonBarDirective implements OnInit {
  protected readonly trackBindings = useTrackBindings(() =>
    qdsSkeletonApi.getBarBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
