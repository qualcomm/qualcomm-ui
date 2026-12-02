import {
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import {tmpdir} from "node:os"
import {dirname, join, resolve} from "node:path"
import {fileURLToPath} from "node:url"
import {afterEach, beforeEach, describe, expect, test} from "vitest"

import {
  reactTableToolbar,
  transformReactTableToolbar,
} from "../table-toolbar.js"

const __dirname = dirname(fileURLToPath(import.meta.url))

const mockTestDir = resolve(__dirname, "./mocks")

const dirs = {
  expected: resolve(mockTestDir, "expected"),
  original: resolve(mockTestDir, "original"),
}

const files = readdirSync(dirs.original).filter((file) => file.endsWith(".tsx"))

describe("react table-toolbar", () => {
  for (const file of files) {
    test(file, () => {
      const original = readFileSync(resolve(dirs.original, file), "utf-8")
      const expected = readFileSync(resolve(dirs.expected, file), "utf-8")
      expect(transformReactTableToolbar(original).content).toBe(expected)
    })
  }

  test.each(files)("is idempotent: %s", (file) => {
    const original = readFileSync(resolve(dirs.original, file), "utf-8")
    const once = transformReactTableToolbar(original)
    const twice = transformReactTableToolbar(once.content)
    expect(twice.status).not.toBe("updated")
    expect(twice.content).toBe(once.content)
  })

  test("counts each replaced element once", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.ActionBar>
      <Button>Export</Button>
    </Table.ActionBar>
  </Table.Root>
)
`
    expect(transformReactTableToolbar(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const demo = (
  <Table.Root>
    <TableToolbar.Root>
      <TableToolbar.Start>
        <Button>Export</Button>
      </TableToolbar.Start>
    </TableToolbar.Root>
  </Table.Root>
)
`,
      manual: [],
      replaced: 1,
      status: "updated",
    })
  })

  test("keeps tab indentation", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const demo = (
\t<Table.Root>
\t\t<Table.ActionBar>
\t\t\t<Button>Export</Button>
\t\t</Table.ActionBar>
\t</Table.Root>
)
`
    expect(transformReactTableToolbar(content).content).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const demo = (
\t<Table.Root>
\t\t<TableToolbar.Root>
\t\t\t<TableToolbar.Start>
\t\t\t\t<Button>Export</Button>
\t\t\t</TableToolbar.Start>
\t\t</TableToolbar.Root>
\t</Table.Root>
)
`,
    )
  })

  test("moves children that share a line with the tags", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.ActionBar><Button>Export</Button>
      <Button>Import</Button></Table.ActionBar>
  </Table.Root>
)
`
    expect(transformReactTableToolbar(content).content).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const demo = (
  <Table.Root>
    <TableToolbar.Root>
      <TableToolbar.Start>
        <Button>Export</Button>
        <Button>Import</Button>
      </TableToolbar.Start>
    </TableToolbar.Root>
  </Table.Root>
)
`,
    )
  })

  test("doesn't re-indent children with multiline literals", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.ActionBar>
      <Tooltip title={\`Line one
line two\`} />
    </Table.ActionBar>
  </Table.Root>
)
`
    expect(transformReactTableToolbar(content).content).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const demo = (
  <Table.Root>
    <TableToolbar.Root>
      <TableToolbar.Start>
      <Tooltip title={\`Line one
line two\`} />
      </TableToolbar.Start>
    </TableToolbar.Root>
  </Table.Root>
)
`,
    )
  })

  test("aliases TableToolbar when the file declares its own", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

function TableToolbar() {
  return <Table.ActionBar />
}

export const demo = (
  <Table.Root>
    <TableToolbar />
  </Table.Root>
)
`
    expect(transformReactTableToolbar(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar as QuiTableToolbar} from "@qualcomm-ui/react/table-toolbar"

function TableToolbar() {
  return <QuiTableToolbar.Root />
}

export const demo = (
  <Table.Root>
    <TableToolbar />
  </Table.Root>
)
`,
      manual: [
        `QuiTableToolbar.Root on line 4 isn't inside a Table.Root in this file, make sure it's rendered within one`,
      ],
      replaced: 1,
      status: "conflict",
    })
  })

  test("keeps the old local name when TableToolbarRootProps is bound by another library", () => {
    const content = `import {Table, type TableActionBarProps} from "@qualcomm-ui/react/table"
import type {TableToolbarRootProps} from "some-library"

export type Props = TableActionBarProps | TableToolbarRootProps
`
    expect(transformReactTableToolbar(content).content).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import type {TableToolbarRootProps as TableActionBarProps} from "@qualcomm-ui/react/table-toolbar"
import type {TableToolbarRootProps} from "some-library"

export type Props = TableActionBarProps | TableToolbarRootProps
`,
    )
  })

  test("reuses an existing TableToolbarRootProps import", () => {
    const content = `import type {TableActionBarProps} from "@qualcomm-ui/react/table"
import type {TableToolbarRootProps as RootProps} from "@qualcomm-ui/react/table-toolbar"

export type Props = TableActionBarProps | RootProps
`
    expect(transformReactTableToolbar(content).content).toBe(
      `import type {TableToolbarRootProps as RootProps} from "@qualcomm-ui/react/table-toolbar"

export type Props = RootProps | RootProps
`,
    )
  })

  test("reports Table.ActionBar outside of a Table.Root", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export function Actions() {
  return (
    <Table.ActionBar>
      <Button>Export</Button>
    </Table.ActionBar>
  )
}
`
    expect(transformReactTableToolbar(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export function Actions() {
  return (
    <TableToolbar.Root>
      <TableToolbar.Start>
        <Button>Export</Button>
      </TableToolbar.Start>
    </TableToolbar.Root>
  )
}
`,
      manual: [
        `TableToolbar.Root on line 5 isn't inside a Table.Root in this file, make sure it's rendered within one`,
      ],
      replaced: 1,
      status: "conflict",
    })
  })

  test("reports references that aren't rendered as JSX", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const slots = {toolbar: Table.ActionBar}
`
    expect(transformReactTableToolbar(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const slots = {toolbar: TableToolbar.Root}
`,
      manual: [
        `TableToolbar.Root on line 3 isn't rendered as JSX, wrap its children in TableToolbar.Start where it's rendered`,
      ],
      replaced: 1,
      status: "conflict",
    })
  })

  test("reports namespace imports and re-exports", () => {
    const content = `import * as QuiTable from "@qualcomm-ui/react/table"

export type {TableActionBarProps} from "@qualcomm-ui/react/table"

export type Props = QuiTable.TableActionBarProps

export const demo = (
  <QuiTable.Table.Root>
    <QuiTable.Table.ActionBar />
  </QuiTable.Table.Root>
)
`
    expect(transformReactTableToolbar(content)).toEqual({
      content,
      manual: [
        `replace QuiTable.TableActionBarProps on line 5 with TableToolbarRootProps from "@qualcomm-ui/react/table-toolbar"`,
        `replace QuiTable.Table.ActionBar on line 9 with TableToolbar.Root from "@qualcomm-ui/react/table-toolbar"`,
        `replace the re-export of TableActionBarProps from "@qualcomm-ui/react/table" on line 3 with TableToolbarRootProps from "@qualcomm-ui/react/table-toolbar"`,
      ],
      replaced: 0,
      status: "conflict",
    })
  })

  test("ignores a Table from another library and shadowed bindings", () => {
    const content = `import {Table} from "some-library"
import {Table as QuiTable} from "@qualcomm-ui/react/table"

export const demo = <Table.ActionBar />

export function Shadowed({QuiTable}: {QuiTable: typeof Table}) {
  return <QuiTable.ActionBar />
}
`
    expect(transformReactTableToolbar(content)).toEqual({
      content,
      manual: [],
      replaced: 0,
      status: "unchanged",
    })
  })

  test("skips files that don't import @qualcomm-ui/react/table", () => {
    const content = `import {Table} from "some-library"

export const demo = <Table.ActionBar />
`
    expect(transformReactTableToolbar(content)).toEqual({
      content,
      manual: [],
      replaced: 0,
      status: "skipped",
    })
  })
})

describe("react table-toolbar run", () => {
  let cwd: string

  beforeEach(() => {
    cwd = mkdtempSync(join(tmpdir(), "table-toolbar-"))
  })

  afterEach(() => {
    rmSync(cwd, {force: true, recursive: true})
  })

  const original = `import {Table} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.ActionBar>
      <Button>Export</Button>
    </Table.ActionBar>
  </Table.Root>
)
`

  test("rewrites matching files and ignores the rest", async () => {
    const component = join(cwd, "demo.tsx")
    const unrelated = join(cwd, "unrelated.tsx")
    writeFileSync(component, original)
    writeFileSync(
      unrelated,
      `import {Table} from "@qualcomm-ui/react/table"\n\nexport const a = <Table.Root />\n`,
    )

    const results = await reactTableToolbar.run({cwd, dryRun: false})

    expect(results).toEqual([
      {
        file: component,
        message: "replaced 1 Table.ActionBar usage",
        status: "updated",
      },
    ])
    expect(readFileSync(component, "utf-8")).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const demo = (
  <Table.Root>
    <TableToolbar.Root>
      <TableToolbar.Start>
        <Button>Export</Button>
      </TableToolbar.Start>
    </TableToolbar.Root>
  </Table.Root>
)
`,
    )
  })

  test("doesn't write files in a dry run", async () => {
    const component = join(cwd, "demo.tsx")
    writeFileSync(component, original)

    const results = await reactTableToolbar.run({cwd, dryRun: true})

    expect(results[0].message).toBe("would replace 1 Table.ActionBar usage")
    expect(readFileSync(component, "utf-8")).toBe(original)
  })
})
