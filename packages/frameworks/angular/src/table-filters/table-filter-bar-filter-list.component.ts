// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Component, computed, input, type OnInit} from "@angular/core"

import {useId, useOnDestroy} from "@qualcomm-ui/angular-core/common"
import {useFilterSetContext} from "@qualcomm-ui/angular-core/filter-set"
import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {useOverflowListContext} from "@qualcomm-ui/angular-core/overflow-list"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"
import type {FilterSetValueItem} from "@qualcomm-ui/core/filter-set"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

/**
 * Lists the applied filters as dismissable tags, followed by its content.
 * Clamped to a single row unless the filter bar is expanded. Render the
 * `q-table-filter-bar-expand-trigger` inside it so that it follows the last
 * visible tag.
 *
 * @example
 * ```angular-html
 * <div q-table-filter-bar-filter-list>
 *   <button q-table-filter-bar-expand-trigger></button>
 * </div>
 * ```
 */
@Component({
  selector: "[q-table-filter-bar-filter-list]",
  standalone: false,
  template: `
    @for (item of items(); track item.filterId + ":" + item.value) {
      @let text = getText(item);
      <span
        q-tag
        [dismissLabel]="'Remove ' + text"
        [emphasis]="tagProps().emphasis"
        [q-bind]="overflowListContext().getItemBindings({index: $index})"
        [shape]="tagProps().shape"
        [size]="tagProps().size"
        [variant]="tagProps().variant"
        (dismiss)="removeItem(item)"
      >
        {{ text }}
      </span>
    }
    <ng-content />
  `,
})
export class TableFilterBarFilterListComponent implements OnInit {
  /**
   * {@link https://www.w3schools.com/html/html_id.asp id attribute}. If
   * omitted, a unique identifier will be generated for accessibility.
   */
  readonly id = input<string>()

  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly filterSetContext = useFilterSetContext()

  protected readonly overflowListContext = useOverflowListContext()

  protected readonly items = computed(() =>
    this.filterSetContext().getValueItems(),
  )

  protected readonly tagProps = computed(() =>
    this.qdsTableRootContext().getFilterBarTagProps(),
  )

  private readonly hostId = computed(() => useId(this, this.id()))

  private readonly onDestroy = useOnDestroy()

  protected readonly trackBindings = useTrackBindings(() =>
    mergeProps(
      this.overflowListContext().getRootBindings({
        id: this.hostId(),
        onDestroy: this.onDestroy,
      }),
      this.qdsTableRootContext().getFilterBarFilterListBindings({
        expanded: this.overflowListContext().expanded,
      }),
    ),
  )

  protected getText(item: FilterSetValueItem): string {
    return `${this.filterSetContext().getFilterLabel(item.filterId)}: ${item.label}`
  }

  protected removeItem(item: FilterSetValueItem): void {
    this.filterSetContext().removeFilterValue(item.filterId, item.value)
  }

  ngOnInit() {
    this.trackBindings()
  }
}
