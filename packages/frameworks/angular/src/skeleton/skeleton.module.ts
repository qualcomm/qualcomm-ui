// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {SkeletonBoxDirective} from "./skeleton-box.directive"
import {SkeletonCircleDirective} from "./skeleton-circle.directive"
import {SkeletonOverlayProviderDirective} from "./skeleton-overlay-provider.directive"
import {SkeletonOverlayDirective} from "./skeleton-overlay.directive"
import {SkeletonTextDirective} from "./skeleton-text.directive"

@NgModule({
  declarations: [
    SkeletonBoxDirective,
    SkeletonCircleDirective,
    SkeletonOverlayDirective,
    SkeletonOverlayProviderDirective,
    SkeletonTextDirective,
  ],
  exports: [
    SkeletonBoxDirective,
    SkeletonCircleDirective,
    SkeletonOverlayDirective,
    SkeletonOverlayProviderDirective,
    SkeletonTextDirective,
  ],
})
export class SkeletonModule {}
