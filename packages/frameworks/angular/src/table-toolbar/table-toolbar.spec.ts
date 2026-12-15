import {Component, input} from "@angular/core"
import {render} from "@testing-library/angular"
import {describe, expect, test} from "vitest"
import {page} from "vitest/browser"

import {ButtonModule} from "@qualcomm-ui/angular/button"
import {SelectModule} from "@qualcomm-ui/angular/select"
import {TableModule} from "@qualcomm-ui/angular/table"
import {TableToolbarModule} from "@qualcomm-ui/angular/table-toolbar"
import {TextInputModule} from "@qualcomm-ui/angular/text-input"
import {selectCollection} from "@qualcomm-ui/core/select"
import type {QdsButtonSize} from "@qualcomm-ui/qds-core/button"
import type {QdsInputSize} from "@qualcomm-ui/qds-core/input"
import type {QdsTableSize} from "@qualcomm-ui/qds-core/table"

const searchLabel = "Search users"
const statusLabel = "Status"
const exportLabel = "Export"

@Component({
  imports: [
    ButtonModule,
    SelectModule,
    TableModule,
    TableToolbarModule,
    TextInputModule,
  ],
  template: `
    <div q-table-root [size]="size()">
      <div q-table-toolbar-root>
        <div q-table-toolbar-start>
          <q-text-input [label]="searchLabel" [size]="inputSize()" />
          <q-select
            [collection]="statusCollection"
            [label]="statusLabel"
            [size]="inputSize()"
          />
        </div>
        <div q-table-toolbar-end>
          <button q-button [size]="buttonSize()">{{ exportLabel }}</button>
        </div>
      </div>
    </div>
  `,
})
class ToolbarTable {
  readonly buttonSize = input<QdsButtonSize>()
  readonly inputSize = input<QdsInputSize>()
  readonly size = input<QdsTableSize>()

  protected readonly exportLabel = exportLabel
  protected readonly searchLabel = searchLabel
  protected readonly statusLabel = statusLabel
  protected readonly statusCollection = selectCollection({
    items: ["Active", "Inactive"],
  })
}

function getSearchInput() {
  return page.getByLabelText(searchLabel, {exact: true})
}

function getStatusSelect() {
  return page.getByRole("combobox", {exact: true, name: statusLabel})
}

function getExportButton() {
  return page.getByRole("button", {name: exportLabel})
}

describe("TableToolbar", () => {
  test.each([
    {controlSize: "sm", name: "default (md)", size: undefined},
    {controlSize: "sm", name: "small (sm)", size: "sm"},
    {controlSize: "md", name: "large (lg)", size: "lg"},
  ] as const)(
    "sizes inputs and buttons to $controlSize in a $name table",
    async ({controlSize, size}) => {
      await render(ToolbarTable, {inputs: {size}})

      await expect
        .element(getSearchInput())
        .toHaveAttribute("data-size", controlSize)
      await expect
        .element(getStatusSelect())
        .toHaveAttribute("data-size", controlSize)
      await expect
        .element(getExportButton())
        .toHaveAttribute("data-size", controlSize)
    },
  )

  test("explicit input and button sizes override the toolbar's size", async () => {
    await render(ToolbarTable, {
      inputs: {buttonSize: "sm", inputSize: "lg", size: "lg"},
    })

    await expect.element(getSearchInput()).toHaveAttribute("data-size", "lg")
    await expect.element(getStatusSelect()).toHaveAttribute("data-size", "lg")
    await expect.element(getExportButton()).toHaveAttribute("data-size", "sm")
  })

  test("control sizes follow the table size as it changes", async () => {
    const {rerender} = await render(ToolbarTable, {inputs: {size: "sm"}})

    await expect.element(getSearchInput()).toHaveAttribute("data-size", "sm")
    await expect.element(getExportButton()).toHaveAttribute("data-size", "sm")

    await rerender({inputs: {size: "lg"}, partialUpdate: true})

    await expect.element(getSearchInput()).toHaveAttribute("data-size", "md")
    await expect.element(getExportButton()).toHaveAttribute("data-size", "md")
  })

  test("inputs and buttons outside the toolbar keep their default size", async () => {
    @Component({
      imports: [ButtonModule, TableModule, TableToolbarModule, TextInputModule],
      template: `
        <div q-table-root size="sm">
          <div q-table-toolbar-root></div>
          <q-text-input [label]="searchLabel" />
          <button q-button>{{ exportLabel }}</button>
        </div>
      `,
    })
    class OutsideToolbar {
      protected readonly exportLabel = exportLabel
      protected readonly searchLabel = searchLabel
    }
    await render(OutsideToolbar)

    await expect.element(getSearchInput()).toHaveAttribute("data-size", "md")
    await expect.element(getExportButton()).toHaveAttribute("data-size", "md")
  })
})
