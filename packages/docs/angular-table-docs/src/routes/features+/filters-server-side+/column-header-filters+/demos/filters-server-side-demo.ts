import {Component, computed, signal} from "@angular/core"
import {
  injectQuery,
  keepPreviousData,
} from "@tanstack/angular-query-experimental"

import {FiltersModule, useFilterSet} from "@qualcomm-ui/angular/filters"
import {PaginationModule} from "@qualcomm-ui/angular/pagination"
import {PopoverModule} from "@qualcomm-ui/angular/popover"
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
  type IdentifiedFilterDefinition,
  listFilter,
  rangeFilter,
  textFilter,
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
  name: textFilter(),
  status: listFilter(),
})

const columnHelper = createColumnHelper<Device>()

const columns: ColumnDef<Device, any>[] = [
  columnHelper.accessor("name", {header: "Name", size: 200}),
  columnHelper.accessor("status", {header: "Status"}),
  columnHelper.accessor("category", {header: "Category"}),
  columnHelper.accessor("batteryLevel", {header: "Battery %"}),
  columnHelper.accessor("enrolledAt", {header: "Enrolled", size: 200}),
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
    FiltersModule,
    PaginationModule,
    PopoverModule,
    ProgressRingModule,
    TableFiltersModule,
    TableModule,
  ],
  selector: "filters-server-side-demo",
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
      </ng-container>
    </div>
  `,
})
export class FiltersServerSideDemo {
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

  // one filter set shared by every column header and the filter bar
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

  /**
   * Each column id matches a filter id, so the header can look up its filter.
   */
  protected getFilter(columnId: string): IdentifiedFilterDefinition {
    return filters[columnId as keyof typeof filters]
  }
}
