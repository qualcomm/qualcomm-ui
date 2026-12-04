// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {SkeletonBarDirective} from "./skeleton-bar.directive"
import {SkeletonCircleDirective} from "./skeleton-circle.directive"
import {SkeletonRowDirective} from "./skeleton-row.directive"
import {SkeletonTextDirective} from "./skeleton-text.directive"

@NgModule({
  declarations: [
    SkeletonBarDirective,
    SkeletonCircleDirective,
    SkeletonRowDirective,
    SkeletonTextDirective,
  ],
  exports: [
    SkeletonBarDirective,
    SkeletonCircleDirective,
    SkeletonRowDirective,
    SkeletonTextDirective,
  ],
})
export class SkeletonModule {}
