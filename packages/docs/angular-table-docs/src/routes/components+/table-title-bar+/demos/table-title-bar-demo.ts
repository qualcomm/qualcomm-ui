import {Component} from "@angular/core"

import {createAngularTable, TableModule} from "@qualcomm-ui/angular/table"
import {TableTitleBarModule} from "@qualcomm-ui/angular/table-title-bar"
import {createColumnHelper, getCoreRowModel} from "@qualcomm-ui/core/table"

interface Member {
  email: string
  name: string
  role: string
}

const data: Member[] = [
  {email: "jpond@example.com", name: "John Pond", role: "Owner"},
  {email: "amiller@example.com", name: "Anne Miller", role: "Editor"},
  {email: "jdirte@example.com", name: "Joe Dirte", role: "Viewer"},
]

const columnHelper = createColumnHelper<Member>()

const columns = [
  columnHelper.accessor("name", {header: "Name"}),
  columnHelper.accessor("email", {header: "Email"}),
  columnHelper.accessor("role", {header: "Role"}),
]

@Component({
  imports: [TableModule, TableTitleBarModule],
  selector: "table-title-bar-demo",
  template: `
    <div q-table-root>
      <div q-table-title-bar-root>
        <div q-table-title-bar-heading>Team Members</div>
        <div q-table-title-bar-description>
          Everyone with access to this workspace.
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
export class TableTitleBarDemo {
  protected readonly table = createAngularTable(() => ({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
  }))
}
