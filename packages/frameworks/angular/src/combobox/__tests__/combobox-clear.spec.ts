import {Component, signal} from "@angular/core"
import {FormControl, ReactiveFormsModule} from "@angular/forms"
import {render} from "@testing-library/angular"
import {describe, expect, test} from "vitest"
import {page, userEvent} from "vitest/browser"

import {PortalDirective} from "@qualcomm-ui/angular-core/portal"
import {ComboboxModule} from "@qualcomm-ui/angular/combobox"
import {comboboxCollection} from "@qualcomm-ui/core/combobox"

import {type MultiComponentTest, runTests} from "~test-utils"

const stringCollection = comboboxCollection({
  items: ["Option 1", "Option 2", "Option 3"],
})

async function tabTo(text: string, times: number) {
  for (let i = 0; i < times; i++) {
    await userEvent.tab()
  }
  await expect.element(page.getByText(text)).toHaveFocus()
}

const testCases: MultiComponentTest[] = [
  {
    composite() {
      @Component({
        imports: [ComboboxModule, PortalDirective],
        template: `
          <div
            q-combobox-root
            [collection]="collection"
            [defaultValue]="['Option 2']"
          >
            <label q-combobox-label>Label</label>
            <div q-combobox-control>
              <input q-combobox-input />
              <button q-combobox-clear-trigger></button>
              <button q-combobox-trigger></button>
            </div>
            <ng-template qPortal>
              <div q-combobox-positioner>
                <div q-combobox-content>
                  @for (item of collection.items; track item) {
                    <div q-combobox-item [item]="item">
                      <span q-combobox-item-text>
                        {{ collection.stringifyItem(item) }}
                      </span>
                      <span q-combobox-item-indicator></span>
                    </div>
                  }
                </div>
              </div>
            </ng-template>
          </div>
        `,
      })
      class CompositeComponent {
        collection = stringCollection
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ComboboxModule],
        template: `
          <q-combobox
            label="Label"
            [collection]="collection"
            [defaultValue]="['Option 2']"
          />
        `,
      })
      class SimpleComponent {
        collection = stringCollection
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`clear trigger clears selected value — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await expect.element(input).toHaveValue("Option 2")

        const clearButton = page.getByRole("button", {name: /clear value/i})
        await clearButton.click()

        await expect.element(input).toHaveValue("")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ComboboxModule, PortalDirective],
        template: `
          <div
            multiple
            q-combobox-root
            [collection]="collection"
            [defaultValue]="['Option 1', 'Option 2']"
          >
            <label q-combobox-label>Label</label>
            <div q-combobox-control>
              <input q-combobox-input />
              <button q-combobox-clear-trigger></button>
              <button q-combobox-trigger></button>
            </div>
            <ng-template qPortal>
              <div q-combobox-positioner>
                <div q-combobox-content>
                  @for (item of collection.items; track item) {
                    <div q-combobox-item [item]="item">
                      <span q-combobox-item-text>
                        {{ collection.stringifyItem(item) }}
                      </span>
                      <span q-combobox-item-indicator></span>
                    </div>
                  }
                </div>
              </div>
            </ng-template>
          </div>
        `,
      })
      class CompositeComponent {
        collection = stringCollection
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ComboboxModule],
        template: `
          <q-combobox
            label="Label"
            multiple
            [collection]="collection"
            [defaultValue]="['Option 1', 'Option 2']"
          />
        `,
      })
      class SimpleComponent {
        collection = stringCollection
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`clear trigger clears all values in multiple mode — ${component.name}`, async () => {
        await render(component)

        const clearButton = page.getByRole("button", {name: /clear value/i})
        await clearButton.click()

        const input = page.getByRole("combobox")
        await expect.element(input).toHaveValue("")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ComboboxModule, PortalDirective, ReactiveFormsModule],
        template: `
          <div
            q-combobox-root
            [collection]="collection"
            [formControl]="formControl"
          >
            <label q-combobox-label>Label</label>
            <div q-combobox-control>
              <input q-combobox-input />
              <button q-combobox-clear-trigger></button>
              <button q-combobox-trigger></button>
            </div>
            <ng-template qPortal>
              <div q-combobox-positioner>
                <div q-combobox-content>
                  @for (item of collection.items; track item) {
                    <div q-combobox-item [item]="item">
                      <span q-combobox-item-text>
                        {{ collection.stringifyItem(item) }}
                      </span>
                      <span q-combobox-item-indicator></span>
                    </div>
                  }
                </div>
              </div>
            </ng-template>
          </div>
          <button>After</button>
          <output>{{ valueText() }}</output>
        `,
      })
      class CompositeComponent {
        collection = stringCollection
        formControl = new FormControl<string[]>(["Option 2"])
        valueText = () => JSON.stringify(this.formControl.value)
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ComboboxModule, ReactiveFormsModule],
        template: `
          <q-combobox
            label="Label"
            [collection]="collection"
            [formControl]="formControl"
          />
          <button>After</button>
          <output>{{ valueText() }}</output>
        `,
      })
      class SimpleComponent {
        collection = stringCollection
        formControl = new FormControl<string[]>(["Option 2"])
        valueText = () => JSON.stringify(this.formControl.value)
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`tab from input reaches the clear trigger — ${component.name}`, async () => {
        await render(component)

        await page.getByRole("combobox").click()
        await userEvent.keyboard("{Escape}")
        await userEvent.tab()

        await expect
          .element(page.getByRole("button", {name: /clear value/i}))
          .toHaveFocus()
      })

      test(`keyboard activation of the clear trigger clears and refocuses the input — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("{Escape}")
        await userEvent.tab()
        await expect
          .element(page.getByRole("button", {name: /clear value/i}))
          .toHaveFocus()
        await userEvent.keyboard("{Enter}")

        await expect.element(input).toHaveValue("")
        await expect.element(input).toHaveFocus()
        await expect
          .element(page.getByRole("status", {includeHidden: true}))
          .toHaveTextContent("[]")
      })

      test(`enter on the clear trigger after closing the open list clears and refocuses the input — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("{Backspace}")
        await userEvent.tab()
        await userEvent.keyboard("{Escape}")
        await expect
          .element(page.getByRole("button", {name: /clear value/i}))
          .toHaveFocus()
        await userEvent.keyboard("{Enter}")

        await expect.element(input).toHaveFocus()
        await expect.element(input).toHaveValue("")
        await expect
          .element(page.getByRole("status", {includeHidden: true}))
          .toHaveTextContent("[]")
      })

      test(`space on the clear trigger clears and refocuses the input — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("{Escape}")
        await userEvent.tab()
        await userEvent.keyboard(" ")

        await expect.element(input).toHaveValue("")
        await expect.element(input).toHaveFocus()
      })

      test(`emptying the input clears the value — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("{Backspace}".repeat(20))

        await expect.element(input).toHaveValue("")
        await expect
          .element(page.getByRole("status", {includeHidden: true}))
          .toHaveTextContent("[]")
        await expect
          .element(
            page.getByRole("button", {
              includeHidden: true,
              name: /clear value/i,
            }),
          )
          .not.toBeVisible()
      })

      test(`blur after emptying the input keeps it empty — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("{Backspace}".repeat(20))
        await tabTo("After", 1)

        await expect.element(input).toHaveValue("")
      })

      test(`blur after a partial delete reverts to the selected label — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("{Backspace}")
        await expect.element(input).toHaveValue("Option ")
        await tabTo("After", 2)

        await expect.element(input).toHaveValue("Option 2")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ComboboxModule, PortalDirective, ReactiveFormsModule],
        template: `
          <div
            multiple
            q-combobox-root
            [collection]="collection"
            [formControl]="formControl"
          >
            <label q-combobox-label>Label</label>
            <div q-combobox-control>
              <input q-combobox-input />
              <button q-combobox-clear-trigger></button>
              <button q-combobox-trigger></button>
            </div>
            <ng-template qPortal>
              <div q-combobox-positioner>
                <div q-combobox-content>
                  @for (item of collection.items; track item) {
                    <div q-combobox-item [item]="item">
                      <span q-combobox-item-text>
                        {{ collection.stringifyItem(item) }}
                      </span>
                      <span q-combobox-item-indicator></span>
                    </div>
                  }
                </div>
              </div>
            </ng-template>
          </div>
          <button>After</button>
          <output>{{ valueText() }}</output>
        `,
      })
      class CompositeComponent {
        collection = stringCollection
        formControl = new FormControl<string[]>(["Option 1", "Option 2"])
        valueText = () => JSON.stringify(this.formControl.value)
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ComboboxModule, ReactiveFormsModule],
        template: `
          <q-combobox
            label="Label"
            multiple
            [collection]="collection"
            [formControl]="formControl"
          />
          <button>After</button>
          <output>{{ valueText() }}</output>
        `,
      })
      class SimpleComponent {
        collection = stringCollection
        formControl = new FormControl<string[]>(["Option 1", "Option 2"])
        valueText = () => JSON.stringify(this.formControl.value)
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`emptying the input does not clear the value in multiple mode — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("abc")
        await userEvent.keyboard("{Backspace}".repeat(20))
        await expect.element(input).toHaveValue("")
        await tabTo("After", 2)

        await expect
          .element(page.getByRole("status", {includeHidden: true}))
          .toHaveTextContent('["Option 1","Option 2"]')
        await expect
          .element(page.getByRole("button", {name: /clear value/i}))
          .toBeVisible()
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ComboboxModule, PortalDirective, ReactiveFormsModule],
        template: `
          <div
            q-combobox-root
            [collection]="collection"
            [formControl]="formControl"
            [inputValue]="inputValue()"
          >
            <label q-combobox-label>Label</label>
            <div q-combobox-control>
              <input q-combobox-input />
              <button q-combobox-clear-trigger></button>
              <button q-combobox-trigger></button>
            </div>
            <ng-template qPortal>
              <div q-combobox-positioner>
                <div q-combobox-content>
                  @for (item of collection.items; track item) {
                    <div q-combobox-item [item]="item">
                      <span q-combobox-item-text>
                        {{ collection.stringifyItem(item) }}
                      </span>
                      <span q-combobox-item-indicator></span>
                    </div>
                  }
                </div>
              </div>
            </ng-template>
          </div>
          <button>After</button>
          <output>{{ valueText() }}</output>
        `,
      })
      class CompositeComponent {
        collection = stringCollection
        formControl = new FormControl<string[]>(["Option 2"])
        valueText = () => JSON.stringify(this.formControl.value)
        readonly inputValue = signal("Option 2")
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ComboboxModule, ReactiveFormsModule],
        template: `
          <q-combobox
            label="Label"
            [collection]="collection"
            [formControl]="formControl"
            [inputValue]="inputValue()"
          />
          <button>After</button>
          <output>{{ valueText() }}</output>
        `,
      })
      class SimpleComponent {
        collection = stringCollection
        formControl = new FormControl<string[]>(["Option 2"])
        valueText = () => JSON.stringify(this.formControl.value)
        readonly inputValue = signal("Option 2")
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`emptying the input does not clear a fully controlled value — ${component.name}`, async () => {
        await render(component)

        const input = page.getByRole("combobox")
        await input.click()
        await userEvent.keyboard("{Backspace}".repeat(20))

        await expect
          .element(page.getByRole("status", {includeHidden: true}))
          .toHaveTextContent('["Option 2"]')
      })
    },
  },
]

describe("Combobox - Clear", () => {
  runTests(testCases)
})
