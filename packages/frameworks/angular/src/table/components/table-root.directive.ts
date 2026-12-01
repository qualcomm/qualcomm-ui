// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  booleanAttribute,
  computed,
  Directive,
  inject,
  input,
  type OnInit,
} from "@angular/core"

import {
  normalizeProps,
  useTrackBindings,
} from "@qualcomm-ui/angular-core/machine"
import type {SignalifyInput} from "@qualcomm-ui/angular-core/signals"
import {
  createQdsTableRootApi,
  type QdsTableApiProps,
  type QdsTableSize,
} from "@qualcomm-ui/qds-core/table"
import type {Booleanish} from "@qualcomm-ui/utils/coercion"

import {
  provideQdsTableRootContext,
  QdsTableRootContextService,
} from "./qds-table-root-context.service"

/**
 * The root element that wraps the table. Parts such as the toolbar, title bar,
 * filter bar, and pagination read the table size from it.
 *
 * @example
 * ```angular-html
 * <div q-table-root>
 *   <div q-table-scroll-container>
 *     <table q-table-table>...</table>
 *   </div>
 *   <div q-table-pagination>...</div>
 * </div>
 * ```
 */
@Directive({
  providers: [provideQdsTableRootContext()],
  selector: "[q-table-root]",
  standalone: false,
})
export class TableRootDirective
  implements OnInit, SignalifyInput<QdsTableApiProps>
{
  /**
   * Whether to show column dividers
   */
  readonly showColumnDivider = input<boolean | undefined, Booleanish>(
    undefined,
    {
      transform: booleanAttribute,
    },
  )

  /**
   * Governs the size and padding of table elements and text.
   *
   * @default 'md'
   */
  readonly size = input<QdsTableSize>()

  protected readonly qdsTableRootService = inject(QdsTableRootContextService)

  protected readonly trackBindings = useTrackBindings(() =>
    this.qdsTableRootService.context().getRootBindings(),
  )

  ngOnInit() {
    this.qdsTableRootService.init(
      computed(() =>
        createQdsTableRootApi(
          {
            showColumnDivider: this.showColumnDivider(),
            size: this.size(),
          },
          normalizeProps,
        ),
      ),
    )
    this.trackBindings()
  }
}
