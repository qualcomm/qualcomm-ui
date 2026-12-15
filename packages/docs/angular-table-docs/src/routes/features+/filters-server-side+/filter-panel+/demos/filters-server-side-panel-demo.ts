import {Component, computed, signal} from "@angular/core"
import {
  injectQuery,
  keepPreviousData,
} from "@tanstack/angular-query-experimental"

import {FilterPanelModule} from "@qualcomm-ui/angular/filter-panel"
import {FiltersModule, useFilterSet} from "@qualcomm-ui/angular/filters"
import {PaginationModule} from "@qualcomm-ui/angular/pagination"
import {ProgressRingModule} from "@qualcomm-ui/angular/progress-ring"
import {
  createAngularTable,
  createTablePagination,
  TableModule,
} from "@qualcomm-ui/angular/table"
import {TableFiltersModule} from "@qualcomm-ui/angular/table-filters"
import {
  dateFilter,
  defineFilters,
  listFilter,
  rangeFilter,
} from "@qualcomm-ui/core/filters"
import {
  type ColumnDef,
  type ColumnFiltersState,
  createColumnHelper,
  getCoreRowModel,
  getTableFilterSetProps,
  type PaginationState,
} from "@qualcomm-ui/core/table"
import {ListCollection} from "@qualcomm-ui/utils/collection"

import {
  type Device,
  enrolledAtPresets,
  fetchDevices,
  fetchFilterOptions,
  type FilterOptionsResult,
} from "./data"

// filter ids match the column ids
const filters = defineFilters({
  batteryLevel: rangeFilter(),
  category: listFilter(),
  enrolledAt: dateFilter({presets: enrolledAtPresets}),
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
  columnHelper.accessor("enrolledAt", {header: "Enrolled"}),
]

/**
 * Runs once per response, so the collections keep their identity until the
 * data changes.
 */
function selectFilterOptions({options, ranges}: FilterOptionsResult) {
  return {
    collections: Object.fromEntries(
      Object.entries(options).map(([field, items]) => [
        field,
        new ListCollection({items}),
      ]),
    ),
    ranges,
  }
}

@Component({
  imports: [
    FilterPanelModule,
    FiltersModule,
    PaginationModule,
    ProgressRingModule,
    TableFiltersModule,
    TableModule,
  ],
  selector: "filters-server-side-panel-demo",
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
              @if (query.isFetching()) {
                <div
                  aria-label="Loading devices"
                  q-progress-ring
                  size="xs"
                ></div>
              } @else {
                @let meta = context.pageMetadata;
                {{ meta.pageStart }}-{{ meta.pageEnd }} of
                {{ meta.count }} results
              }
            </div>
            <div q-pagination-page-buttons></div>
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class FiltersServerSidePanelDemo {
  readonly filters = filters

  protected readonly columnFilters = signal<ColumnFiltersState>([])
  protected readonly paginationState = signal<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  })

  // the options and bounds cover every device, so they load once
  protected readonly filterOptions = injectQuery(() => ({
    queryFn: fetchFilterOptions,
    queryKey: ["device-filter-options"],
    refetchOnWindowFocus: false,
    select: selectFilterOptions,
    staleTime: Infinity,
  }))

  protected readonly query = injectQuery(() => {
    const columnFilters = this.columnFilters()
    const pagination = this.paginationState()
    return {
      placeholderData: keepPreviousData,
      queryFn: () => fetchDevices({filters: columnFilters, ...pagination}),
      queryKey: ["device-search", columnFilters, pagination],
      refetchOnWindowFocus: false,
    }
  })

  protected readonly table = createAngularTable<Device>(() => ({
    columns,
    data: this.query.data()?.devices ?? [],
    getCoreRowModel: getCoreRowModel(),
    // the server filters and paginates the rows
    manualFiltering: true,
    manualPagination: true,
    onColumnFiltersChange: (updater) => {
      this.columnFilters.update((prev) =>
        typeof updater === "function" ? updater(prev) : updater,
      )
      // manualPagination turns off the table's page reset on filter changes
      this.paginationState.update((prev) => ({...prev, pageIndex: 0}))
    },
    onPaginationChange: (updater) => {
      this.paginationState.update((prev) =>
        typeof updater === "function" ? updater(prev) : updater,
      )
    },
    pageCount: this.query.data()?.pageCount,
    state: {
      columnFilters: this.columnFilters(),
      pagination: this.paginationState(),
    },
  }))

  // one filter set shared by the panel and the filter bar
  protected readonly filterSet = useFilterSet(
    computed(() => ({
      filters,
      ...getTableFilterSetProps(this.table()),
      getFilterCollection: (id: string) =>
        this.filterOptions.data()?.collections[id],
      // the counts are for the filters of the latest response
      getFilterOptionCounts: (id: string) => this.query.data()?.counts[id],
      getFilterRange: (id: string) => this.filterOptions.data()?.ranges[id],
    })),
  )

  protected readonly pagination = createTablePagination(this.table, {
    totalCount: computed(() => this.query.data()?.totalDevices),
  })
}
