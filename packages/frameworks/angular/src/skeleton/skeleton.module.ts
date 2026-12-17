// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {SkeletonBlockDirective} from "./skeleton-block.directive"
import {SkeletonCircleDirective} from "./skeleton-circle.directive"
import {SkeletonOverlayProviderDirective} from "./skeleton-overlay-provider.directive"
import {SkeletonOverlayDirective} from "./skeleton-overlay.directive"
import {SkeletonTextDirective} from "./skeleton-text.directive"

@NgModule({
  declarations: [
    SkeletonBlockDirective,
    SkeletonCircleDirective,
    SkeletonOverlayDirective,
    SkeletonOverlayProviderDirective,
    SkeletonTextDirective,
  ],
  exports: [
    SkeletonBlockDirective,
    SkeletonCircleDirective,
    SkeletonOverlayDirective,
    SkeletonOverlayProviderDirective,
    SkeletonTextDirective,
  ],
})
export class SkeletonModule {}
