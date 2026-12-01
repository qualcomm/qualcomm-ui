import {Component, input} from "@angular/core"
import {render} from "@testing-library/angular"
import {describe, expect, test} from "vitest"
import {page} from "vitest/browser"

import {TableModule} from "@qualcomm-ui/angular/table"
import {TableTitleBarModule} from "@qualcomm-ui/angular/table-title-bar"
import type {QdsTableSize} from "@qualcomm-ui/qds-core/table"

@Component({
  imports: [TableModule, TableTitleBarModule],
  template: `
    <div q-table-root [size]="size()">
      <header q-table-title-bar-root>
        <h2 q-table-title-bar-heading>Devices</h2>
        <p q-table-title-bar-description>
          Devices registered to your organization.
        </p>
      </header>
    </div>
  `,
})
class TitleBarTable {
  readonly size = input<QdsTableSize>()
}

function getTitleBar() {
  return page.getByRole("banner")
}

describe("TableTitleBar", () => {
  test.each([
    {expected: "md", name: "default", size: undefined},
    {expected: "sm", name: "small", size: "sm"},
    {expected: "lg", name: "large", size: "lg"},
  ] as const)("takes its size from a $name table", async ({expected, size}) => {
    await render(TitleBarTable, {inputs: {size}})

    await expect.element(getTitleBar()).toHaveAttribute("data-size", expected)
  })

  test("follows the table size as it changes", async () => {
    const {rerender} = await render(TitleBarTable, {inputs: {size: "sm"}})

    await expect.element(getTitleBar()).toHaveAttribute("data-size", "sm")

    await rerender({inputs: {size: "lg"}, partialUpdate: true})

    await expect.element(getTitleBar()).toHaveAttribute("data-size", "lg")
  })
})
