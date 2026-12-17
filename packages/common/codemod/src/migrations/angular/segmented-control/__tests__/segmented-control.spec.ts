import {
  mkdirSync,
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
  angularSegmentedControl,
  transformAngularSource,
  transformAngularTemplate,
} from "../segmented-control.js"

const __dirname = dirname(fileURLToPath(import.meta.url))

const mockTestDir = resolve(__dirname, "./mocks")

const dirs = {
  expected: resolve(mockTestDir, "expected"),
  original: resolve(mockTestDir, "original"),
}

const files = readdirSync(dirs.original)

const MODULE = "@qualcomm-ui/angular/segmented-control"

function transform(file: string, content: string) {
  return file.endsWith(".html")
    ? transformAngularTemplate(content, file)
    : transformAngularSource(content, file)
}

describe("angular segmented-control", () => {
  for (const file of files) {
    test(file, () => {
      const original = readFileSync(resolve(dirs.original, file), "utf-8")
      const expected = readFileSync(resolve(dirs.expected, file), "utf-8")
      expect(transform(file, original).content).toBe(expected)
    })
  }

  test.each(files)("is idempotent: %s", (file) => {
    const original = readFileSync(resolve(dirs.original, file), "utf-8")
    const once = transform(file, original)
    const twice = transform(file, once.content)
    expect(twice.content).toBe(once.content)
    expect(twice.replaced).toBe(0)
  })

  test.each([
    ["multiple", "is multi-select, which SegmentGroup doesn't support"],
    [
      `[multiple]="isMulti"`,
      "is multi-select, which SegmentGroup doesn't support",
    ],
    [
      `(valueChanged)="onChange($event)"`,
      "has (valueChanged), which emits a string or null in SegmentGroup instead of a string[]",
    ],
    [
      `[value]="value"`,
      "binds value, which SegmentGroup replaces with ngModel or a form control",
    ],
    [
      `[defaultValue]="initial"`,
      "has a defaultValue that isn't an array literal, and SegmentGroup's defaultValue is a string instead of a string[]",
    ],
    [
      `[defaultValue]="['a', 'b']"`,
      "has a defaultValue with more than one entry, which SegmentGroup doesn't support",
    ],
  ])("keeps a root with %s and its items", (attribute, reason) => {
    const content = `<fieldset q-segmented-control ${attribute}>
  <label q-segmented-control-item text="A" value="a"></label>
</fieldset>
`
    expect(transformAngularTemplate(content)).toMatchObject({
      content,
      manual: [
        `<fieldset q-segmented-control> on line 1 ${reason}, so it was left unchanged`,
      ],
      replaced: 0,
      status: "conflict",
      usesSegmentedControl: true,
      usesSegmentGroup: false,
    })
  })

  test("binds a defaultValue that can't be an attribute string", () => {
    const result = transformAngularTemplate(
      `<fieldset q-segmented-control [defaultValue]="['{a}']"></fieldset>`,
    )
    expect(result.content).toBe(
      `<fieldset q-segment-group [defaultValue]="'{a}'"></fieldset>`,
    )
  })

  test("reports items outside a root and item text inside an item", () => {
    const result = transformAngularTemplate(
      `<label q-segmented-control-item value="a"><span q-segmented-control-item-text>A</span></label>`,
    )
    expect(result.content).toBe(
      `<label q-segment-group-item value="a"><span q-segment-group-item-text>A</span></label>`,
    )
    expect(result.manual).toEqual([
      "<label q-segmented-control-item> on line 1 has no q-segmented-control ancestor in this template, check that it's rendered within a q-segment-group",
      "<span q-segmented-control-item-text> on line 1 is inside a q-segmented-control-item, move its text into the item and remove it, since q-segment-group-item already wraps its content in a q-segment-group-item-text",
    ])
  })

  test("reports a leftover variant", () => {
    const result = transformAngularTemplate(
      `<fieldset q-segmented-control emphasis="neutral" variant="brand"></fieldset>`,
    )
    expect(result.manual).toEqual([
      "remove variant from <fieldset q-segmented-control> on line 1, q-segment-group only supports emphasis",
    ])
  })

  test("reports templates that can't be parsed", () => {
    const result = transformAngularTemplate(
      `<fieldset q-segmented-control><label></fieldset>`,
    )
    expect(result.failed).toBe(true)
    expect(result.status).toBe("conflict")
    expect(result.manual[0]).toMatch(
      /^the template on line 1 couldn't be parsed/,
    )
  })

  test("keeps the module when the external template still uses SegmentedControl", () => {
    const content = `import {Component} from "@angular/core"

import {SegmentedControlModule} from "${MODULE}"

@Component({
  imports: [SegmentedControlModule],
  selector: "app-views",
  templateUrl: "./views.html",
})
export class Views {}
`
    const result = transformAngularSource(content, "views.ts", () => ({
      failed: false,
      usesSegmentedControl: true,
      usesSegmentGroup: true,
    }))
    expect(result.content).toBe(`import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import {SegmentedControlModule} from "${MODULE}"

@Component({
  imports: [SegmentedControlModule, SegmentGroupModule],
  selector: "app-views",
  templateUrl: "./views.html",
})
export class Views {}
`)
  })

  test("keeps the module for unreadable templates", () => {
    const content = `import {Component} from "@angular/core"

import {SegmentedControlModule} from "${MODULE}"

@Component({
  imports: [SegmentedControlModule],
  selector: "app-views",
  templateUrl: "./views.html",
})
export class Views {}
`
    expect(transformAngularSource(content, "views.ts")).toMatchObject({
      content,
      manual: [
        "couldn't read the template of the component on line 5, replace SegmentedControlModule in its imports manually",
      ],
      status: "conflict",
    })
  })

  test("keeps the module outside components while the project still uses SegmentedControl", () => {
    const content = `import {NgModule} from "@angular/core"

import {SegmentedControlModule} from "${MODULE}"

@NgModule({imports: [SegmentedControlModule]})
export class SharedModule {}
`
    expect(
      transformAngularSource(content, "shared.ts", undefined, true).content,
    ).toBe(`import {NgModule} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import {SegmentedControlModule} from "${MODULE}"

@NgModule({imports: [SegmentedControlModule, SegmentGroupModule]})
export class SharedModule {}
`)
  })

  test("doesn't duplicate an existing SegmentGroupModule", () => {
    const content = `import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"
import {SegmentedControlModule} from "${MODULE}"

@Component({
  imports: [SegmentGroupModule, SegmentedControlModule],
  selector: "app-views",
  template: \`<fieldset q-segmented-control></fieldset>\`,
})
export class Views {}
`
    expect(transformAngularSource(content).content)
      .toBe(`import {Component} from "@angular/core"

import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

@Component({
  imports: [SegmentGroupModule],
  selector: "app-views",
  template: \`<fieldset q-segment-group></fieldset>\`,
})
export class Views {}
`)
  })

  test("reports other references to SegmentedControlModule and other exports", () => {
    const content = `import {
  SegmentedControlDirective,
  SegmentedControlModule,
} from "${MODULE}"

export const modules = [SegmentedControlModule]
export {SegmentedControlModule as Module} from "${MODULE}"
`
    const result = transformAngularSource(content)
    expect(result.content).toBe(content)
    expect(result.manual).toEqual([
      `replace the re-export of "${MODULE}" on line 7 with exports from "@qualcomm-ui/angular/segment-group"`,
      `replace SegmentedControlDirective, imported on line 1, with SegmentGroupDirective from "@qualcomm-ui/angular/segment-group"`,
      `replace SegmentedControlModule on line 6 with SegmentGroupModule from "@qualcomm-ui/angular/segment-group"`,
    ])
  })

  test("leaves files that declare SegmentGroupModule from another library unchanged", () => {
    const content = `import {Component} from "@angular/core"
import {SegmentGroupModule} from "some-library"

import {SegmentedControlModule} from "${MODULE}"

@Component({
  imports: [SegmentedControlModule, SegmentGroupModule],
  selector: "app-views",
  template: \`<fieldset q-segmented-control></fieldset>\`,
})
export class Views {}
`
    expect(transformAngularSource(content)).toMatchObject({
      content,
      manual: [
        `the file already declares SegmentGroupModule from another module, import it from "@qualcomm-ui/angular/segment-group" under another name or update the file manually`,
      ],
      status: "conflict",
    })
  })

  test("ignores selectors outside of component templates", () => {
    const content = `export const selector = "q-segmented-control"\n`
    expect(transformAngularSource(content).status).toBe("skipped")
  })
})

