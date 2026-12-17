import {Component} from "@angular/core"

import {PaginationModule} from "@qualcomm-ui/angular/pagination"
import {
  createAngularTable,
  createTablePagination,
  TableModule,
} from "@qualcomm-ui/angular/table"
import {
  createColumnHelper,
  getCoreRowModel,
  getPaginationRowModel,
} from "@qualcomm-ui/core/table"

interface Device {
  id: string
  location: string
  status: string
}

const locations = ["San Diego", "Austin", "Boulder", "Raleigh"]
const statuses = ["online", "offline", "updating"]

const data: Device[] = Array.from({length: 24}, (_, index) => ({
  id: `device-${String(index + 1).padStart(3, "0")}`,
  location: locations[index % locations.length],
  status: statuses[index % statuses.length],
}))

const columnHelper = createColumnHelper<Device>()

const columns = [
  columnHelper.accessor("id", {header: "Device"}),
  columnHelper.accessor("location", {header: "Location"}),
  columnHelper.accessor("status", {header: "Status"}),
]

@Component({
  imports: [PaginationModule, TableModule],
  selector: "table-pagination-demo",
  template: `
    <div q-table-root>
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
          {{ meta.pageStart }}-{{ meta.pageEnd }} of {{ meta.count }} devices
        </div>
        <div q-pagination-page-buttons></div>
      </div>
    </div>
  `,
})
export class TablePaginationDemo {
  protected readonly table = createAngularTable(() => ({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {pagination: {pageIndex: 0, pageSize: 5}},
  }))

  protected readonly pagination = createTablePagination(this.table)
}
