import {Component, Directive, input, type Signal, signal} from "@angular/core"
import {render} from "@testing-library/angular"
import {describe, expect, test, vi} from "vitest"
import {page} from "vitest/browser"

import {PaginationModule} from "@qualcomm-ui/angular/pagination"
import {
  type AngularTable,
  createAngularTable,
  createTablePagination,
  TableModule,
  type TablePagination,
} from "@qualcomm-ui/angular/table"
import {
  createColumnHelper,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
} from "@qualcomm-ui/core/table"
import type {QdsPaginationSize} from "@qualcomm-ui/qds-core/pagination"
import type {QdsTableSize} from "@qualcomm-ui/qds-core/table"

interface Device {
  id: number
  status: string
}

/**
 * 23 devices: 13 online and 10 offline. Neither total is a multiple of the
 * page size.
 */
const devices: Device[] = Array.from({length: 23}, (_, index) => ({
  id: index + 1,
  status: index < 13 ? "Online" : "Offline",
}))

const columnHelper = createColumnHelper<Device>()

const columns = [
  columnHelper.accessor("id", {header: "Id"}),
  columnHelper.accessor("status", {header: "Status"}),
]

const paginationTemplate = `
  <div q-table-root [size]="tableSize()">
    <div
      q-table-pagination
      [count]="pagination.count()"
      [page]="pagination.page()"
      [pageSize]="pagination.pageSize()"
      [size]="paginationSize()"
      (pageChanged)="pagination.onPageChange($event)"
      (pageSizeChanged)="pagination.onPageSizeChange($event)"
    >
      <span *paginationContext="let context" q-pagination-page-metadata>
        @let metadata = context.pageMetadata;
        {{ metadata.pageStart }}-{{ metadata.pageEnd }} of
        {{ metadata.count }} results
      </span>
      <button q-pagination-next-trigger></button>
    </div>
  </div>
`

function withShowOnlineButton(content: string): string {
  return `
    <button type="button" (click)="showOnline()">Show online devices</button>
    ${content}
  `
}

@Directive()
abstract class PaginationHost {
  readonly paginationSize = input<QdsPaginationSize>()
  readonly tableSize = input<QdsTableSize>()

  protected abstract readonly table: AngularTable<Device>

  protected abstract readonly pagination: TablePagination
}

/**
 * The "Show online devices" button filters the table from outside the
 * pagination.
 */
@Component({
  imports: [PaginationModule, TableModule],
  template: withShowOnlineButton(paginationTemplate),
})
class ClientSideTable extends PaginationHost {
  protected readonly table = createAngularTable<Device>(() => ({
    columns,
    data: devices,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {pagination: {pageIndex: 0, pageSize: 10}},
  }))

  protected showOnline() {
    this.table.getColumn("status")?.setFilterValue("Online")
  }

  protected readonly pagination = createTablePagination(this.table)
}

/**
 * The server returns one page of rows and reports four pages in total.
 */
function createManualTable(options?: {
  totalCount?: Signal<number | undefined>
}) {
  @Component({
    imports: [PaginationModule, TableModule],
    template: paginationTemplate,
  })
  class ManualTable extends PaginationHost {
    protected readonly table = createAngularTable<Device>(() => ({
      columns,
      data: devices.slice(0, 10),
      getCoreRowModel: getCoreRowModel(),
      manualPagination: true,
      pageCount: 4,
    }))

    protected readonly pagination = createTablePagination(this.table, options)
  }
  return ManualTable
}

function getNextButton() {
  return page.getByRole("button", {name: "Go to next page"})
}

function getMetadata() {
  return page.getByText(/ results/)
}

