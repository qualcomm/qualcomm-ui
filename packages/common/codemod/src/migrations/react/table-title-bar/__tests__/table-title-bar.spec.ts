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

import {transformReactTablePagination} from "../../table-pagination/table-pagination.js"
import {transformReactTableToolbar} from "../../table-toolbar/table-toolbar.js"
import {
  reactTableTitleBar,
  transformReactTableTitleBar,
} from "../table-title-bar.js"

const __dirname = dirname(fileURLToPath(import.meta.url))

const mockTestDir = resolve(__dirname, "./mocks")

const dirs = {
  expected: resolve(mockTestDir, "expected"),
  original: resolve(mockTestDir, "original"),
}

const files = readdirSync(dirs.original).filter((file) => file.endsWith(".tsx"))

describe("react table-title-bar", () => {
  for (const file of files) {
    test(file, () => {
      const original = readFileSync(resolve(dirs.original, file), "utf-8")
      const expected = readFileSync(resolve(dirs.expected, file), "utf-8")
      expect(transformReactTableTitleBar(original).content).toBe(expected)
    })
  }

  test.each(files)("is idempotent: %s", (file) => {
    const original = readFileSync(resolve(dirs.original, file), "utf-8")
    const once = transformReactTableTitleBar(original)
    const twice = transformReactTableTitleBar(once.content)
    expect(twice.status).not.toBe("updated")
    expect(twice.content).toBe(once.content)
  })

  test("aliases TableTitleBar when the file declares its own", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export function TableTitleBar({title}: {title: string}) {
  return <Table.TitleBar>{title}</Table.TitleBar>
}
`
    expect(transformReactTableTitleBar(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TableTitleBar as QuiTableTitleBar} from "@qualcomm-ui/react/table-title-bar"

export function TableTitleBar({title}: {title: string}) {
  return <QuiTableTitleBar.Root>{title}</QuiTableTitleBar.Root>
}
`,
      manual: [
        `QuiTableTitleBar.Root on line 4 isn't inside a Table.Root in this file, make sure it's rendered within one`,
      ],
      replaced: 1,
      status: "conflict",
    })
  })

  test("sorts the new imports after the toolbar and pagination codemods run", () => {
    const content = `import {Table, useTablePagination} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.TitleBar>Devices</Table.TitleBar>
    <Table.ActionBar />
    <Table.Pagination {...useTablePagination(table)} />
  </Table.Root>
)
`
    const migrated = [
      transformReactTableToolbar,
      transformReactTablePagination,
      transformReactTableTitleBar,
    ].reduce((result, transform) => transform(result).content, content)
    expect(migrated).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TablePagination, useTablePagination} from "@qualcomm-ui/react/table-pagination"
import {TableTitleBar} from "@qualcomm-ui/react/table-title-bar"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const demo = (
  <Table.Root>
    <TableTitleBar.Root>Devices</TableTitleBar.Root>
    <TableToolbar.Root />
    <TablePagination {...useTablePagination(table)} />
  </Table.Root>
)
`,
    )
  })

  test("reports references that aren't rendered as JSX", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const slots = {title: Table.TitleBar}
`
    expect(transformReactTableTitleBar(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TableTitleBar} from "@qualcomm-ui/react/table-title-bar"

export const slots = {title: TableTitleBar.Root}
`,
      manual: [
        `TableTitleBar.Root on line 3 isn't rendered as JSX, make sure it's rendered within a Table.Root`,
      ],
      replaced: 1,
      status: "conflict",
    })
  })
})

describe("react table-title-bar run", () => {
  let cwd: string

  beforeEach(() => {
    cwd = mkdtempSync(join(tmpdir(), "table-title-bar-"))
  })

  afterEach(() => {
    rmSync(cwd, {force: true, recursive: true})
  })

  const original = `import {Table} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.TitleBar>Devices</Table.TitleBar>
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

    const results = await reactTableTitleBar.run({cwd, dryRun: false})

    expect(results).toEqual([
      {
        file: component,
        message: "replaced 1 Table.TitleBar usage",
        status: "updated",
      },
    ])
    expect(readFileSync(component, "utf-8")).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TableTitleBar} from "@qualcomm-ui/react/table-title-bar"

export const demo = (
  <Table.Root>
    <TableTitleBar.Root>Devices</TableTitleBar.Root>
  </Table.Root>
)
`,
    )
  })

  test("doesn't write files in a dry run", async () => {
    const component = join(cwd, "demo.tsx")
    writeFileSync(component, original)

    const results = await reactTableTitleBar.run({cwd, dryRun: true})

    expect(results[0].message).toBe("would replace 1 Table.TitleBar usage")
    expect(readFileSync(component, "utf-8")).toBe(original)
  })
})
