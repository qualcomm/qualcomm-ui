import {Component, signal} from "@angular/core"
import {FormsModule} from "@angular/forms"
import {LucideSearch} from "@lucide/angular"

import {provideIcons} from "@qualcomm-ui/angular-core/lucide"
import {ButtonModule} from "@qualcomm-ui/angular/button"
import {createAngularTable, TableModule} from "@qualcomm-ui/angular/table"
import {TableToolbarModule} from "@qualcomm-ui/angular/table-toolbar"
import {TextInputModule} from "@qualcomm-ui/angular/text-input"
import {
  createColumnHelper,
  getCoreRowModel,
  getFilteredRowModel,
} from "@qualcomm-ui/core/table"

interface User {
  accountStatus: string
  country: string
  role: string
  username: string
}

const data: User[] = [
  {
    accountStatus: "active",
    country: "US",
    role: "admin",
    username: "john_pond1",
  },
  {
    accountStatus: "suspended",
    country: "CA",
    role: "user",
    username: "anne.m15",
  },
  {
    accountStatus: "pending",
    country: "US",
    role: "moderator",
    username: "joe_dirte",
  },
  {accountStatus: "active", country: "GB", role: "user", username: "sam.lee"},
]

const columnHelper = createColumnHelper<User>()

const columns = [
  columnHelper.accessor("username", {header: "Username"}),
  columnHelper.accessor("role", {header: "Role"}),
  columnHelper.accessor("accountStatus", {header: "Account Status"}),
  columnHelper.accessor("country", {header: "Country"}),
]

@Component({
  imports: [
    ButtonModule,
    FormsModule,
    TableModule,
    TableToolbarModule,
    TextInputModule,
  ],
  providers: [provideIcons({LucideSearch})],
  selector: "table-toolbar-demo",
  template: `
    <div q-table-root>
      <div q-table-toolbar-root>
        <div q-table-toolbar-start>
          <q-text-input
            aria-label="Search users"
            class="w-56"
            placeholder="Search..."
            startIcon="Search"
            [(ngModel)]="globalFilter"
          />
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
    </div>
  `,
})
export class TableToolbarDemo {
  readonly globalFilter = signal("")

  protected readonly table = createAngularTable<User>(() => ({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onGlobalFilterChange: (updater) =>
      this.globalFilter.update((prev) =>
        typeof updater === "function" ? updater(prev) : updater,
      ),
    state: {globalFilter: this.globalFilter()},
  }))
}
