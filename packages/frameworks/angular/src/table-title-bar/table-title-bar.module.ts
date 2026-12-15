// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {NgModule} from "@angular/core"

import {TableTitleBarDescriptionDirective} from "./table-title-bar-description.directive"
import {TableTitleBarHeadingDirective} from "./table-title-bar-heading.directive"
import {TableTitleBarRootDirective} from "./table-title-bar-root.directive"

@NgModule({
  declarations: [
    TableTitleBarDescriptionDirective,
    TableTitleBarHeadingDirective,
    TableTitleBarRootDirective,
  ],
  exports: [
    TableTitleBarDescriptionDirective,
    TableTitleBarHeadingDirective,
    TableTitleBarRootDirective,
  ],
})
export class TableTitleBarModule {}
