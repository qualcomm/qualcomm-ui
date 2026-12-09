// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Directive, type OnInit} from "@angular/core"

import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"

import {qdsSkeletonApi} from "./qds-skeleton-api"

/**
 * A circular placeholder, typically for avatars or icons. The height follows the
 * width.
 */
@Directive({
  selector: "[q-skeleton-circle]",
  standalone: false,
})
export class SkeletonCircleDirective implements OnInit {
  protected readonly trackBindings = useTrackBindings(() =>
    qdsSkeletonApi.getCircleBindings(),
  )

  ngOnInit() {
    this.trackBindings()
  }
}
