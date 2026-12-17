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
  reactSegmentedControl,
  transformReactSegmentedControl,
} from "../segmented-control.js"

const __dirname = dirname(fileURLToPath(import.meta.url))

const mockTestDir = resolve(__dirname, "./mocks")

const dirs = {
  expected: resolve(mockTestDir, "expected"),
  original: resolve(mockTestDir, "original"),
}

const files = readdirSync(dirs.original).filter((file) => file.endsWith(".tsx"))

const MODULE = "@qualcomm-ui/react/segmented-control"

function root(attributes: string): string {
  return `import {SegmentedControl} from "${MODULE}"

export const a = (
  <SegmentedControl.Root ${attributes}>
    <SegmentedControl.Item text="A" value="a" />
  </SegmentedControl.Root>
)
`
}

describe("react segmented-control", () => {
  for (const file of files) {
    test(file, () => {
      const original = readFileSync(resolve(dirs.original, file), "utf-8")
      const expected = readFileSync(resolve(dirs.expected, file), "utf-8")
      expect(transformReactSegmentedControl(original).content).toBe(expected)
    })
  }

  test.each(files)("is idempotent: %s", (file) => {
    const original = readFileSync(resolve(dirs.original, file), "utf-8")
    const once = transformReactSegmentedControl(original)
    const twice = transformReactSegmentedControl(once.content)
    expect(twice.content).toBe(once.content)
    expect(twice.replaced).toBe(0)
  })

  test("counts each replaced element once", () => {
    expect(
      transformReactSegmentedControl(root(`defaultValue={["a"]}`)),
    ).toEqual({
      content: `import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export const a = (
  <SegmentGroup.Root defaultValue="a">
    <SegmentGroup.Item value="a">A</SegmentGroup.Item>
  </SegmentGroup.Root>
)
`,
      manual: [],
      replaced: 2,
      status: "updated",
    })
  })

  test.each([
    ["multiple", "is multi-select, which SegmentGroup doesn't support"],
    [
      "multiple={props.multiple}",
      "is multi-select, which SegmentGroup doesn't support",
    ],
    [
      "onValueChange={setValue}",
      "has onValueChange, which receives a string or null in SegmentGroup instead of a string[]",
    ],
    [
      "value={value}",
      "has a value that isn't an array literal, and SegmentGroup's value is a string instead of a string[]",
    ],
    [
      `defaultValue={["a", "b"]}`,
      "has a defaultValue with more than one entry, which SegmentGroup doesn't support",
    ],
    [
      "defaultValue={[initial]}",
      "has a defaultValue entry that isn't a string literal, and SegmentGroup's defaultValue is a string instead of a string[]",
    ],
    ["{...props}", "spreads props, which can set multiple or a string[] value"],
  ])("keeps a Root with %s and its items", (attributes, reason) => {
    const content = root(attributes)
    expect(transformReactSegmentedControl(content)).toEqual({
      content,
      manual: [
        `<SegmentedControl.Root> on line 4 ${reason}, so it was left unchanged`,
      ],
      replaced: 0,
      status: "conflict",
    })
  })

  test("converts a literal value without onValueChange", () => {
    const result = transformReactSegmentedControl(
      root(`value={["a"] as const}`),
    )
    expect(result.content).toContain(`<SegmentGroup.Root value="a">`)
    expect(result.status).toBe("updated")
  })

  test("keeps the literal of values that can't be a JSX attribute string", () => {
    const result = transformReactSegmentedControl(
      root(`defaultValue={["a&b"]}`),
    )
    expect(result.content).toContain(`<SegmentGroup.Root defaultValue={"a&b"}>`)
  })

  test("wraps text that isn't valid JSX text in an expression", () => {
    const content = `import {SegmentedControl} from "${MODULE}"

export const a = <SegmentedControl.Item text="{a} < b" value="a" />
`
    expect(transformReactSegmentedControl(content).content).toBe(
      `import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export const a = <SegmentGroup.Item value="a">{"{a} < b"}</SegmentGroup.Item>
`,
    )
  })

  test("aliases SegmentGroup when the name is taken and a Root is kept", () => {
    const content = `import {SegmentGroup} from "some-library"
import {SegmentedControl} from "${MODULE}"

export const a = <SegmentedControl.Root><SegmentedControl.Item text="A" value="a" /></SegmentedControl.Root>
export const b = <SegmentedControl.Root multiple><SegmentedControl.Item text="B" value="b" /></SegmentedControl.Root>
export const c = <SegmentGroup />
`
    expect(transformReactSegmentedControl(content).content).toBe(
      `import {SegmentGroup} from "some-library"
import {SegmentGroup as QuiSegmentGroup} from "@qualcomm-ui/react/segment-group"
import {SegmentedControl} from "${MODULE}"

export const a = <QuiSegmentGroup.Root><QuiSegmentGroup.Item value="a">A</QuiSegmentGroup.Item></QuiSegmentGroup.Root>
export const b = <SegmentedControl.Root multiple><SegmentedControl.Item text="B" value="b" /></SegmentedControl.Root>
export const c = <SegmentGroup />
`,
    )
  })

  test("keeps the old local name when SegmentGroup is taken and nothing is kept", () => {
    const content = `import {SegmentGroup} from "some-library"
import {SegmentedControl} from "${MODULE}"

export const a = <SegmentedControl.Item text="A" value="a" />
export const c = <SegmentGroup />
`
    expect(transformReactSegmentedControl(content).content).toBe(
      `import {SegmentGroup} from "some-library"
import {SegmentGroup as SegmentedControl} from "@qualcomm-ui/react/segment-group"

export const a = <SegmentedControl.Item value="a">A</SegmentedControl.Item>
export const c = <SegmentGroup />
`,
    )
  })

  test("reports a leftover variant", () => {
    const result = transformReactSegmentedControl(
      root(`emphasis="neutral" variant="brand"`),
    )
    expect(result.manual).toEqual([
      "remove variant from <SegmentedControl.Root> on line 4, SegmentGroup only supports emphasis",
    ])
    expect(result.content).toContain(
      `<SegmentGroup.Root emphasis="neutral" variant="brand">`,
    )
  })

  test("reports references that aren't rendered as JSX", () => {
    const content = `import {SegmentedControl} from "${MODULE}"

export const Item = SegmentedControl.Item
`
    expect(transformReactSegmentedControl(content)).toEqual({
      content: `import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

export const Item = SegmentGroup.Item
`,
      manual: [
        "SegmentGroup on line 3 isn't rendered as JSX, move Item's text to its children and convert string[] values to strings where it's rendered",
      ],
      replaced: 0,
      status: "conflict",
    })
  })

  test("reports namespace imports, re-exports, and APIs without a replacement", () => {
    const content = `import * as SC from "${MODULE}"
import {createQdsSegmentedControlApi} from "@qualcomm-ui/qds-core/segmented-control"
import {useSegmentedControl} from "@qualcomm-ui/react-core/segmented-control"

export {SegmentedControl} from "${MODULE}"
export const a = <SC.SegmentedControl.Root />
`
    const result = transformReactSegmentedControl(content)
    expect(result.content).toBe(content)
    expect(result.manual).toEqual([
      `replace "@qualcomm-ui/react-core/segmented-control" on line 3 with the radio equivalents from "@qualcomm-ui/react-core/radio"`,
      `replace the namespace import of "${MODULE}" on line 1 with imports from "@qualcomm-ui/react/segment-group"`,
      `createQdsSegmentedControlApi on line 2 has no "@qualcomm-ui/qds-core/segment-group" equivalent, update it manually`,
      `replace the re-export of "${MODULE}" on line 5 with exports from "@qualcomm-ui/react/segment-group"`,
    ])
  })

  test("ignores same-name components from other libraries", () => {
    const content = `import {SegmentedControl} from "some-library"

export const a = <SegmentedControl.Root multiple />
`
    expect(transformReactSegmentedControl(content)).toEqual({
      content,
      manual: [],
      replaced: 0,
      status: "skipped",
    })
  })
})

