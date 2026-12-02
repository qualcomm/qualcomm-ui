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

import {transformReactTableToolbar} from "../../table-toolbar/table-toolbar.js"
import {
  reactTablePagination,
  transformReactTablePagination,
} from "../table-pagination.js"

const __dirname = dirname(fileURLToPath(import.meta.url))

const mockTestDir = resolve(__dirname, "./mocks")

const dirs = {
  expected: resolve(mockTestDir, "expected"),
  original: resolve(mockTestDir, "original"),
}

const files = readdirSync(dirs.original).filter((file) => file.endsWith(".tsx"))

describe("react table-pagination", () => {
  for (const file of files) {
    test(file, () => {
      const original = readFileSync(resolve(dirs.original, file), "utf-8")
      const expected = readFileSync(resolve(dirs.expected, file), "utf-8")
      expect(transformReactTablePagination(original).content).toBe(expected)
    })
  }

  test.each(files)("is idempotent: %s", (file) => {
    const original = readFileSync(resolve(dirs.original, file), "utf-8")
    const once = transformReactTablePagination(original)
    const twice = transformReactTablePagination(once.content)
    expect(twice.status).not.toBe("updated")
    expect(twice.content).toBe(once.content)
  })

  test("counts each replaced element once", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.Pagination {...paginationProps}>
      <Pagination.PageButtons />
    </Table.Pagination>
  </Table.Root>
)
`
    expect(transformReactTablePagination(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TablePagination} from "@qualcomm-ui/react/table-pagination"

export const demo = (
  <Table.Root>
    <TablePagination {...paginationProps}>
      <Pagination.PageButtons />
    </TablePagination>
  </Table.Root>
)
`,
      manual: [],
      replaced: 1,
      status: "updated",
    })
  })

  test("aliases TablePagination when the file declares its own", () => {
    const content = `import {Table, type TablePaginationProps} from "@qualcomm-ui/react/table"

export function TablePagination(props: TablePaginationProps) {
  return <Table.Pagination {...props} />
}
`
    expect(transformReactTablePagination(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TablePagination as QuiTablePagination, type TablePaginationProps} from "@qualcomm-ui/react/table-pagination"

export function TablePagination(props: TablePaginationProps) {
  return <QuiTablePagination {...props} />
}
`,
      manual: [
        `QuiTablePagination on line 4 isn't inside a Table.Root in this file, make sure it's rendered within one`,
      ],
      replaced: 1,
      status: "conflict",
    })
  })

  test("reuses an existing table-pagination import", () => {
    const content = `import {Table, useTablePagination} from "@qualcomm-ui/react/table"
import {TablePagination as Footer} from "@qualcomm-ui/react/table-pagination"

export const demo = (
  <Table.Root>
    <Table.Pagination {...useTablePagination(table)} />
    <Footer {...useTablePagination(table)} />
  </Table.Root>
)
`
    expect(transformReactTablePagination(content).content).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TablePagination as Footer, useTablePagination} from "@qualcomm-ui/react/table-pagination"

export const demo = (
  <Table.Root>
    <Footer {...useTablePagination(table)} />
    <Footer {...useTablePagination(table)} />
  </Table.Root>
)
`,
    )
  })

  test("sorts the new import before table-toolbar after both codemods run", () => {
    const content = `import {Table, useTablePagination} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.ActionBar>
      <Button>Export</Button>
    </Table.ActionBar>
    <Table.Pagination {...useTablePagination(table)} />
  </Table.Root>
)
`
    const toolbar = transformReactTableToolbar(content).content
    expect(transformReactTablePagination(toolbar).content).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TablePagination, useTablePagination} from "@qualcomm-ui/react/table-pagination"
import {TableToolbar} from "@qualcomm-ui/react/table-toolbar"

export const demo = (
  <Table.Root>
    <TableToolbar.Root>
      <TableToolbar.Start>
        <Button>Export</Button>
      </TableToolbar.Start>
    </TableToolbar.Root>
    <TablePagination {...useTablePagination(table)} />
  </Table.Root>
)
`,
    )
  })

  test("reports references that aren't rendered as JSX", () => {
    const content = `import {Table} from "@qualcomm-ui/react/table"

export const slots = {footer: Table.Pagination}
`
    expect(transformReactTablePagination(content)).toEqual({
      content: `import {Table} from "@qualcomm-ui/react/table"
import {TablePagination} from "@qualcomm-ui/react/table-pagination"

export const slots = {footer: TablePagination}
`,
      manual: [
        `TablePagination on line 3 isn't rendered as JSX, make sure it's rendered within a Table.Root`,
      ],
      replaced: 1,
      status: "conflict",
    })
  })

  test("reports namespace imports and re-exports", () => {
    const content = `import * as QuiTable from "@qualcomm-ui/react/table"

export {useTablePagination} from "@qualcomm-ui/react/table"

export const props = QuiTable.useTablePagination(table)

export const demo = (
  <QuiTable.Table.Root>
    <QuiTable.Table.Pagination {...props} />
  </QuiTable.Table.Root>
)
`
    expect(transformReactTablePagination(content)).toEqual({
      content,
      manual: [
        `replace QuiTable.useTablePagination on line 5 with useTablePagination from "@qualcomm-ui/react/table-pagination"`,
        `replace QuiTable.Table.Pagination on line 9 with TablePagination from "@qualcomm-ui/react/table-pagination"`,
        `replace the re-export of useTablePagination from "@qualcomm-ui/react/table" on line 3 with useTablePagination from "@qualcomm-ui/react/table-pagination"`,
      ],
      replaced: 0,
      status: "conflict",
    })
  })

  test("ignores a Table from another library and Pagination from @qualcomm-ui/react/pagination", () => {
    const content = `import {Table} from "some-library"
import {Pagination} from "@qualcomm-ui/react/pagination"
import {Table as QuiTable} from "@qualcomm-ui/react/table"

export const demo = (
  <QuiTable.Root>
    <Table.Pagination />
    <Pagination.Root />
  </QuiTable.Root>
)
`
    expect(transformReactTablePagination(content)).toEqual({
      content,
      manual: [],
      replaced: 0,
      status: "unchanged",
    })
  })
})

describe("react table-pagination run", () => {
  let cwd: string

  beforeEach(() => {
    cwd = mkdtempSync(join(tmpdir(), "table-pagination-"))
  })

  afterEach(() => {
    rmSync(cwd, {force: true, recursive: true})
  })

  const original = `import {Table, useTablePagination} from "@qualcomm-ui/react/table"

export const demo = (
  <Table.Root>
    <Table.Pagination {...useTablePagination(table)} />
  </Table.Root>
)
`

  test("rewrites matching files and ignores the rest", async () => {
    const component = join(cwd, "demo.tsx")
    const hook = join(cwd, "use-paginated-table.ts")
    const unrelated = join(cwd, "unrelated.tsx")
    writeFileSync(component, original)
    writeFileSync(
      hook,
      `import {useTablePagination} from "@qualcomm-ui/react/table"\n\nexport const usePaginatedTable = useTablePagination\n`,
    )
    writeFileSync(
      unrelated,
      `import {Table} from "@qualcomm-ui/react/table"\n\nexport const a = <Table.Root />\n`,
    )

    const results = await reactTablePagination.run({cwd, dryRun: false})

    expect(results).toEqual([
      {
        file: component,
        message: "replaced 1 Table.Pagination usage",
        status: "updated",
      },
      {
        file: hook,
        message: "updated the useTablePagination imports",
        status: "updated",
      },
    ])
    expect(readFileSync(component, "utf-8")).toBe(
      `import {Table} from "@qualcomm-ui/react/table"
import {TablePagination, useTablePagination} from "@qualcomm-ui/react/table-pagination"

export const demo = (
  <Table.Root>
    <TablePagination {...useTablePagination(table)} />
  </Table.Root>
)
`,
    )
  })

  test("doesn't write files in a dry run", async () => {
    const component = join(cwd, "demo.tsx")
    writeFileSync(component, original)

    const results = await reactTablePagination.run({cwd, dryRun: true})

    expect(results[0].message).toBe("would replace 1 Table.Pagination usage")
    expect(readFileSync(component, "utf-8")).toBe(original)
  })
})
