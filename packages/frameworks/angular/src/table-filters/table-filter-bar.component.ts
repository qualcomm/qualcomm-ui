// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Component} from "@angular/core"

import {provideOverflowListContext} from "@qualcomm-ui/angular-core/overflow-list"
import {provideQdsButtonPropsContext} from "@qualcomm-ui/angular/button"

import {TableFilterBarRootDirective} from "./table-filter-bar-root.directive"

/**
 * Shows the applied filters of the surrounding filter set as dismissable tags,
 * with triggers to show the filters that don't fit on one row and to clear
 * every filter. Must be rendered within a `q-table-root` and a filter set,
 * such as a `q-filter-set-provider`. Hidden while no filters are applied. To
 * customize its parts, use `q-table-filter-bar-root` instead.
 *
 * @example
 * ```angular-html
 * <ng-container q-filter-set-provider [value]="filterSet()">
 *   <div q-table-root>
 *     <div q-table-filter-bar></div>
 *     <div q-table-scroll-container>...</div>
 *   </div>
 * </ng-container>
 * ```
 */
@Component({
  providers: [provideOverflowListContext(), provideQdsButtonPropsContext()],
  selector: "[q-table-filter-bar]",
  standalone: false,
  template: `
    <div q-table-filter-bar-filter-list>
      <button q-table-filter-bar-expand-trigger></button>
    </div>
    <button q-table-filter-bar-clear-trigger></button>
  `,
})
export class TableFilterBarComponent extends TableFilterBarRootDirective {}
