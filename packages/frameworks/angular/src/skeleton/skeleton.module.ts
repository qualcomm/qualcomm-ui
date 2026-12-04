// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {SkeletonBarDirective} from "./skeleton-bar.directive"
import {SkeletonCircleDirective} from "./skeleton-circle.directive"
import {SkeletonOverlayDirective} from "./skeleton-overlay.directive"
import {SkeletonTextDirective} from "./skeleton-text.directive"

@NgModule({
  declarations: [
    SkeletonBarDirective,
    SkeletonCircleDirective,
    SkeletonOverlayDirective,
    SkeletonTextDirective,
  ],
  exports: [
    SkeletonBarDirective,
    SkeletonCircleDirective,
    SkeletonOverlayDirective,
    SkeletonTextDirective,
  ],
})
export class SkeletonModule {}
