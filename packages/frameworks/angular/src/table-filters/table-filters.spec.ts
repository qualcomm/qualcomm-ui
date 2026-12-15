import {
  Component,
  computed,
  Directive,
  input,
  linkedSignal,
  output,
  signal,
} from "@angular/core"
import {LucideChevronDown, LucideListFilter} from "@lucide/angular"
import {render} from "@testing-library/angular"
import {describe, expect, test, vi} from "vitest"
import {page, userEvent} from "vitest/browser"

import {provideIcons} from "@qualcomm-ui/angular-core/lucide"
import {ButtonModule} from "@qualcomm-ui/angular/button"
import {FiltersModule, useFilterSet} from "@qualcomm-ui/angular/filters"
import {EndIconDirective, StartIconDirective} from "@qualcomm-ui/angular/icon"
import {createAngularTable, TableModule} from "@qualcomm-ui/angular/table"
import {TableFiltersModule} from "@qualcomm-ui/angular/table-filters"
import {
  defineFilters,
  type FilterOptionObject,
  type FilterValues,
  listFilter,
  rangeFilter,
} from "@qualcomm-ui/core/filters"
import {
  createColumnHelper,
  getCoreRowModel,
  getFilteredRowModel,
} from "@qualcomm-ui/core/table"
import type {QdsTableSize} from "@qualcomm-ui/qds-core/table"
import {ListCollection} from "@qualcomm-ui/utils/collection"

import {type MultiComponentTest, runTests} from "~test-utils"

function list<T extends FilterOptionObject | string>(items: T[]) {
  return new ListCollection<T>({items})
}

const filters = defineFilters({
  duration: rangeFilter({label: "Duration", max: 10, min: 0}),
  owner: listFilter({
    collection: list([
      {label: "Anna Robinson", value: "u1"},
      {label: "Ben Ortiz", value: "u2"},
    ]),
    label: "Owner",
  }),
  region: listFilter({
    collection: list([
      "APAC",
      "EMEA",
      "LATAM",
      "North America",
      "Oceania",
      "South Asia",
    ]),
    label: "Region",
  }),
  status: listFilter({
    collection: list(["Failed", "Passed", "Queued"]),
    label: "Status",
  }),
})

type Values = FilterValues<typeof filters>

const regions = [
  "APAC",
  "EMEA",
  "LATAM",
  "North America",
  "Oceania",
  "South Asia",
]

const manyRegions: Values = {region: regions}

/**
 * Narrow enough that the tags for `manyRegions` overflow one row, wide enough
 * that a single tag fits beside the triggers.
 */
const narrow = 400

/**
 * Hosts the filter bar in a table and a filter set. The "Filter failed runs"
 * button applies a filter from outside the bar. The filter set is controlled
 * so that it picks up the `defaultValue` render input, which is set after the
 * host is created.
 */
@Directive()
abstract class FilterBarHost {
  readonly defaultExpanded = input<boolean>(false)
  readonly defaultValue = input<Values>()
  readonly width = input<number>()

  readonly expandedChanged = output<boolean>()
  readonly valueChanged = output<Values>()

  private readonly value = linkedSignal<Values>(() => this.defaultValue() ?? {})

  protected readonly filterSet = useFilterSet(
    computed(() => ({
      filters,
      onValueChange: (value: Values) => {
        this.value.set(value)
        this.valueChanged.emit(value)
      },
      value: this.value(),
    })),
  )
}

function harnessTemplate(filterBar: string, tableAttrs = ""): string {
  return `
    <ng-container q-filter-set-provider [value]="filterSet()">
      <button
        type="button"
        (click)="filterSet().setFilterValue('status', ['Failed'])"
      >
        Filter failed runs
      </button>
      <div q-table-root ${tableAttrs}>
        ${filterBar}
      </div>
    </ng-container>
  `
}

/**
 * The filter bar has no accessible role of its own, so tests find it by a
 * test-owned id to check whether it's shown.
 */
const rootBindings = `
  data-test-id="filter-bar"
  [defaultExpanded]="defaultExpanded()"
  [style.width.px]="width()"
  (expandedChanged)="expandedChanged.emit($event)"
`

const compositeFilterBar = (attrs: string) => `
  <div q-table-filter-bar-root ${attrs}>
    <div q-table-filter-bar-filter-list>
      <button q-table-filter-bar-expand-trigger></button>
    </div>
    <button q-table-filter-bar-clear-trigger></button>
  </div>
`

