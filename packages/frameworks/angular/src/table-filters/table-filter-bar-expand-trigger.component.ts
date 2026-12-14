// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Component, computed, input} from "@angular/core"

import {useId, useOnDestroy} from "@qualcomm-ui/angular-core/common"
import type {LucideIconOrString} from "@qualcomm-ui/angular-core/lucide"
import {useOverflowListContext} from "@qualcomm-ui/angular-core/overflow-list"
import {BaseButtonDirective} from "@qualcomm-ui/angular/button"
import {useQdsTableRootContext} from "@qualcomm-ui/angular/table"
import {QuiPreloadDirective} from "@qualcomm-ui/angular/transitions"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {provideTableFilterBarButtonContexts} from "./table-filter-bar-button.providers"

/**
 * Shows or hides the applied filters that don't fit on one row. Render it
 * within the `q-table-filter-bar-filter-list` so that it follows the last
 * visible filter. Hidden while every applied filter fits. Renders "+N more"
 * while collapsed and "Show less" while expanded when it has no content.
 *
 * @example
 * ```angular-html
 * <button
 *   #trigger="tableFilterBarExpandTrigger"
 *   q-table-filter-bar-expand-trigger
 * >
 *   {{ trigger.expanded() ? "Fewer" : trigger.hiddenCount() + " more" }}
 * </button>
 * ```
 */
@Component({
  exportAs: "tableFilterBarExpandTrigger",
  hostDirectives: [QuiPreloadDirective],
  providers: [provideTableFilterBarButtonContexts()],
  selector: "[q-table-filter-bar-expand-trigger]",
  standalone: false,
  template: `
    <ng-content select="[q-start-icon]">
      @if (startIcon()) {
        <svg q-start-icon [icon]="startIcon()!"></svg>
      }
    </ng-content>

    <ng-content>
      {{ expanded() ? "Show less" : "+" + hiddenCount() + " more" }}
    </ng-content>

    <ng-content select="[q-end-icon]">
      @if (endIcon()) {
        <svg q-end-icon [icon]="endIcon()!"></svg>
      }
    </ng-content>
  `,
})
export class TableFilterBarExpandTriggerComponent extends BaseButtonDirective {
  /**
   * {@link https://lucide.dev/icons lucide-angular} icon, positioned after the label.
   */
  readonly endIcon = input<LucideIconOrString>()

  /**
   * {@link https://www.w3schools.com/html/html_id.asp id attribute}. If
   * omitted, a unique identifier will be generated for accessibility.
   */
  readonly id = input<string>()

  protected readonly overflowListContext = useOverflowListContext()

  protected readonly qdsTableRootContext = useQdsTableRootContext()

  /**
   * Whether every applied filter is visible.
   */
  readonly expanded = computed(() => this.overflowListContext().expanded)

  /**
   * The number of applied filters hidden while collapsed. `0` while expanded.
   */
  readonly hiddenCount = computed(() => this.overflowListContext().hiddenCount)

  /**
   * The trigger keeps a fixed size, regardless of the table size.
   */
  protected override readonly ownSize = computed(
    () =>
      this.size() ??
      this.qdsTableRootContext().getFilterBarExpandTriggerProps().size,
  )

  private readonly hostId = computed(() => useId(this, this.id()))

  private readonly onDestroy = useOnDestroy()

  constructor() {
    super()
    /**
     * The trigger bindings register the trigger's id, which writes a signal.
     * A plain getter runs within the binding effect, where writes are allowed,
     * whereas a `computed` would throw.
     */
    this.trackBindings.extendWith(() =>
      mergeProps(
        this.overflowListContext().getTriggerBindings({
          id: this.hostId(),
          onDestroy: this.onDestroy,
        }),
        this.qdsTableRootContext().getFilterBarExpandTriggerBindings({
          expanded: this.overflowListContext().expanded,
        }),
      ),
    )
  }
}
