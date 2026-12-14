// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Component, computed, input} from "@angular/core"

import {useFilterSetContext} from "@qualcomm-ui/angular-core/filter-set"
import type {LucideIconOrString} from "@qualcomm-ui/angular-core/lucide"
import {BaseButtonDirective} from "@qualcomm-ui/angular/button"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"
import {QuiPreloadDirective} from "@qualcomm-ui/angular/transitions"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {provideTableFilterBarButtonContexts} from "./table-filter-bar-button.providers"

/**
 * Removes every applied filter when clicked. Renders "Clear all" when it has
 * no content.
 *
 * @example
 * ```angular-html
 * <div q-table-filter-bar-root>
 *   <div q-table-filter-bar-filter-list>...</div>
 *   <button q-table-filter-bar-clear-trigger></button>
 * </div>
 * ```
 */
@Component({
  hostDirectives: [QuiPreloadDirective],
  providers: [provideTableFilterBarButtonContexts()],
  selector: "[q-table-filter-bar-clear-trigger]",
  standalone: false,
  template: `
    <ng-content select="[q-start-icon]">
      @if (startIcon()) {
        <svg q-start-icon [icon]="startIcon()!"></svg>
      }
    </ng-content>

    <ng-content>Clear all</ng-content>

    <ng-content select="[q-end-icon]">
      @if (endIcon()) {
        <svg q-end-icon [icon]="endIcon()!"></svg>
      }
    </ng-content>
  `,
})
export class TableFilterBarClearTriggerComponent extends BaseButtonDirective {
  /**
   * {@link https://lucide.dev/icons lucide-angular} icon, positioned after the label.
   */
  readonly endIcon = input<LucideIconOrString>()

  protected readonly filterSetContext = useFilterSetContext()

  protected readonly qdsTableRootContext = useQdsTableRootContext()

  constructor() {
    super()
    this.trackBindings.extendWith(
      computed(() =>
        mergeProps(
          this.qdsTableRootContext().getFilterBarClearTriggerBindings(),
          {
            onclick: () => this.filterSetContext().clearAll(),
          },
        ),
      ),
    )
  }
}