const simpleFilterBar = (attrs: string) => `
  <div q-table-filter-bar ${attrs}></div>
`

function withExpandButton(content: string): string {
  return `
    <button type="button" (click)="expanded.set(true)">Expand filters</button>
    ${content}
  `
}

const harnessImports = [FiltersModule, TableFiltersModule, TableModule]

function tag(text: string) {
  return page.getByText(text, {exact: true})
}

function dismissButton(text: string) {
  return page.getByRole("button", {exact: true, name: `Remove ${text}`})
}

const filterBar = () => page.getByTestId("filter-bar")
const clearAll = () => page.getByRole("button", {name: "Clear all"})
const showMore = () => page.getByRole("button", {name: /^\+\d+ more$/})
const showLess = () => page.getByRole("button", {name: "Show less"})

/**
 * Reads the number of hidden tags from the collapsed expand trigger's label.
 */
async function getHiddenCount(): Promise<number> {
  await expect.element(showMore()).toBeVisible()
  const label = showMore().element().textContent?.trim() ?? ""
  return Number(/^\+(\d+) more$/.exec(label)?.[1])
}

const filterBarTests: MultiComponentTest[] = [
  {
    composite() {
      @Component({
        imports: harnessImports,
        template: harnessTemplate(compositeFilterBar(rootBindings)),
      })
      class CompositeFilterBar extends FilterBarHost {}
      return CompositeFilterBar
    },
    simple() {
      @Component({
        imports: harnessImports,
        template: harnessTemplate(simpleFilterBar(rootBindings)),
      })
      class SimpleFilterBar extends FilterBarHost {}
      return SimpleFilterBar
    },
    testCase(component) {
      test(`renders nothing until a filter is applied — ${component.name}`, async () => {
        await render(component)

        await expect.element(filterBar()).not.toBeVisible()
        await expect.element(clearAll()).not.toBeInTheDocument()

        await page.getByRole("button", {name: "Filter failed runs"}).click()

        await expect.element(filterBar()).toBeVisible()
        await expect.element(tag("Status: Failed")).toBeVisible()
        await expect.element(clearAll()).toBeVisible()
      })

      test(`renders a tag per applied value, labeled with the filter and value labels — ${component.name}`, async () => {
        await render(component, {
          inputs: {
            defaultExpanded: true,
            defaultValue: {
              duration: [2, 5],
              owner: ["u1"],
              status: ["Failed", "Queued"],
            },
          },
        })

        await expect.element(tag("Duration: 2 – 5")).toBeVisible()
        await expect.element(tag("Owner: Anna Robinson")).toBeVisible()
        await expect.element(tag("Status: Failed")).toBeVisible()
        await expect.element(tag("Status: Queued")).toBeVisible()
        await expect.element(tag("Owner: u1")).not.toBeInTheDocument()
      })

      test(`dismissing a tag removes only that value — ${component.name}`, async () => {
        const valueChanged = vi.fn()
        await render(component, {
          inputs: {
            defaultExpanded: true,
            defaultValue: {owner: ["u1"], status: ["Failed", "Queued"]},
          },
          on: {valueChanged},
        })

        await dismissButton("Status: Queued").click()

        await expect.element(tag("Status: Queued")).not.toBeInTheDocument()
        await expect.element(tag("Status: Failed")).toBeVisible()
        await expect.element(tag("Owner: Anna Robinson")).toBeVisible()
        await expect
          .poll(() => valueChanged.mock.lastCall?.[0])
          .toEqual({owner: ["u1"], status: ["Failed"]})
      })

      test(`dismissing a range filter's tag clears that filter — ${component.name}`, async () => {
        const valueChanged = vi.fn()
        await render(component, {
          inputs: {defaultValue: {duration: [2, 5], status: ["Failed"]}},
          on: {valueChanged},
        })

        await dismissButton("Duration: 2 – 5").click()

        await expect.element(tag("Duration: 2 – 5")).not.toBeInTheDocument()
        await expect.element(tag("Status: Failed")).toBeVisible()
        await expect
          .poll(() => valueChanged.mock.lastCall?.[0])
          .toEqual({status: ["Failed"]})
      })

      test(`Clear all removes every filter and hides the bar — ${component.name}`, async () => {
        const valueChanged = vi.fn()
        await render(component, {
          inputs: {
            defaultValue: {
              duration: [2, 5],
              owner: ["u1"],
              status: ["Failed"],
            },
          },
          on: {valueChanged},
        })

        await clearAll().click()

        await expect.poll(() => valueChanged.mock.lastCall?.[0]).toEqual({})
        await expect.element(tag("Status: Failed")).not.toBeInTheDocument()
        await expect.element(clearAll()).not.toBeInTheDocument()
        await expect.element(filterBar()).not.toBeVisible()
      })

      test(`hides the expand trigger while every tag fits on one row — ${component.name}`, async () => {
        await render(component, {
          inputs: {defaultValue: {status: ["Failed"]}},
        })

        await expect.element(tag("Status: Failed")).toBeVisible()
        await expect.element(clearAll()).toBeVisible()
        await expect.element(showMore()).not.toBeInTheDocument()
        await expect.element(showLess()).not.toBeInTheDocument()
      })

      test(`the expand trigger toggles between showing more and fewer tags when they overflow — ${component.name}`, async () => {
        await render(component, {
          inputs: {defaultValue: manyRegions, width: narrow},
        })

        const lastTag = tag("Region: South Asia")
        await expect
          .element(showMore())
          .toHaveAttribute("aria-expanded", "false")
        await expect.element(lastTag).not.toBeVisible()

        await showMore().click()

        await expect
          .element(showLess())
          .toHaveAttribute("aria-expanded", "true")
        await expect.element(lastTag).toBeVisible()

        await showLess().click()

        await expect
          .element(showMore())
          .toHaveAttribute("aria-expanded", "false")
        await expect.element(lastTag).not.toBeVisible()
      })

      test(`the collapsed expand trigger counts the hidden tags, and every other tag is fully visible — ${component.name}`, async () => {
        await render(component, {
          inputs: {defaultValue: manyRegions, width: narrow},
        })

        const hiddenCount = await getHiddenCount()
        const visibleCount = regions.length - hiddenCount
        expect(hiddenCount).toBeGreaterThan(0)
        expect(visibleCount).toBeGreaterThan(0)

        for (const [index, region] of regions.entries()) {
          const regionTag = tag(`Region: ${region}`)
          if (index < visibleCount) {
            await expect.element(regionTag).toBeInViewport({ratio: 1})
          } else {
            await expect.element(regionTag).not.toBeVisible()
          }
        }
      })

      test(`hidden tags can't be focused until the filter bar is expanded — ${component.name}`, async () => {
        await render(component, {
          inputs: {defaultValue: manyRegions, width: narrow},
        })

        const lastVisibleRegion =
          regions[regions.length - (await getHiddenCount()) - 1]

        await showMore().click()
        await userEvent.tab({shift: true})
        await expect.element(dismissButton("Region: South Asia")).toHaveFocus()

        await userEvent.tab()
        await showLess().click()
        await userEvent.tab({shift: true})
        await expect
          .element(dismissButton(`Region: ${lastVisibleRegion}`))
          .toHaveFocus()
      })

      test(`the expand trigger disappears once the remaining tags fit — ${component.name}`, async () => {
        await render(component, {
          inputs: {defaultValue: manyRegions, width: narrow},
        })

        await expect.element(showMore()).toBeVisible()

        for (const region of regions.slice(0, -1)) {
          await dismissButton(`Region: ${region}`).click()
        }

        await expect.element(tag("Region: South Asia")).toBeInViewport()
        await expect.element(showMore()).not.toBeInTheDocument()
      })

      test(`defaultExpanded starts with every tag visible — ${component.name}`, async () => {
        await render(component, {
          inputs: {
            defaultExpanded: true,
            defaultValue: manyRegions,
            width: narrow,
          },
        })

        await expect
          .element(showLess())
          .toHaveAttribute("aria-expanded", "true")
        await expect.element(tag("Region: South Asia")).toBeInViewport()
      })

      test(`expandedChanged emits the next expanded state — ${component.name}`, async () => {
        const expandedChanged = vi.fn()
        await render(component, {
          inputs: {defaultValue: manyRegions, width: narrow},
          on: {expandedChanged},
        })

        await showMore().click()
        await expect.poll(() => expandedChanged.mock.lastCall).toEqual([true])

        await showLess().click()
        await expect.poll(() => expandedChanged.mock.lastCall).toEqual([false])
      })
    },
  },
  {
    composite() {
      @Component({
        imports: harnessImports,
        template: harnessTemplate(
          compositeFilterBar(`[expanded]="true" ${rootBindings}`),
        ),
      })
      class CompositeExpandedFilterBar extends FilterBarHost {}
      return CompositeExpandedFilterBar
    },
    simple() {
      @Component({
        imports: harnessImports,
        template: harnessTemplate(
          simpleFilterBar(`[expanded]="true" ${rootBindings}`),
        ),
      })
      class SimpleExpandedFilterBar extends FilterBarHost {}
      return SimpleExpandedFilterBar
    },
    testCase(component) {
      test(`controlled expanded state only changes when the input changes — ${component.name}`, async () => {
        const expandedChanged = vi.fn()
        await render(component, {
          inputs: {defaultValue: manyRegions, width: narrow},
          on: {expandedChanged},
        })

        await expect
          .element(showLess())
          .toHaveAttribute("aria-expanded", "true")

        await showLess().click()

        await expect.poll(() => expandedChanged.mock.lastCall).toEqual([false])
        await expect
          .element(showLess())
          .toHaveAttribute("aria-expanded", "true")
        await expect.element(tag("Region: South Asia")).toBeInViewport()
      })
    },
  },
]