describe("angular segmented-control codemod", () => {
  let cwd: string
  let componentFile: string
  let moduleFile: string
  let templateFile: string

  beforeEach(() => {
    cwd = mkdtempSync(join(tmpdir(), "angular-segmented-control-"))
    mkdirSync(join(cwd, "src"), {recursive: true})
    componentFile = join(cwd, "src/views.ts")
    moduleFile = join(cwd, "src/shared.ts")
    templateFile = join(cwd, "src/views.html")
    writeFileSync(
      componentFile,
      `import {Component} from "@angular/core"

import {SegmentedControlModule} from "${MODULE}"

@Component({
  imports: [SegmentedControlModule],
  selector: "app-views",
  templateUrl: "./views.html",
})
export class Views {}
`,
    )
    writeFileSync(
      moduleFile,
      `import {NgModule} from "@angular/core"

import {SegmentedControlModule} from "${MODULE}"

@NgModule({exports: [SegmentedControlModule]})
export class SharedModule {}
`,
    )
    writeFileSync(
      templateFile,
      `<fieldset q-segmented-control [defaultValue]="['grid']">
  <label q-segmented-control-item text="Grid" value="grid"></label>
</fieldset>
`,
    )
  })

  afterEach(() => {
    rmSync(cwd, {force: true, recursive: true})
  })

  test("rewrites templates and the components that use them", async () => {
    const results = await angularSegmentedControl.run({cwd, dryRun: false})

    expect(results).toEqual([
      {
        file: moduleFile,
        message: "replaced 1 SegmentedControl usage",
        status: "updated",
      },
      {
        file: templateFile,
        message: "replaced 2 SegmentedControl usages",
        status: "updated",
      },
      {
        file: componentFile,
        message: "replaced 1 SegmentedControl usage",
        status: "updated",
      },
    ])
    expect(readFileSync(templateFile, "utf-8"))
      .toBe(`<fieldset q-segment-group defaultValue="grid">
  <label q-segment-group-item value="grid">Grid</label>
</fieldset>
`)
    expect(readFileSync(componentFile, "utf-8")).toContain(
      `imports: [SegmentGroupModule],`,
    )
    expect(readFileSync(moduleFile, "utf-8")).toContain(
      `exports: [SegmentGroupModule]`,
    )
  })

  test("keeps the module outside components while a template still uses SegmentedControl", async () => {
    writeFileSync(
      join(cwd, "src/toggles.html"),
      `<fieldset q-segmented-control multiple></fieldset>\n`,
    )

    await angularSegmentedControl.run({cwd, dryRun: false})

    expect(readFileSync(moduleFile, "utf-8")).toContain(
      `exports: [SegmentedControlModule, SegmentGroupModule]`,
    )
  })

  test("doesn't write files in a dry run", async () => {
    const template = readFileSync(templateFile, "utf-8")
    const source = readFileSync(componentFile, "utf-8")

    const results = await angularSegmentedControl.run({cwd, dryRun: true})

    expect(results.map(({message}) => message)).toEqual([
      "would replace 1 SegmentedControl usage",
      "would replace 2 SegmentedControl usages",
      "would replace 1 SegmentedControl usage",
    ])
    expect(readFileSync(templateFile, "utf-8")).toBe(template)
    expect(readFileSync(componentFile, "utf-8")).toBe(source)
  })
})
