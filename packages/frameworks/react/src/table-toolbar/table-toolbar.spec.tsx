import {describe, expect, test} from "vitest"
import {render} from "vitest-browser-react"
import {page} from "vitest/browser"

import type {QdsButtonSize} from "@qualcomm-ui/qds-core/button"
import type {QdsInputSize} from "@qualcomm-ui/qds-core/input"
import type {QdsTableSize} from "@qualcomm-ui/qds-core/table"
import {Button} from "@qualcomm-ui/react/button"
import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"
import {TextInput} from "@qualcomm-ui/react/text-input"

const searchLabel = "Search users"
const exportLabel = "Export"

interface ToolbarTableProps {
  buttonSize?: QdsButtonSize
  inputSize?: QdsInputSize
  size?: QdsTableSize
}

function ToolbarTable({buttonSize, inputSize, size}: ToolbarTableProps) {
  return (
    <Table.Root size={size}>
      <TableToolbar.Root>
        <TableToolbar.Start>
          <TextInput label={searchLabel} size={inputSize} />
        </TableToolbar.Start>
        <TableToolbar.End>
          <Button size={buttonSize}>{exportLabel}</Button>
        </TableToolbar.End>
      </TableToolbar.Root>
    </Table.Root>
  )
}

function getSearchInput() {
  return page.getByLabelText(searchLabel, {exact: true})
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
      await render(<ToolbarTable size={size} />)

      await expect
        .element(getSearchInput())
        .toHaveAttribute("data-size", controlSize)
      await expect
        .element(getExportButton())
        .toHaveAttribute("data-size", controlSize)
    },
  )

  test("explicit input and button sizes override the toolbar's size", async () => {
    await render(<ToolbarTable buttonSize="sm" inputSize="lg" size="lg" />)

    await expect.element(getSearchInput()).toHaveAttribute("data-size", "lg")
    await expect.element(getExportButton()).toHaveAttribute("data-size", "sm")
  })

  test("inputs and buttons outside the toolbar keep their default size", async () => {
    await render(
      <Table.Root size="sm">
        <TableToolbar.Root />
        <TextInput label={searchLabel} />
        <Button>{exportLabel}</Button>
      </Table.Root>,
    )

    await expect.element(getSearchInput()).toHaveAttribute("data-size", "md")
    await expect.element(getExportButton()).toHaveAttribute("data-size", "md")
  })
})