describe("TableFilterBar", () => {
  runTests(filterBarTests)

  test("expanded follows external state when controlled", async () => {
    @Component({
      imports: harnessImports,
      template: withExpandButton(
        harnessTemplate(`
          <div
            q-table-filter-bar
            [expanded]="expanded()"
            [style.width.px]="width()"
            (expandedChanged)="expanded.set($event)"
          ></div>
        `),
      ),
    })
    class ControlledFilterBar extends FilterBarHost {
      readonly expanded = signal(false)
    }
    await render(ControlledFilterBar, {
      inputs: {defaultValue: manyRegions, width: narrow},
    })

    await expect.element(showMore()).toHaveAttribute("aria-expanded", "false")

    await page.getByRole("button", {name: "Expand filters"}).click()

    await expect.element(showLess()).toHaveAttribute("aria-expanded", "true")
    await expect.element(tag("Region: South Asia")).toBeInViewport()

    await showLess().click()

    await expect.element(showMore()).toHaveAttribute("aria-expanded", "false")
  })

  test("the expand trigger exposes its state for custom content", async () => {
    @Component({
      imports: harnessImports,
      template: harnessTemplate(`
        <div q-table-filter-bar-root [style.width.px]="width()">
          <div q-table-filter-bar-filter-list>
            <button
              #trigger="tableFilterBarExpandTrigger"
              q-table-filter-bar-expand-trigger
            >
              {{ trigger.expanded() ? "Fewer" : trigger.hiddenCount() + " hidden" }}
            </button>
          </div>
          <button q-table-filter-bar-clear-trigger>Reset filters</button>
        </div>
      `),
    })
    class CustomContentFilterBar extends FilterBarHost {}
    await render(CustomContentFilterBar, {
      inputs: {defaultValue: manyRegions, width: narrow},
    })

    const collapsed = page.getByRole("button", {name: /^\d+ hidden$/})
    await expect.element(collapsed).toHaveAttribute("aria-expanded", "false")
    const hiddenCount = Number(
      /^(\d+) hidden$/.exec(collapsed.element().textContent?.trim() ?? "")?.[1],
    )
    expect(hiddenCount).toBeGreaterThan(0)
    await expect
      .element(tag(`Region: ${regions[regions.length - hiddenCount]}`))
      .not.toBeVisible()

    await collapsed.click()

    await expect
      .element(page.getByRole("button", {name: "Fewer"}))
      .toHaveAttribute("aria-expanded", "true")
    await expect.element(clearAll()).not.toBeInTheDocument()
    await expect
      .element(page.getByRole("button", {name: "Reset filters"}))
      .toBeVisible()
  })

  test("the expand trigger controls the filter list", async () => {
    @Component({
      imports: harnessImports,
      template: harnessTemplate(
        compositeFilterBar(`[style.width.px]="width()"`),
      ),
    })
    class ControlsFilterBar extends FilterBarHost {}
    await render(ControlsFilterBar, {
      inputs: {defaultValue: manyRegions, width: narrow},
    })

    await expect.element(showMore()).toHaveAttribute("aria-controls")
    const controls = showMore().element().getAttribute("aria-controls")
    expect(
      tag("Region: South Asia").element().closest(`[id="${controls}"]`),
    ).not.toBeNull()
  })

  test("the expand trigger renders start and end icons alongside its label", async () => {
    @Component({
      imports: harnessImports,
      providers: [provideIcons({LucideChevronDown, LucideListFilter})],
      template: harnessTemplate(`
        <div q-table-filter-bar-root [style.width.px]="width()">
          <div q-table-filter-bar-filter-list>
            <button
              endIcon="ChevronDown"
              q-table-filter-bar-expand-trigger
              startIcon="ListFilter"
            ></button>
          </div>
          <button q-table-filter-bar-clear-trigger></button>
        </div>
      `),
    })
    class IconExpandTriggerFilterBar extends FilterBarHost {}
    await render(IconExpandTriggerFilterBar, {
      inputs: {defaultValue: manyRegions, width: narrow},
    })

    await expect.element(showMore()).toBeVisible()
    expect(showMore().element().querySelectorAll("svg")).toHaveLength(2)
  })

  test("the expand trigger renders projected start and end icons alongside its label", async () => {
    @Component({
      imports: [EndIconDirective, StartIconDirective, ...harnessImports],
      providers: [provideIcons({LucideChevronDown, LucideListFilter})],
      template: harnessTemplate(`
        <div q-table-filter-bar-root [style.width.px]="width()">
          <div q-table-filter-bar-filter-list>
            <button q-table-filter-bar-expand-trigger>
              <svg icon="ListFilter" q-start-icon></svg>
              <svg icon="ChevronDown" q-end-icon></svg>
            </button>
          </div>
          <button q-table-filter-bar-clear-trigger></button>
        </div>
      `),
    })
    class ProjectedIconExpandTriggerFilterBar extends FilterBarHost {}
    await render(ProjectedIconExpandTriggerFilterBar, {
      inputs: {defaultValue: manyRegions, width: narrow},
    })

    await expect.element(showMore()).toBeVisible()
    expect(showMore().element().querySelectorAll("svg")).toHaveLength(2)
  })
})

