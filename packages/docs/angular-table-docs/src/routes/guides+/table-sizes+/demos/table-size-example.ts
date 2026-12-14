import {Component, input} from "@angular/core"

import {ButtonModule} from "@qualcomm-ui/angular/button"
import {PaginationModule} from "@qualcomm-ui/angular/pagination"
import {
  createAngularTable,
  createTablePagination,
  TableModule,
} from "@qualcomm-ui/angular/table"
import {TableToolbarModule} from "@qualcomm-ui/angular/table-toolbar"
import {getCoreRowModel, getPaginationRowModel} from "@qualcomm-ui/core/table"
import type {QdsTableSize} from "@qualcomm-ui/qds-core/table"

import {userColumns, userData} from "./data"

@Component({
  imports: [ButtonModule, PaginationModule, TableModule, TableToolbarModule],
  selector: "table-size-example",
  template: `
    <div q-table-root [size]="size()">
      <div q-table-toolbar-root>
        <div q-table-toolbar-start>
          <button q-button variant="outline">Filters</button>
        </div>
        <div q-table-toolbar-end>
          <button q-button variant="outline">Export</button>
        </div>
      </div>
      <div q-table-scroll-container>
        <table q-table-table>
          <thead q-table-header>
            @for (
              headerGroup of table.getHeaderGroups();
              track headerGroup.id
            ) {
              <tr q-table-row>
                @for (header of headerGroup.headers; track header.id) {
                  <th q-table-header-cell>
                    <ng-container *renderHeader="header; let value">
                      {{ value }}
                    </ng-container>
                  </th>
                }
              </tr>
            }
          </thead>
          <tbody q-table-body>
            @for (row of table.getRowModel().rows; track row.id) {
              <tr q-table-row>
                @for (cell of row.getVisibleCells(); track cell.id) {
                  <td q-table-cell>
                    <ng-container *renderCell="cell; let value">
                      {{ value }}
                    </ng-container>
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
      <div
        q-table-pagination
        [count]="pagination.count()"
        [page]="pagination.page()"
        [pageSize]="pagination.pageSize()"
        (pageChanged)="pagination.onPageChange($event)"
      >
        <div *paginationContext="let context" q-pagination-page-metadata>
          @let meta = context.pageMetadata;
          {{ meta.pageStart }}-{{ meta.pageEnd }} of {{ meta.count }} results
        </div>
        <div q-pagination-page-buttons></div>
      </div>
    </div>
  `,
})
export class TableSizeExample {
  readonly size = input<QdsTableSize>()

  protected readonly table = createAngularTable(() => ({
    columns: userColumns,
    data: userData,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  }))

  protected readonly pagination = createTablePagination(this.table)
}