describe("createTablePagination", () => {
  describe("client-side pagination", () => {
    test("counts every row when the total isn't a multiple of the page size", async () => {
      await render(ClientSideTable)

      await expect.element(page.getByText("1-10 of 23 results")).toBeVisible()
    })

    test("ends the last page at the final row", async () => {
      await render(ClientSideTable)

      await getNextButton().click()
      await expect.element(page.getByText("11-20 of 23 results")).toBeVisible()
      await getNextButton().click()

      await expect.element(page.getByText("21-23 of 23 results")).toBeVisible()
      await expect.element(getNextButton()).toBeDisabled()
    })

    test("counts the rows that match the column filters", async () => {
      await render(ClientSideTable)

      await expect.element(page.getByText("1-10 of 23 results")).toBeVisible()

      await page.getByRole("button", {name: "Show online devices"}).click()

      await expect.element(page.getByText("1-10 of 13 results")).toBeVisible()
    })
  })

  /**
   * The totalCount warning is logged once per page load, so the tests that
   * expect no warning run first.
   */
  describe("manual pagination", () => {
    test("uses totalCount when it's provided", async () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
      await render(createManualTable({totalCount: signal(37)}))

      await expect.element(page.getByText("1-10 of 37 results")).toBeVisible()
      expect(warn).not.toHaveBeenCalledWith(
        expect.stringContaining("totalCount"),
      )
      warn.mockRestore()
    })

    test("follows totalCount as it changes", async () => {
      const totalCount = signal<number | undefined>(undefined)
      await render(createManualTable({totalCount}))

      await expect.element(page.getByText("1-10 of 40 results")).toBeVisible()

      totalCount.set(37)

      await expect.element(page.getByText("1-10 of 37 results")).toBeVisible()
    })

    test("doesn't warn while totalCount is still loading", async () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
      await render(createManualTable({totalCount: signal(undefined)}))

      await expect.element(page.getByText("1-10 of 40 results")).toBeVisible()
      expect(warn).not.toHaveBeenCalledWith(
        expect.stringContaining("totalCount"),
      )
      warn.mockRestore()
    })

    test("estimates the count from pageCount without a totalCount", async () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {})
      await render(createManualTable())

      await expect.element(page.getByText("1-10 of 40 results")).toBeVisible()
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("totalCount"))
      warn.mockRestore()
    })
  })
})

describe("TablePagination", () => {
  test.each([
    {expected: "sm", name: "default (md)", size: undefined},
    {expected: "sm", name: "small (sm)", size: "sm"},
    {expected: "md", name: "large (lg)", size: "lg"},
  ] as const)(
    "sizes to $expected in a $name table",
    async ({expected, size}) => {
      await render(ClientSideTable, {inputs: {tableSize: size}})

      await expect.element(getMetadata()).toHaveAttribute("data-size", expected)
    },
  )

  test("an explicit size overrides the table's size", async () => {
    await render(ClientSideTable, {
      inputs: {paginationSize: "sm", tableSize: "lg"},
    })

    await expect.element(getMetadata()).toHaveAttribute("data-size", "sm")
  })

  test("follows the table size as it changes", async () => {
    const {rerender} = await render(ClientSideTable, {
      inputs: {tableSize: "sm"},
    })

    await expect.element(getMetadata()).toHaveAttribute("data-size", "sm")

    await rerender({inputs: {tableSize: "lg"}, partialUpdate: true})

    await expect.element(getMetadata()).toHaveAttribute("data-size", "md")
  })

  test("defaults to the pagination's own size outside a table", async () => {
    @Component({
      imports: [PaginationModule, TableModule],
      template: `
        <div count="23" q-table-pagination [pageSize]="10">
          <span *paginationContext="let context" q-pagination-page-metadata>
            @let metadata = context.pageMetadata;
            {{ metadata.pageStart }}-{{ metadata.pageEnd }} of
            {{ metadata.count }} results
          </span>
        </div>
      `,
    })
    class StandalonePagination {}
    await render(StandalonePagination)

    await expect.element(page.getByText("1-10 of 23 results")).toBeVisible()
    await expect.element(getMetadata()).toHaveAttribute("data-size", "sm")
  })
})