describe("TableFilterBar sizing", () => {
  @Component({
    imports: [ButtonModule, ...harnessImports],
    template: harnessTemplate(
      `
        <div
          data-test-id="filter-bar"
          q-table-filter-bar-root
          [style.width.px]="width()"
        >
          <div q-table-filter-bar-filter-list>
            <button q-table-filter-bar-expand-trigger></button>
          </div>
          <button q-button>Save view</button>
          <button q-button size="sm">Share</button>
          <button q-table-filter-bar-clear-trigger></button>
        </div>
      `,
      `[size]="tableSize()"`,
    ),
  })
  class SizedFilterBar extends FilterBarHost {
    readonly tableSize = input<QdsTableSize>()
  }

  test.each([
    {expected: "md", name: "default", size: undefined},
    {expected: "sm", name: "small", size: "sm"},
    {expected: "lg", name: "large", size: "lg"},
  ] as const)(
    "the filter bar takes its size from a $name table",
    async ({expected, size}) => {
      await render(SizedFilterBar, {
        inputs: {defaultValue: {status: ["Failed"]}, tableSize: size},
      })

      await expect.element(filterBar()).toHaveAttribute("data-size", expected)
    },
  )

  /**
   * A tag's text sits in an inner element, so its size is read from its
   * dismiss button.
   */
  test.each(["sm", "lg"] as const)(
    "tags and buttons keep a fixed size in a %s table",
    async (size) => {
      await render(SizedFilterBar, {
        inputs: {defaultValue: manyRegions, tableSize: size, width: narrow},
      })

      await expect
        .element(dismissButton("Region: APAC"))
        .toHaveAttribute("data-size", "md")
      await expect.element(clearAll()).toHaveAttribute("data-size", "md")
      await expect.element(showMore()).toHaveAttribute("data-size", "md")
      await expect
        .element(page.getByRole("button", {name: "Save view"}))
        .toHaveAttribute("data-size", "md")
    },
  )

  test("buttons in the filter bar default to compact ghost buttons unless they set their own size", async () => {
    await render(SizedFilterBar, {
      inputs: {defaultValue: {status: ["Failed"]}, tableSize: "lg"},
    })

    const saveView = page.getByRole("button", {name: "Save view"})
    await expect.element(saveView).toHaveAttribute("data-variant", "ghost")
    await expect.element(saveView).toHaveAttribute("data-density", "compact")
    await expect
      .element(page.getByRole("button", {name: "Share"}))
      .toHaveAttribute("data-size", "sm")
  })
})

