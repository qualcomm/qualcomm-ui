import {Component, computed} from "@angular/core"

import {FilterPanelModule} from "@qualcomm-ui/angular/filter-panel"
import {FiltersModule, useFilterSet} from "@qualcomm-ui/angular/filters"
import {PaginationModule} from "@qualcomm-ui/angular/pagination"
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
  listFilter,
  rangeFilter,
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
  model: listFilter(),
  status: listFilter(),
})

const columnHelper = createColumnHelper<Device>()

const columns: ColumnDef<Device, any>[] = [
  columnHelper.accessor("name", {header: "Name"}),
  columnHelper.accessor("status", {header: "Status"}),
  columnHelper.accessor("category", {header: "Category"}),
  columnHelper.accessor("model", {header: "Model"}),
  columnHelper.accessor("batteryLevel", {header: "Battery %"}),
  columnHelper.accessor("enrolledAt", {
    // custom date presets need a filter function that knows them
    filterFn: createDateFilterFn(presets),
    header: "Enrolled",
  }),
]

@Component({
  imports: [
    FilterPanelModule,
    FiltersModule,
    PaginationModule,
    TableFiltersModule,
    TableModule,
  ],
  selector: "filters-panel-demo",
  template: `
    <ng-container q-filter-set-provider [value]="filterSet()">
      <div class="flex w-full items-start gap-4 p-2">
        <!-- preview -->
        <div
          class="w-64 shrink-0"
          q-filter-panel-root-provider
          [value]="filterSet()"
        >
          <div q-filter-panel-header>
            <div q-filter-panel-heading>
              Filters
              <span q-filter-panel-count></span>
            </div>
            <button q-filter-panel-clear-button></button>
          </div>
          <div q-filter-panel-filter [filter]="filters.status">
            <q-checkbox-group-filter />
          </div>
          <div q-filter-panel-filter [filter]="filters.category">
            <q-checkbox-group-filter />
          </div>
          <div q-filter-panel-filter [filter]="filters.model">
            <q-combobox-filter placeholder="Search models" />
          </div>
          <div q-filter-panel-filter [filter]="filters.batteryLevel">
            <q-slider-filter />
          </div>
          <div q-filter-panel-filter [filter]="filters.enrolledAt">
            <q-date-filter />
          </div>
        </div>
        <!-- preview -->
        <div class="min-w-0 flex-1" q-table-root>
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
                      <th q-table-header-cell [attr.colspan]="header.colSpan">
                        @if (!header.isPlaceholder) {
                          <ng-container *renderHeader="header; let value">
                            {{ value }}
                          </ng-container>
                        }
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
      </div>
    </ng-container>
  `,
})
export class FiltersPanelDemo {
  readonly filters = filters

  protected readonly query = createDeviceQuery("10k")

  protected readonly table = createAngularTable<Device>(() => ({
    columns,
    data: this.query.data() ?? [],
    getCoreRowModel: getCoreRowModel(),
    // faceting supplies the option counts and the slider bounds
    getFacetedMinMaxValues: getFacetedMinMaxValues(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  }))

  // one filter set shared by the panel and the filter bar
  protected readonly filterSet = useFilterSet(
    computed(() => ({filters, ...getTableFilterSetProps(this.table())})),
  )

  protected readonly pagination = createTablePagination(this.table)
}
