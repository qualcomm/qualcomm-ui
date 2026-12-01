// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {computed, Directive} from "@angular/core"

import {providePaginationContext} from "@qualcomm-ui/angular-core/pagination"
import {
  PaginationRootDirective,
  provideQdsPaginationContext,
} from "@qualcomm-ui/angular/pagination"

import {qdsTableApi} from "./qds-table-api"
import {useQdsTableRootContext} from "./qds-table-root-context.service"

/**
 * Pagination controls displayed at the bottom of the table. Extends
 * `q-pagination-root`, so its children are the pagination parts. Within a
 * `q-table-root`, the pagination size is derived from the table size unless
 * `size` is set. Use `createTablePagination` to connect it to the table's
 * pagination state.
 *
 * @example
 * ```angular-html
 * <div q-table-root>
 *   <div q-table-scroll-container>...</div>
 *   <div
 *     q-table-pagination
 *     [count]="pagination.count()"
 *     [page]="pagination.page()"
 *     [pageSize]="pagination.pageSize()"
 *     (pageChanged)="pagination.onPageChange($event)"
 *     (pageSizeChanged)="pagination.onPageSizeChange($event)"
 *   >
 *     <div q-pagination-page-buttons></div>
 *   </div>
 * </div>
 * ```
 */
@Directive({
  providers: [providePaginationContext(), provideQdsPaginationContext()],
  selector: "[q-table-pagination]",
  standalone: false,
})
export class TablePaginationDirective extends PaginationRootDirective {
  protected readonly qdsTableRootContext = useQdsTableRootContext({
    optional: true,
  })

  protected override readonly resolvedSize = computed(
    () => this.size() ?? this.qdsTableRootContext?.().getPaginationProps().size,
  )

  constructor() {
    super()
    this.trackBindings.extendWith(
      computed(() => qdsTableApi.getPaginationBindings()),
    )
  }
}
