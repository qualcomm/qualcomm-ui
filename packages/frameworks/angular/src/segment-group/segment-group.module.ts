// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {IconDirective} from "@qualcomm-ui/angular/icon"

import {SegmentGroupContextDirective} from "./segment-group-context.directive"
import {SegmentGroupHiddenInputDirective} from "./segment-group-hidden-input.directive"
import {SegmentGroupItemRootDirective} from "./segment-group-item-root.directive"
import {SegmentGroupItemTextDirective} from "./segment-group-item-text.directive"
import {SegmentGroupItemComponent} from "./segment-group-item.component"
import {SegmentGroupDirective} from "./segment-group.directive"

@NgModule({
  declarations: [
    SegmentGroupContextDirective,
    SegmentGroupDirective,
    SegmentGroupHiddenInputDirective,
    SegmentGroupItemComponent,
    SegmentGroupItemRootDirective,
    SegmentGroupItemTextDirective,
  ],
  exports: [
    SegmentGroupContextDirective,
    SegmentGroupDirective,
    SegmentGroupHiddenInputDirective,
    SegmentGroupItemComponent,
    SegmentGroupItemRootDirective,
    SegmentGroupItemTextDirective,
  ],
  imports: [IconDirective],
})
export class SegmentGroupModule {}