describe("react segmented-control run", () => {
  let cwd: string

  beforeEach(() => {
    cwd = mkdtempSync(join(tmpdir(), "segmented-control-"))
  })

  afterEach(() => {
    rmSync(cwd, {force: true, recursive: true})
  })

  test("rewrites matching files and ignores the rest", async () => {
    const component = join(cwd, "views.tsx")
    const unrelated = join(cwd, "unrelated.tsx")
    writeFileSync(component, root(`defaultValue={["a"]}`))
    writeFileSync(unrelated, `export const a = "/segmented-control"\n`)

    const results = await reactSegmentedControl.run({cwd, dryRun: false})

    expect(results).toEqual([
      {
        file: component,
        message: "replaced 2 SegmentedControl usages",
        status: "updated",
      },
    ])
    expect(readFileSync(component, "utf-8")).toContain(
      `<SegmentGroup.Root defaultValue="a">`,
    )
  })

  test("doesn't write files in a dry run", async () => {
    const component = join(cwd, "views.tsx")
    const content = root(`defaultValue={["a"]}`)
    writeFileSync(component, content)

    const results = await reactSegmentedControl.run({cwd, dryRun: true})

    expect(results[0].message).toBe("would replace 2 SegmentedControl usages")
    expect(readFileSync(component, "utf-8")).toBe(content)
  })
})
