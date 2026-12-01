// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  booleanAttribute,
  computed,
  Directive,
  inject,
  Injector,
  input,
  type OnInit,
  output,
} from "@angular/core"

import {useFilterSetContext} from "@qualcomm-ui/angular-core/filter-set"
import {useTrackBindings} from "@qualcomm-ui/angular-core/machine"
import {
  OverflowListContextService,
  provideOverflowListContext,
  useOverflowList,
} from "@qualcomm-ui/angular-core/overflow-list"
import {
  provideQdsButtonPropsContext,
  QdsButtonPropsContextService,
} from "@qualcomm-ui/angular/button"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"
import type {Booleanish} from "@qualcomm-ui/utils/coercion"

/**
 * The root element of the filter bar. Must be rendered within a
 * `q-table-root` and a filter set, such as a `q-filter-set-provider`. Hidden
 * while no filters are applied.
 *
 * @example
 * ```angular-html
 * <ng-container q-filter-set-provider [value]="filterSet()">
 *   <div q-table-root>
 *     <div q-table-filter-bar-root>
 *       <div q-table-filter-bar-filter-list>
 *         <button q-table-filter-bar-expand-trigger></button>
 *       </div>
 *       <button q-table-filter-bar-clear-trigger></button>
 *     </div>
 *     <div q-table-scroll-container>...</div>
 *   </div>
 * </ng-container>
 * ```
 */
@Directive({
  providers: [provideOverflowListContext(), provideQdsButtonPropsContext()],
  selector: "[q-table-filter-bar-root]",
  standalone: false,
})
export class TableFilterBarRootDirective implements OnInit {
  /**
   * The initial expanded state. Use when you don't need to control the
   * expanded state.
   *
   * @default false
   */
  readonly defaultExpanded = input<boolean | undefined, Booleanish>(undefined, {
    transform: booleanAttribute,
  })

  /**
   * The controlled expanded state. When `false`, the applied filters are
   * clamped to a single row.
   */
  readonly expanded = input<boolean | undefined>()

  /**
   * Emits when the expanded state changes.
   */
  readonly expandedChanged = output<boolean>()

  protected readonly qdsTableRootContext = useQdsTableRootContext()

  protected readonly filterSetContext = useFilterSetContext()

  protected readonly overflowListService = inject(OverflowListContextService)

  protected readonly buttonPropsService = inject(QdsButtonPropsContextService)

  private readonly injector = inject(Injector)

  /**
   * Removing the root's class, rather than only hiding it, keeps the table
   * from styling itself as if a filter bar were shown.
   */
  protected readonly trackBindings = useTrackBindings(() =>
    this.filterSetContext().valueCount === 0
      ? {hidden: true}
      : this.qdsTableRootContext().getFilterBarBindings(),
  )

  ngOnInit() {
    this.overflowListService.init(
      useOverflowList(
        computed(() => ({
          count: this.filterSetContext().getValueItems().length,
          defaultExpanded: this.defaultExpanded(),
          expanded: this.expanded(),
          onExpandedChange: (expanded) => this.expandedChanged.emit(expanded),
        })),
        this.injector,
      ),
    )
    this.buttonPropsService.init(
      computed(() => this.qdsTableRootContext().getFilterBarButtonProps()),
    )
    this.trackBindings()
  }
}
