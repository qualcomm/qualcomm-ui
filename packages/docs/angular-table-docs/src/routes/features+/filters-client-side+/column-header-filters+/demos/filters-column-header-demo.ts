import {Component, computed} from "@angular/core"

import {FiltersModule, useFilterSet} from "@qualcomm-ui/angular/filters"
import {PaginationModule} from "@qualcomm-ui/angular/pagination"
import {PopoverModule} from "@qualcomm-ui/angular/popover"
import {
  createAngularTable,
  createTablePagination,
  TableModule,
} from "@qualcomm-ui/angular/table"
import {TableFiltersModule} from "@qualcomm-ui/angular/table-filters"
import {
  dateFilter,
  type DateFilterPreset,
  defineFilters,
  type IdentifiedFilterDefinition,
  listFilter,
  rangeFilter,
  textFilter,
} from "@qualcomm-ui/core/filters"
import {
  type ColumnDef,
  createColumnHelper,
  createDateFilterFn,
  getCoreRowModel,
  getFacetedMinMaxValues,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getTableFilterSetProps,
} from "@qualcomm-ui/core/table"

import {createDeviceQuery, type Device} from "./data"

const presets: DateFilterPreset[] = [
  {label: "2025", range: () => ["2025-01-01", "2025-12-31"], value: "2025"},
  {label: "2026", range: () => ["2026-01-01", "2026-12-31"], value: "2026"},
]

// filter ids match the column ids
const filters = defineFilters({
  batteryLevel: rangeFilter(),
  category: listFilter(),
  enrolledAt: dateFilter({presets}),
  name: textFilter(),
  status: listFilter(),
})

const columnHelper = createColumnHelper<Device>()

const columns: ColumnDef<Device, any>[] = [
  columnHelper.accessor("name", {header: "Name", size: 200}),
  columnHelper.accessor("status", {header: "Status"}),
  columnHelper.accessor("category", {header: "Category"}),
  columnHelper.accessor("batteryLevel", {header: "Battery %"}),
  columnHelper.accessor("enrolledAt", {
    filterFn: createDateFilterFn(presets),
    header: "Enrolled",
    size: 200,
  }),
]

@Component({
  imports: [
    FiltersModule,
    PaginationModule,
    PopoverModule,
    TableFiltersModule,
    TableModule,
  ],
  selector: "filters-column-header-demo",
  template: `
    <div class="flex w-full flex-col p-2">
      <ng-container q-filter-set-provider [value]="filterSet()">
        <div q-table-root>
          <div q-table-filter-bar></div>
          <div q-table-scroll-container>
            <table q-table-table>
              <thead q-table-header>
                @for (
                  headerGroup of table.getHeaderGroups();
                  track headerGroup.id
                ) {
                  <tr q-table-row>
                    @for (header of headerGroup.headers; track header.id) {
                      @let label = header.column.getFilterLabel();
                      <th
                        q-table-header-cell
                        [attr.colspan]="header.colSpan"
                        [style.width.px]="header.getSize()"
                      >
                        <div
                          class="inline-flex w-full items-center justify-between gap-2"
                        >
                          {{ label }}
                          <div q-popover [label]="label">
                            <div q-popover-anchor>
                              <button
                                q-popover-trigger
                                q-table-column-filter-action
                                [header]="header"
                                [isFiltered]="header.column.getIsFiltered()"
                              ></button>
                            </div>
                            <div
                              class="w-56"
                              q-filter-provider
                              [filter]="getFilter(header.column.id)"
                            >
                              @switch (header.column.id) {
                                @case ("name") {
                                  <q-text-input-filter
                                    placeholder="Search..."
                                  />
                                }
                                @case ("batteryLevel") {
                                  <q-slider-filter />
                                }
                                @case ("enrolledAt") {
                                  <q-date-filter />
                                }
                                @default {
                                  <q-checkbox-group-filter />
                                }
                              }
                            </div>
                          </div>
                        </div>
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
              {{ meta.pageStart }}-{{ meta.pageEnd }} of
              {{ meta.count }} results
            </div>
            <div q-pagination-page-buttons></div>
          </div>
        </div>
      </ng-container>
    </div>
  `,
})
export class FiltersColumnHeaderDemo {
  protected readonly query = createDeviceQuery("10k")

  protected readonly table = createAngularTable<Device>(() => ({
    columns,
    data: this.query.data() ?? [],
    getCoreRowModel: getCoreRowModel(),
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  }))

  // one filter set shared by every column header and the filter bar
  protected readonly filterSet = useFilterSet(
    computed(() => ({filters, ...getTableFilterSetProps(this.table())})),
  )

  protected readonly pagination = createTablePagination(this.table)

  /**
   * Each column id matches a filter id, so the header can look up its filter.
   */
  protected getFilter(columnId: string): IdentifiedFilterDefinition {
    return filters[columnId as keyof typeof filters]
  }
}
