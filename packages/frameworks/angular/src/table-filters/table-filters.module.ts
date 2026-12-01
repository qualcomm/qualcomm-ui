// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {QBindDirective} from "@qualcomm-ui/angular-core/machine"
import {
  EndIconDirective,
  IconDirective,
  StartIconDirective,
} from "@qualcomm-ui/angular/icon"
import {TagDirective} from "@qualcomm-ui/angular/tag"

import {TableFilterBarClearTriggerComponent} from "./table-filter-bar-clear-trigger.component"
import {TableFilterBarExpandTriggerComponent} from "./table-filter-bar-expand-trigger.component"
import {TableFilterBarFilterListComponent} from "./table-filter-bar-filter-list.component"
import {TableFilterBarRootDirective} from "./table-filter-bar-root.directive"
import {TableFilterBarComponent} from "./table-filter-bar.component"

@NgModule({
  declarations: [
    TableFilterBarClearTriggerComponent,
    TableFilterBarComponent,
    TableFilterBarExpandTriggerComponent,
    TableFilterBarFilterListComponent,
    TableFilterBarRootDirective,
  ],
  exports: [
    TableFilterBarClearTriggerComponent,
    TableFilterBarComponent,
    TableFilterBarExpandTriggerComponent,
    TableFilterBarFilterListComponent,
    TableFilterBarRootDirective,
  ],
  imports: [
    EndIconDirective,
    IconDirective,
    QBindDirective,
    StartIconDirective,
    TagDirective,
  ],
})
export class TableFiltersModule {}