interface Run {
  build: string
  owner: string
  status: string
}

const runs: Run[] = [
  {build: "1001", owner: "Anna Robinson", status: "Failed"},
  {build: "1002", owner: "Ben Ortiz", status: "Passed"},
]

const columnHelper = createColumnHelper<Run>()

const columns = [
  columnHelper.accessor("status", {
    filterLabel: "Run status",
    header: "Status",
  }),
  columnHelper.accessor("owner", {header: "Owner"}),
  columnHelper.accessor("build", {enableColumnFilter: false, header: "Build"}),
  columnHelper.display({header: "Actions", id: "actions"}),
]

/**
 * Renders a filter action in every header cell. The "Filter failed runs" and
 * "Clear status filter" buttons change the status column's filter from
 * outside the action. Column state isn't tracked by signals, so the template
 * passes `isFiltered` for the action to pick up filter changes.
 */
@Component({
  imports: [TableModule],
  template: `
    <button
      type="button"
      (click)="table.getColumn('status')?.setFilterValue('Failed')"
    >
      Filter failed runs
    </button>
    <button
      type="button"
      (click)="table.getColumn('status')?.setFilterValue(undefined)"
    >
      Clear status filter
    </button>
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
                  <th q-table-header-cell scope="col">
                    <ng-container *renderHeader="header; let value">
                      {{ value }}
                    </ng-container>
                    <button
                      q-table-column-filter-action
                      [header]="header"
                      [isFiltered]="header.column.getIsFiltered()"
                    ></button>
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
class RunsTable {
  protected readonly table = createAngularTable<Run>(() => ({
    columns,
    data: runs,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  }))
}

describe("TableColumnFilterAction", () => {
  test("is hidden for columns that can't be filtered", async () => {
    await render(RunsTable)

    const build = page.getByRole("columnheader", {name: /^Build/})
    const actions = page.getByRole("columnheader", {name: /^Actions/})
    await expect
      .element(page.getByRole("button", {name: "Filter Run status"}))
      .toBeVisible()
    await expect.element(build).toBeVisible()
    await expect.element(actions).toBeVisible()
    await expect
      .element(build.getByRole("button", {includeHidden: true}))
      .not.toBeVisible()
    await expect
      .element(actions.getByRole("button", {includeHidden: true}))
      .not.toBeVisible()
    await expect.element(build.getByRole("button")).not.toBeInTheDocument()
    await expect.element(actions.getByRole("button")).not.toBeInTheDocument()
  })

  test("is named after the header's column filter label", async () => {
    await render(RunsTable)

    await expect
      .element(
        page
          .getByRole("columnheader", {name: /^Status/})
          .getByRole("button", {exact: true, name: "Filter Run status"}),
      )
      .toBeVisible()
    await expect
      .element(
        page
          .getByRole("columnheader", {name: /^Owner/})
          .getByRole("button", {exact: true, name: "Filter Owner"}),
      )
      .toBeVisible()
  })

  test("is marked as filtered while the header's column is filtered", async () => {
    await render(RunsTable)

    const statusAction = page.getByRole("button", {name: "Filter Run status"})
    const ownerAction = page.getByRole("button", {name: "Filter Owner"})
    await expect.element(statusAction).not.toHaveAttribute("data-is-filtered")

    await page.getByRole("button", {name: "Filter failed runs"}).click()

    await expect
      .element(page.getByRole("cell", {name: "Ben Ortiz"}))
      .not.toBeInTheDocument()
    await expect.element(statusAction).toHaveAttribute("data-is-filtered")
    await expect.element(ownerAction).not.toHaveAttribute("data-is-filtered")

    await page.getByRole("button", {name: "Clear status filter"}).click()

    await expect
      .element(page.getByRole("cell", {name: "Ben Ortiz"}))
      .toBeVisible()
    await expect.element(statusAction).not.toHaveAttribute("data-is-filtered")
  })

  test("without a header, canFilter shows the action and isFiltered marks it", async () => {
    @Component({
      imports: [TableModule],
      template: `
        <button canFilter isFiltered q-table-column-filter-action></button>
        <button q-table-column-filter-action></button>
      `,
    })
    class HeaderlessFilterActions {}
    await render(HeaderlessFilterActions)

    const action = page.getByRole("button", {exact: true, name: "Filter"})
    await expect.element(action).toBeVisible()
    await expect.element(action).toHaveAttribute("data-is-filtered")
    expect(page.getByRole("button").elements()).toHaveLength(1)
  })
})
