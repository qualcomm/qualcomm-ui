import {Component, computed, Directive, inject, input} from "@angular/core"
import {render} from "@testing-library/angular"
import {describe, expect, test} from "vitest"
import {type Locator, page} from "vitest/browser"

import {ComboboxModule} from "@qualcomm-ui/angular/combobox"
import {FileInputModule} from "@qualcomm-ui/angular/file-input"
import {
  provideQdsInputPropsContext,
  QdsInputPropsContextService,
} from "@qualcomm-ui/angular/input"
import {NumberInputModule} from "@qualcomm-ui/angular/number-input"
import {PasswordInputModule} from "@qualcomm-ui/angular/password-input"
import {SelectModule} from "@qualcomm-ui/angular/select"
import {TextInputModule} from "@qualcomm-ui/angular/text-input"
import {comboboxCollection} from "@qualcomm-ui/core/combobox"
import {selectCollection} from "@qualcomm-ui/core/select"
import type {QdsInputSize} from "@qualcomm-ui/qds-core/input"

import {type MultiComponentTestCase, runTests} from "~test-utils"

/**
 * Provides a `lg` input size to its descendants, like a surrounding component
 * such as a table toolbar would.
 */
@Directive({
  providers: [provideQdsInputPropsContext()],
  selector: "[largeInputProps]",
})
class LargeInputPropsDirective {
  constructor() {
    inject(QdsInputPropsContextService).init(computed(() => ({size: "lg"})))
  }
}

/**
 * Renders the field under test inside a `lg` input props context. The field's
 * own size comes from the `size` render input.
 */
@Directive()
abstract class SizedFieldHost {
  readonly size = input<QdsInputSize>()

  readonly statusCollection = selectCollection({
    items: ["Active", "Pending", "Suspended"],
  })

  readonly countryCollection = comboboxCollection({
    items: ["Canada", "Mexico", "United States"],
  })
}

const fileInputPlaceholder = "Choose a file"

const fieldImports = [
  ComboboxModule,
  FileInputModule,
  LargeInputPropsDirective,
  NumberInputModule,
  PasswordInputModule,
  SelectModule,
  TextInputModule,
]

function inLargeInputProps(field: string): string {
  return `<div largeInputProps>${field}</div>`
}

function createComposite(field: string) {
  @Component({
    imports: fieldImports,
    template: inLargeInputProps(field),
  })
  class CompositeComponent extends SizedFieldHost {}
  return CompositeComponent
}

function createSimple(field: string) {
  @Component({
    imports: fieldImports,
    template: inLargeInputProps(field),
  })
  class SimpleComponent extends SizedFieldHost {}
  return SimpleComponent
}

function getLabelledField(label: string): Locator {
  return page.getByLabelText(label, {exact: true})
}

/**
 * The context size (`lg`) and the explicit size (`sm`) both differ from the
 * input default (`md`), so each assertion only passes when its source wins.
 */
function contextSizeTests(
  name: string,
  getField: () => Locator,
  templates: {composite: string; simple: string},
): MultiComponentTestCase {
  return {
    composite: () => createComposite(templates.composite),
    simple: () => createSimple(templates.simple),
    testCase(component) {
      test(`${name} takes its size from the surrounding input props context — ${component.name}`, async () => {
        await render(component)

        await expect.element(getField()).toHaveAttribute("data-size", "lg")
      })

      test(`${name} with an explicit size overrides the input props context — ${component.name}`, async () => {
        await render(component, {inputs: {size: "sm"}})

        await expect.element(getField()).toHaveAttribute("data-size", "sm")
      })
    },
  }
}

describe("Contextual input size", () => {
  describe("TextInput", () => {
    runTests([
      contextSizeTests("TextInput", () => getLabelledField("Username"), {
        composite: `
          <div q-text-input-root [size]="size()">
            <label q-text-input-label>Username</label>
            <div q-text-input-input-group>
              <input q-text-input-input />
            </div>
          </div>
        `,
        simple: `<q-text-input label="Username" [size]="size()" />`,
      }),
    ])
  })

  describe("PasswordInput", () => {
    runTests([
      contextSizeTests("PasswordInput", () => getLabelledField("Password"), {
        composite: `
          <div q-password-input-root [size]="size()">
            <label q-password-input-label>Password</label>
            <div q-password-input-input-group>
              <input q-password-input-input />
              <button q-password-input-visibility-trigger></button>
            </div>
          </div>
        `,
        simple: `<q-password-input label="Password" [size]="size()" />`,
      }),
    ])
  })

  describe("NumberInput", () => {
    runTests([
      contextSizeTests("NumberInput", () => getLabelledField("Quantity"), {
        composite: `
          <div q-number-input-root [size]="size()">
            <label q-number-input-label>Quantity</label>
            <div q-number-input-input-group>
              <input q-number-input-input />
              <div q-number-input-control></div>
            </div>
          </div>
        `,
        simple: `<q-number-input label="Quantity" [size]="size()" />`,
      }),
    ])
  })

  describe("Select", () => {
    runTests([
      contextSizeTests(
        "Select",
        () => page.getByRole("combobox", {exact: true, name: "Status"}),
        {
          composite: `
            <div q-select-root [collection]="statusCollection" [size]="size()">
              <label q-select-label>Status</label>
              <div q-select-control>
                <span q-select-value-text></span>
                <button q-select-indicator></button>
              </div>
              <select q-select-hidden-select></select>
            </div>
          `,
          simple: `
            <q-select
              label="Status"
              [collection]="statusCollection"
              [size]="size()"
            />
          `,
        },
      ),
    ])
  })

  describe("Combobox", () => {
    runTests([
      contextSizeTests(
        "Combobox",
        () => page.getByRole("combobox", {exact: true, name: "Country"}),
        {
          composite: `
            <div
              q-combobox-root
              [collection]="countryCollection"
              [size]="size()"
            >
              <label q-combobox-label>Country</label>
              <div q-combobox-control>
                <input q-combobox-input />
                <button q-combobox-trigger></button>
              </div>
            </div>
          `,
          simple: `
            <q-combobox
              label="Country"
              [collection]="countryCollection"
              [size]="size()"
            />
          `,
        },
      ),
    ])
  })

  /**
   * The file input's labelled element is the visually hidden native input, so
   * the size is read from the visible field that shows the placeholder.
   */
  describe("FileInput", () => {
    runTests([
      contextSizeTests(
        "FileInput",
        () => page.getByText(fileInputPlaceholder),
        {
          composite: `
            <div q-file-input-root [size]="size()">
              <label q-file-input-label>Attachment</label>
              <div q-file-input-control>
                <span
                  q-file-input-display
                  placeholder="${fileInputPlaceholder}"
                ></span>
                <button q-file-input-clear-trigger></button>
              </div>
              <input q-file-input-hidden-input />
            </div>
          `,
          simple: `
            <q-file-input
              label="Attachment"
              placeholder="${fileInputPlaceholder}"
              [size]="size()"
            />
          `,
        },
      ),
    ])
  })
})
