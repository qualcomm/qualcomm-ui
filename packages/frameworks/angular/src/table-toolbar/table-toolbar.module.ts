// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {TableToolbarEndDirective} from "./table-toolbar-end.directive"
import {TableToolbarRootDirective} from "./table-toolbar-root.directive"
import {TableToolbarStartDirective} from "./table-toolbar-start.directive"

@NgModule({
  declarations: [
    TableToolbarEndDirective,
    TableToolbarRootDirective,
    TableToolbarStartDirective,
  ],
  exports: [
    TableToolbarEndDirective,
    TableToolbarRootDirective,
    TableToolbarStartDirective,
  ],
})
export class TableToolbarModule {}
