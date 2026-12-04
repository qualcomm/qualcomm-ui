import {Component, input, output, signal} from "@angular/core"
import {takeUntilDestroyed, toSignal} from "@angular/core/rxjs-interop"
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms"
import {LucideLayoutGrid, LucideList} from "@lucide/angular"
import {render} from "@testing-library/angular"
import {map} from "rxjs"
import {describe, expect, test, vi} from "vitest"
import {type Locator, page, userEvent} from "vitest/browser"

import {provideIcons} from "@qualcomm-ui/angular-core/lucide"
import {IconDirective} from "@qualcomm-ui/angular/icon"
import {SegmentGroupModule} from "@qualcomm-ui/angular/segment-group"

import {type MultiComponentTest, runTests} from "~test-utils"

const groupLabel = "Calendar view"

const items = [
  {text: "Day", value: "day"},
  {text: "Week", value: "week"},
  {text: "Month", value: "month"},
]

function getRadio(name: string): Locator {
  return page.getByRole("radio", {exact: true, name})
}

function getItemText(text: string): Locator {
  return page.getByText(text, {exact: true})
}

/**
 * Item roots have no accessible surface, so tests locate them through test IDs
 * assigned by the fixtures.
 */
function getItemRoot(value: string): Locator {
  return page.getByTestId(`item-${value}`)
}

async function expectOnlyChecked(value: string | null) {
  for (const item of items) {
    if (item.value === value) {
      await expect.element(getRadio(item.text)).toBeChecked()
    } else {
      await expect.element(getRadio(item.text)).not.toBeChecked()
    }
  }
}

@Component({
  imports: [SegmentGroupModule],
  template: `
    <fieldset
      aria-label="Calendar view"
      q-segment-group
      [defaultValue]="defaultValue()"
      [dir]="dir()"
      [disabled]="disabled()"
      [orientation]="orientation()"
      [readOnly]="readOnly()"
      (valueChanged)="valueChanged.emit($event)"
    >
      @for (item of items; track item.value) {
        <label
          q-segment-group-item
          [disabled]="disabledItems().includes(item.value)"
          [value]="item.value"
        >
          {{ item.text }}
        </label>
      }
    </fieldset>
    <button type="button">After</button>
  `,
})
class SimpleComponent {
  protected readonly items = items
  readonly defaultValue = input<string>()
  readonly dir = input<"ltr" | "rtl">()
  readonly disabled = input<boolean>()
  readonly disabledItems = input<string[]>([])
  readonly orientation = input<"horizontal" | "vertical">()
  readonly readOnly = input<boolean>()
  readonly valueChanged = output<string | null>()
}

@Component({
  imports: [SegmentGroupModule],
  template: `
    <fieldset
      aria-label="Calendar view"
      q-segment-group
      [defaultValue]="defaultValue()"
      [dir]="dir()"
      [disabled]="disabled()"
      [orientation]="orientation()"
      [readOnly]="readOnly()"
      (valueChanged)="valueChanged.emit($event)"
    >
      @for (item of items; track item.value) {
        <label
          q-segment-group-item-root
          [disabled]="disabledItems().includes(item.value)"
          [value]="item.value"
        >
          <span q-segment-group-item-text>{{ item.text }}</span>
          <input q-segment-group-hidden-input />
        </label>
      }
    </fieldset>
    <button type="button">After</button>
  `,
})
class CompositeComponent extends SimpleComponent {}

const testCases: MultiComponentTest[] = [
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`nothing is checked without a defaultValue — ${component.name}`, async () => {
        await render(component)

        await expectOnlyChecked(null)
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`defaultValue checks the matching item without emitting valueChanged — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          inputs: {defaultValue: "week"},
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        await expectOnlyChecked("week")
        expect(valueChangedSpy).not.toHaveBeenCalled()
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`clicking an item checks it and unchecks the others — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        await getItemText("Day").click()
        await expectOnlyChecked("day")
        expect(valueChangedSpy).toHaveBeenLastCalledWith("day")

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        expect(valueChangedSpy).toHaveBeenLastCalledWith("month")
        expect(valueChangedSpy).toHaveBeenCalledTimes(2)
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`clicking the checked item keeps it checked without emitting valueChanged — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          inputs: {defaultValue: "week"},
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        await getItemText("Week").click()
        await expectOnlyChecked("week")
        expect(valueChangedSpy).not.toHaveBeenCalled()
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [defaultValue]="value() ?? undefined"
            (valueChanged)="value.set($event)"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <output>{{ value() ?? "none" }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly value = signal<string | null>("week")
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [defaultValue]="value() ?? undefined"
            (valueChanged)="value.set($event)"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <output>{{ value() ?? "none" }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly value = signal<string | null>("week")
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`parent state bound through defaultValue and valueChanged follows the selection — ${component.name}`, async () => {
        await render(component)

        await expectOnlyChecked("week")
        await expect.element(page.getByRole("status")).toHaveTextContent("week")

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("month")

        await getItemText("Day").click()
        await expectOnlyChecked("day")
        await expect.element(page.getByRole("status")).toHaveTextContent("day")
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`Tab moves focus to the checked item and a second Tab leaves the group — ${component.name}`, async () => {
        await render(component, {inputs: {defaultValue: "week"}})

        await userEvent.tab()
        await expect.element(getRadio("Week")).toHaveFocus()

        await userEvent.tab()
        await expect
          .element(page.getByRole("button", {name: "After"}))
          .toHaveFocus()

        await userEvent.tab({shift: true})
        await expect.element(getRadio("Week")).toHaveFocus()
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`Tab moves focus to the first item when nothing is checked and Space checks it — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()
        await expectOnlyChecked(null)

        await userEvent.keyboard("{Space}")
        await expectOnlyChecked("day")
        expect(valueChangedSpy).toHaveBeenCalledExactlyOnceWith("day")
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`arrow keys check the next and previous items and wrap around — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          inputs: {defaultValue: "day"},
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()

        await userEvent.keyboard("{ArrowRight}")
        await expectOnlyChecked("week")
        await expect.element(getRadio("Week")).toHaveFocus()
        expect(valueChangedSpy).toHaveBeenLastCalledWith("week")

        await userEvent.keyboard("{ArrowRight}")
        await expectOnlyChecked("month")

        await userEvent.keyboard("{ArrowRight}")
        await expectOnlyChecked("day")
        await expect.element(getRadio("Day")).toHaveFocus()
        expect(valueChangedSpy).toHaveBeenLastCalledWith("day")

        await userEvent.keyboard("{ArrowLeft}")
        await expectOnlyChecked("month")
        await expect.element(getRadio("Month")).toHaveFocus()
        expect(valueChangedSpy).toHaveBeenLastCalledWith("month")

        await userEvent.keyboard("{ArrowUp}")
        await expectOnlyChecked("week")

        await userEvent.keyboard("{ArrowDown}")
        await expectOnlyChecked("month")
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`arrow keys skip disabled items — ${component.name}`, async () => {
        await render(component, {
          inputs: {defaultValue: "day", disabledItems: ["week"]},
        })

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()

        await userEvent.keyboard("{ArrowRight}")
        await expectOnlyChecked("month")
        await expect.element(getRadio("Month")).toHaveFocus()

        await userEvent.keyboard("{ArrowLeft}")
        await expectOnlyChecked("day")
        await expect.element(getRadio("Day")).toHaveFocus()
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`disabled group disables every radio and ignores clicks and Tab — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          inputs: {defaultValue: "week", disabled: true},
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeDisabled()
        }

        await getItemText("Day").click({force: true})
        await getItemText("Month").click({force: true})
        await expectOnlyChecked("week")
        expect(valueChangedSpy).not.toHaveBeenCalled()

        await userEvent.tab()
        await expect
          .element(page.getByRole("button", {name: "After"}))
          .toHaveFocus()
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`disabled item cannot be checked while the other items still can — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          inputs: {disabledItems: ["day"]},
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        await expect.element(getRadio("Day")).toBeDisabled()
        await expect.element(getRadio("Week")).not.toBeDisabled()
        await expect.element(getRadio("Month")).not.toBeDisabled()

        await getItemText("Day").click({force: true})
        await expectOnlyChecked(null)
        expect(valueChangedSpy).not.toHaveBeenCalled()

        await userEvent.tab()
        await expect.element(getRadio("Week")).toHaveFocus()

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        expect(valueChangedSpy).toHaveBeenCalledExactlyOnceWith("month")
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`readOnly keeps the checked item on click and arrow keys — ${component.name}`, async () => {
        const valueChangedSpy = vi.fn()
        await render(component, {
          inputs: {defaultValue: "day", readOnly: true},
          on: {valueChanged: (value) => valueChangedSpy(value)},
        })

        await expect
          .element(page.getByRole("radiogroup", {name: groupLabel}))
          .toHaveAttribute("aria-readonly", "true")

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()

        await userEvent.keyboard("{ArrowRight}")
        await expectOnlyChecked("day")

        await getItemText("Month").click()
        await expectOnlyChecked("day")
        expect(valueChangedSpy).not.toHaveBeenCalled()
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`radiogroup is named by its aria-label and each radio by its item text — ${component.name}`, async () => {
        await render(component)

        const group = page.getByRole("radiogroup", {name: groupLabel})
        await expect.element(group).toBeVisible()
        await expect
          .element(group)
          .toHaveAttribute("aria-orientation", "horizontal")

        expect(group.getByRole("radio").all()).toHaveLength(items.length)
        for (const item of items) {
          await expect
            .element(group.getByRole("radio", {exact: true, name: item.text}))
            .toBeInTheDocument()
        }
      })
    },
  },
  {
    composite: () => CompositeComponent,
    simple: () => SimpleComponent,
    testCase(component) {
      test(`ArrowDown and ArrowUp move the selection in a vertical group — ${component.name}`, async () => {
        await render(component, {
          inputs: {defaultValue: "day", orientation: "vertical"},
        })

        await expect
          .element(page.getByRole("radiogroup", {name: groupLabel}))
          .toHaveAttribute("aria-orientation", "vertical")

        await userEvent.tab()
        await userEvent.keyboard("{ArrowDown}")
        await expectOnlyChecked("week")

        await userEvent.keyboard("{ArrowUp}")
        await expectOnlyChecked("day")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            defaultValue="day"
            q-segment-group
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
            <ng-container *segmentGroupContext="let segmentGroupApi">
              <output>{{ segmentGroupApi.value ?? "none" }}</output>
              <button type="button" (click)="segmentGroupApi.setValue('month')">
                Select month
              </button>
              <button type="button" (click)="segmentGroupApi.clearValue()">
                Clear
              </button>
            </ng-container>
          </fieldset>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            defaultValue="day"
            q-segment-group
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
            <ng-container *segmentGroupContext="let segmentGroupApi">
              <output>{{ segmentGroupApi.value ?? "none" }}</output>
              <button type="button" (click)="segmentGroupApi.setValue('month')">
                Select month
              </button>
              <button type="button" (click)="segmentGroupApi.clearValue()">
                Clear
              </button>
            </ng-container>
          </fieldset>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`segmentGroupContext exposes the value, and setValue and clearValue change it — ${component.name}`, async () => {
        await render(component)

        await expect.element(page.getByRole("status")).toHaveTextContent("day")

        await page.getByRole("button", {name: "Select month"}).click()
        await expectOnlyChecked("month")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("month")

        await page.getByRole("button", {name: "Clear"}).click()
        await expectOnlyChecked(null)
        await expect.element(page.getByRole("status")).toHaveTextContent("none")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [IconDirective, SegmentGroupModule],
        providers: [provideIcons({LucideLayoutGrid, LucideList})],
        template: `
          <fieldset aria-label="Layout" defaultValue="list" q-segment-group>
            <label q-segment-group-item-root value="list">
              <svg qIcon="List"></svg>
              <input aria-label="List view" q-segment-group-hidden-input />
            </label>
            <label q-segment-group-item-root value="grid">
              <svg qIcon="LayoutGrid"></svg>
              <input aria-label="Grid view" q-segment-group-hidden-input />
            </label>
          </fieldset>
        `,
      })
      class CompositeComponent {}
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [SegmentGroupModule],
        providers: [provideIcons({LucideLayoutGrid, LucideList})],
        template: `
          <fieldset aria-label="Layout" defaultValue="list" q-segment-group>
            <label
              aria-label="List view"
              icon="List"
              q-segment-group-item
              value="list"
            ></label>
            <label
              aria-label="Grid view"
              icon="LayoutGrid"
              q-segment-group-item
              value="grid"
            ></label>
          </fieldset>
        `,
      })
      class SimpleComponent {}
      return SimpleComponent
    },
    testCase(component) {
      test(`icon-only items are named by aria-label — ${component.name}`, async () => {
        await render(component)

        const group = page.getByRole("radiogroup", {name: "Layout"})
        await expect.element(group).toBeVisible()
        expect(group.getByRole("radio").all()).toHaveLength(2)
        await expect.element(getRadio("List view")).toBeChecked()
        await expect.element(getRadio("Grid view")).not.toBeChecked()

        await userEvent.tab()
        await expect.element(getRadio("List view")).toHaveFocus()

        await userEvent.keyboard("{ArrowRight}")
        await expect.element(getRadio("Grid view")).toBeChecked()
        await expect.element(getRadio("List view")).not.toBeChecked()
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <span id="day-description">Daily schedule</span>
          <fieldset aria-label="Calendar view" q-segment-group>
            <label q-segment-group-item-root value="day">
              <span q-segment-group-item-text>Day</span>
              <input
                aria-labelledby="day-description"
                q-segment-group-hidden-input
              />
            </label>
            <label q-segment-group-item-root value="week">
              <span q-segment-group-item-text>Week</span>
              <input q-segment-group-hidden-input />
            </label>
          </fieldset>
        `,
      })
      class CompositeComponent {}
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <span id="day-description">Daily schedule</span>
          <fieldset aria-label="Calendar view" q-segment-group>
            <label
              aria-labelledby="day-description"
              q-segment-group-item
              value="day"
            >
              Day
            </label>
            <label q-segment-group-item value="week">Week</label>
          </fieldset>
        `,
      })
      class SimpleComponent {}
      return SimpleComponent
    },
    testCase(component) {
      test(`aria-labelledby names the radio by an external element — ${component.name}`, async () => {
        await render(component)

        await expect
          .element(getRadio("Daily schedule"))
          .toHaveAttribute("aria-labelledby", "day-description")
        await expect.element(getRadio("Week")).toBeInTheDocument()

        await getItemText("Day").click()
        await expect.element(getRadio("Daily schedule")).toBeChecked()
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [FormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [(ngModel)]="view"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <output>{{ view() ?? "none" }}</output>
          <button type="button" (click)="view.set('day')">Select day</button>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly view = signal<string | null>("week")
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [FormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [(ngModel)]="view"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <output>{{ view() ?? "none" }}</output>
          <button type="button" (click)="view.set('day')">Select day</button>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly view = signal<string | null>("week")
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`ngModel checks the bound value and writes user selections back — ${component.name}`, async () => {
        await render(component)

        await expectOnlyChecked("week")
        await expect.element(page.getByRole("status")).toHaveTextContent("week")

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("month")

        await page.getByRole("button", {name: "Select day"}).click()
        await expectOnlyChecked("day")
        await expect.element(page.getByRole("status")).toHaveTextContent("day")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
            (valueChanged)="changed.emit($event)"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <output>{{ value() ?? "none" }}</output>
          <button type="button" (click)="formControl.setValue('day')">
            Select day
          </button>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>("week")
        readonly value = toSignal(this.formControl.valueChanges, {
          initialValue: this.formControl.value,
        })
        readonly changed = output<string | null>()
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
            (valueChanged)="changed.emit($event)"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <output>{{ value() ?? "none" }}</output>
          <button type="button" (click)="formControl.setValue('day')">
            Select day
          </button>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>("week")
        readonly value = toSignal(this.formControl.valueChanges, {
          initialValue: this.formControl.value,
        })
        readonly changed = output<string | null>()
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`formControl sets the checked item and receives user selections — ${component.name}`, async () => {
        const changedSpy = vi.fn()
        await render(component, {
          on: {changed: (value) => changedSpy(value)},
        })

        await expectOnlyChecked("week")
        await expect.element(page.getByRole("status")).toHaveTextContent("week")

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("month")
        expect(changedSpy).toHaveBeenCalledExactlyOnceWith("month")

        await page.getByRole("button", {name: "Select day"}).click()
        await expectOnlyChecked("day")
        await expect.element(page.getByRole("status")).toHaveTextContent("day")
        // valueChanged only reports user interaction, not programmatic writes.
        expect(changedSpy).toHaveBeenCalledTimes(1)
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <form [formGroup]="form">
            <fieldset
              aria-label="Calendar view"
              formControlName="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item-root [value]="item.value">
                  <span q-segment-group-item-text>{{ item.text }}</span>
                  <input q-segment-group-hidden-input />
                </label>
              }
            </fieldset>
          </form>
          <output>{{ value() ?? "none" }}</output>
          <button type="button" (click)="form.controls.view.setValue('day')">
            Select day
          </button>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly form = new FormGroup({
          view: new FormControl<string | null>("week"),
        })
        readonly value = toSignal(this.form.controls.view.valueChanges, {
          initialValue: this.form.controls.view.value,
        })
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <form [formGroup]="form">
            <fieldset
              aria-label="Calendar view"
              formControlName="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item [value]="item.value">
                  {{ item.text }}
                </label>
              }
            </fieldset>
          </form>
          <output>{{ value() ?? "none" }}</output>
          <button type="button" (click)="form.controls.view.setValue('day')">
            Select day
          </button>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly form = new FormGroup({
          view: new FormControl<string | null>("week"),
        })
        readonly value = toSignal(this.form.controls.view.valueChanges, {
          initialValue: this.form.controls.view.value,
        })
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`formControlName sets the checked item and receives user selections — ${component.name}`, async () => {
        await render(component)

        await expectOnlyChecked("week")
        await expect.element(page.getByRole("status")).toHaveTextContent("week")
        for (const item of items) {
          await expect
            .element(getRadio(item.text))
            .toHaveAttribute("name", "view")
        }

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("month")

        await page.getByRole("button", {name: "Select day"}).click()
        await expectOnlyChecked("day")
        await expect.element(page.getByRole("status")).toHaveTextContent("day")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <button type="button" (click)="formControl.enable()">Enable</button>
          <button type="button" (click)="formControl.disable()">Disable</button>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>({
          disabled: true,
          value: "week",
        })
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <button type="button" (click)="formControl.enable()">Enable</button>
          <button type="button" (click)="formControl.disable()">Disable</button>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>({
          disabled: true,
          value: "week",
        })
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`disabled form control disables the group until it is enabled — ${component.name}`, async () => {
        await render(component)

        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeDisabled()
        }
        await getItemText("Month").click({force: true})
        await expectOnlyChecked("week")

        await page.getByRole("button", {name: "Enable"}).click()
        for (const item of items) {
          await expect.element(getRadio(item.text)).not.toBeDisabled()
        }
        await getItemText("Month").click()
        await expectOnlyChecked("month")

        await page.getByRole("button", {name: "Disable"}).click()
        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeDisabled()
        }
        await expectOnlyChecked("month")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <output>valid: {{ status() === "VALID" }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>(
          null,
          Validators.required,
        )
        readonly status = toSignal(this.formControl.statusChanges, {
          initialValue: this.formControl.status,
        })
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <output>valid: {{ status() === "VALID" }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>(
          null,
          Validators.required,
        )
        readonly status = toSignal(this.formControl.statusChanges, {
          initialValue: this.formControl.status,
        })
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`Validators.required keeps the control invalid until an item is chosen — ${component.name}`, async () => {
        await render(component)

        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeRequired()
        }
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("valid: false")

        await getItemText("Day").click()
        await expectOnlyChecked("day")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("valid: true")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [FormsModule, SegmentGroupModule],
        template: `
          <fieldset
            #viewModel="ngModel"
            aria-label="Calendar view"
            q-segment-group
            required
            [(ngModel)]="view"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <output>valid: {{ viewModel.valid }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly view = signal<string | null>(null)
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [FormsModule, SegmentGroupModule],
        template: `
          <fieldset
            #viewModel="ngModel"
            aria-label="Calendar view"
            q-segment-group
            required
            [(ngModel)]="view"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <output>valid: {{ viewModel.valid }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly view = signal<string | null>(null)
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`required ngModel stays invalid until an item is chosen — ${component.name}`, async () => {
        await render(component)

        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeRequired()
        }
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("valid: false")

        await getItemText("Week").click()
        await expectOnlyChecked("week")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("valid: true")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <form [formGroup]="form">
            <fieldset
              aria-label="Calendar view"
              formControlName="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item-root [value]="item.value">
                  <span q-segment-group-item-text>{{ item.text }}</span>
                  <input q-segment-group-hidden-input />
                </label>
              }
            </fieldset>
            <button type="button" (click)="form.reset()">Reset</button>
          </form>
          <output>{{ value() }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly form = new FormGroup({
          view: new FormControl("week", {nonNullable: true}),
        })
        readonly value = toSignal(this.form.controls.view.valueChanges, {
          initialValue: this.form.controls.view.value,
        })
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <form [formGroup]="form">
            <fieldset
              aria-label="Calendar view"
              formControlName="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item [value]="item.value">
                  {{ item.text }}
                </label>
              }
            </fieldset>
            <button type="button" (click)="form.reset()">Reset</button>
          </form>
          <output>{{ value() }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly form = new FormGroup({
          view: new FormControl("week", {nonNullable: true}),
        })
        readonly value = toSignal(this.form.controls.view.valueChanges, {
          initialValue: this.form.controls.view.value,
        })
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`form reset restores the initial form control value — ${component.name}`, async () => {
        await render(component)

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("month")

        await page.getByRole("button", {name: "Reset"}).click()
        await expectOnlyChecked("week")
        await expect.element(page.getByRole("status")).toHaveTextContent("week")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <form>
            <fieldset
              aria-label="Calendar view"
              defaultValue="week"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item-root [value]="item.value">
                  <span q-segment-group-item-text>{{ item.text }}</span>
                  <input q-segment-group-hidden-input />
                </label>
              }
            </fieldset>
            <button type="reset">Reset</button>
          </form>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <form>
            <fieldset
              aria-label="Calendar view"
              defaultValue="week"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item [value]="item.value">
                  {{ item.text }}
                </label>
              }
            </fieldset>
            <button type="reset">Reset</button>
          </form>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`native form reset restores the defaultValue — ${component.name}`, async () => {
        await render(component)

        await getItemText("Month").click()
        await expectOnlyChecked("month")

        await page.getByRole("button", {name: "Reset"}).click()
        await expectOnlyChecked("week")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <form [formGroup]="form">
            <fieldset
              aria-label="Calendar view"
              formControlName="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item-root [value]="item.value">
                  <span q-segment-group-item-text>{{ item.text }}</span>
                  <input q-segment-group-hidden-input />
                </label>
              }
            </fieldset>
            <button type="reset">Reset</button>
          </form>
          <output>dirty: {{ dirty() }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly form = new FormGroup({
          view: new FormControl<string | null>("week"),
        })
        readonly dirty = toSignal(
          this.form.controls.view.events.pipe(
            map(() => this.form.controls.view.dirty),
          ),
          {initialValue: false},
        )
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <form [formGroup]="form">
            <fieldset
              aria-label="Calendar view"
              formControlName="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item [value]="item.value">
                  {{ item.text }}
                </label>
              }
            </fieldset>
            <button type="reset">Reset</button>
          </form>
          <output>dirty: {{ dirty() }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly form = new FormGroup({
          view: new FormControl<string | null>("week"),
        })
        readonly dirty = toSignal(
          this.form.controls.view.events.pipe(
            map(() => this.form.controls.view.dirty),
          ),
          {initialValue: false},
        )
      }
      return SimpleComponent
    },
    testCase(component) {
      /**
       * Suspected bug: on a native form reset, FormGroupDirective resets the
       * control to null and pristine, then the segment group machine's
       * onFormReset handler writes its initial value ("week") back through the
       * ControlValueAccessor's onChange, which marks the control dirty again.
       * Drop `.fails` once the reset no longer dirties the Angular control.
       */
      test.fails(`native form reset leaves a reactive form control pristine — ${component.name}`, async () => {
        await render(component)

        await getItemText("Month").click()
        await expectOnlyChecked("month")
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("dirty: true")

        await page.getByRole("button", {name: "Reset"}).click()
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("dirty: false")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <button type="button">After</button>
          <output>touched: {{ touched() }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>(null)
        readonly touched = toSignal(
          this.formControl.events.pipe(map(() => this.formControl.touched)),
          {initialValue: false},
        )
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <button type="button">After</button>
          <output>touched: {{ touched() }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>(null)
        readonly touched = toSignal(
          this.formControl.events.pipe(map(() => this.formControl.touched)),
          {initialValue: false},
        )
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`focus leaving the group marks the form control as touched — ${component.name}`, async () => {
        await render(component)

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("touched: false")

        await userEvent.tab()
        await expect
          .element(page.getByRole("button", {name: "After"}))
          .toHaveFocus()
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("touched: true")
        await expectOnlyChecked(null)
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item-root [value]="item.value">
                <span q-segment-group-item-text>{{ item.text }}</span>
                <input q-segment-group-hidden-input />
              </label>
            }
          </fieldset>
          <output>{{ value() ?? "none" }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>("week")
        readonly value = toSignal(this.formControl.valueChanges, {
          initialValue: this.formControl.value,
        })

        constructor() {
          this.formControl.valueChanges
            .pipe(takeUntilDestroyed())
            .subscribe((value) => {
              if (value === "month") {
                this.formControl.setValue("week")
              }
            })
        }
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [ReactiveFormsModule, SegmentGroupModule],
        template: `
          <fieldset
            aria-label="Calendar view"
            q-segment-group
            [formControl]="formControl"
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
          </fieldset>
          <output>{{ value() ?? "none" }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly formControl = new FormControl<string | null>("week")
        readonly value = toSignal(this.formControl.valueChanges, {
          initialValue: this.formControl.value,
        })

        constructor() {
          this.formControl.valueChanges
            .pipe(takeUntilDestroyed())
            .subscribe((value) => {
              if (value === "month") {
                this.formControl.setValue("week")
              }
            })
        }
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`form control that rejects a selection keeps the previous item checked — ${component.name}`, async () => {
        await render(component)

        await getItemText("Day").click()
        await expectOnlyChecked("day")
        await expect.element(page.getByRole("status")).toHaveTextContent("day")

        await getItemText("Month").click()
        await expect.element(page.getByRole("status")).toHaveTextContent("week")
        await expectOnlyChecked("week")
      })
    },
  },
  {
    composite() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <form (submit)="onSubmit($event)">
            <fieldset
              aria-label="Calendar view"
              defaultValue="week"
              name="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item-root [value]="item.value">
                  <span q-segment-group-item-text>{{ item.text }}</span>
                  <input q-segment-group-hidden-input />
                </label>
              }
            </fieldset>
            <button type="submit">Submit</button>
          </form>
          <output>{{ submitted() }}</output>
        `,
      })
      class CompositeComponent {
        protected readonly items = items
        readonly submitted = signal("none")

        onSubmit(event: SubmitEvent) {
          event.preventDefault()
          const view = new FormData(event.target as HTMLFormElement).get("view")
          this.submitted.set(typeof view === "string" ? view : "none")
        }
      }
      return CompositeComponent
    },
    simple() {
      @Component({
        imports: [SegmentGroupModule],
        template: `
          <form (submit)="onSubmit($event)">
            <fieldset
              aria-label="Calendar view"
              defaultValue="week"
              name="view"
              q-segment-group
            >
              @for (item of items; track item.value) {
                <label q-segment-group-item [value]="item.value">
                  {{ item.text }}
                </label>
              }
            </fieldset>
            <button type="submit">Submit</button>
          </form>
          <output>{{ submitted() }}</output>
        `,
      })
      class SimpleComponent {
        protected readonly items = items
        readonly submitted = signal("none")

        onSubmit(event: SubmitEvent) {
          event.preventDefault()
          const view = new FormData(event.target as HTMLFormElement).get("view")
          this.submitted.set(typeof view === "string" ? view : "none")
        }
      }
      return SimpleComponent
    },
    testCase(component) {
      test(`name submits the checked value with the native form — ${component.name}`, async () => {
        await render(component)

        await page.getByRole("button", {name: "Submit"}).click()
        await expect.element(page.getByRole("status")).toHaveTextContent("week")

        await getItemText("Month").click()
        await page.getByRole("button", {name: "Submit"}).click()
        await expect
          .element(page.getByRole("status"))
          .toHaveTextContent("month")
      })
    },
  },
]

describe("segment-group", () => {
  runTests(testCases)

  test("simple item forwards aria-label to the hidden input only", async () => {
    @Component({
      imports: [SegmentGroupModule],
      providers: [provideIcons({LucideList})],
      template: `
        <fieldset aria-label="Layout" q-segment-group>
          <label
            aria-label="List view"
            data-test-id="item-list"
            icon="List"
            q-segment-group-item
            value="list"
          ></label>
        </fieldset>
      `,
    })
    class SimpleAriaLabelComponent {}

    await render(SimpleAriaLabelComponent)

    await expect.element(getRadio("List view")).toBeInTheDocument()
    await expect.element(getItemRoot("list")).not.toHaveAttribute("aria-label")
  })

  test("id inputs set the radiogroup and radio ids without breaking the item label", async () => {
    @Component({
      imports: [SegmentGroupModule],
      template: `
        <fieldset aria-label="Calendar view" id="calendar-view" q-segment-group>
          <label q-segment-group-item-root value="day">
            <span q-segment-group-item-text>Day</span>
            <input id="day-radio" q-segment-group-hidden-input />
          </label>
        </fieldset>
      `,
    })
    class CustomIdComponent {}

    await render(CustomIdComponent)

    await expect
      .element(page.getByRole("radiogroup", {name: groupLabel}))
      .toHaveAttribute("id", "calendar-view")
    await expect.element(getRadio("Day")).toHaveAttribute("id", "day-radio")

    await getItemText("Day").click()
    await expect.element(getRadio("Day")).toBeChecked()
  })

  test("groups without a name keep independent selections", async () => {
    @Component({
      imports: [SegmentGroupModule],
      template: `
        <fieldset aria-label="Start view" q-segment-group>
          <label q-segment-group-item value="day">Start day</label>
          <label q-segment-group-item value="week">Start week</label>
        </fieldset>
        <fieldset aria-label="End view" q-segment-group>
          <label q-segment-group-item value="day">End day</label>
          <label q-segment-group-item value="week">End week</label>
        </fieldset>
      `,
    })
    class TwoGroupsComponent {}

    await render(TwoGroupsComponent)

    await getItemText("Start day").click()
    await getItemText("End week").click()

    await expect.element(getRadio("Start day")).toBeChecked()
    await expect.element(getRadio("Start week")).not.toBeChecked()
    await expect.element(getRadio("End day")).not.toBeChecked()
    await expect.element(getRadio("End week")).toBeChecked()
  })

  test("defaultValue is ignored when a form control is bound", async () => {
    @Component({
      imports: [ReactiveFormsModule, SegmentGroupModule],
      template: `
        <fieldset
          aria-label="Calendar view"
          defaultValue="day"
          q-segment-group
          [formControl]="formControl"
        >
          @for (item of items; track item.value) {
            <label q-segment-group-item [value]="item.value">
              {{ item.text }}
            </label>
          }
        </fieldset>
      `,
    })
    class DefaultValueWithFormControlComponent {
      protected readonly items = items
      readonly formControl = new FormControl<string | null>("month")
    }

    await render(DefaultValueWithFormControlComponent)

    await expectOnlyChecked("month")
  })

  test("toggling the disabled input disables and re-enables the group", async () => {
    @Component({
      imports: [SegmentGroupModule],
      template: `
        <fieldset
          aria-label="Calendar view"
          defaultValue="week"
          q-segment-group
          [disabled]="disabled()"
        >
          @for (item of items; track item.value) {
            <label q-segment-group-item [value]="item.value">
              {{ item.text }}
            </label>
          }
        </fieldset>
        <button type="button" (click)="disabled.set(!disabled())">
          Toggle disabled
        </button>
      `,
    })
    class ToggleDisabledComponent {
      protected readonly items = items
      readonly disabled = signal(false)
    }

    await render(ToggleDisabledComponent)

    const toggle = page.getByRole("button", {name: "Toggle disabled"})

    await toggle.click()
    for (const item of items) {
      await expect.element(getRadio(item.text)).toBeDisabled()
    }
    await getItemText("Month").click({force: true})
    await expectOnlyChecked("week")

    await toggle.click()
    for (const item of items) {
      await expect.element(getRadio(item.text)).not.toBeDisabled()
    }
    await getItemText("Month").click()
    await expectOnlyChecked("month")
  })

  /**
   * A disabled ancestor fieldset already disables the native radios, so the
   * group's own disabled state is read through the public context API.
   */
  test("a disabled ancestor fieldset disables the group", async () => {
    @Component({
      imports: [SegmentGroupModule],
      template: `
        <fieldset [disabled]="ancestorDisabled()">
          <fieldset
            aria-label="Calendar view"
            defaultValue="week"
            q-segment-group
          >
            @for (item of items; track item.value) {
              <label q-segment-group-item [value]="item.value">
                {{ item.text }}
              </label>
            }
            <ng-container *segmentGroupContext="let segmentGroupApi">
              <output>
                day disabled:
                {{ segmentGroupApi.getItemState({value: "day"}).disabled }}
              </output>
            </ng-container>
          </fieldset>
        </fieldset>
        <button
          type="button"
          (click)="ancestorDisabled.set(!ancestorDisabled())"
        >
          Toggle ancestor
        </button>
      `,
    })
    class AncestorFieldsetComponent {
      protected readonly items = items
      readonly ancestorDisabled = signal(true)
    }

    await render(AncestorFieldsetComponent)

    const status = page.getByRole("status")
    await expect.element(status).toHaveTextContent("day disabled: true")
    for (const item of items) {
      await expect.element(getRadio(item.text)).toBeDisabled()
    }
    await getItemText("Month").click({force: true})
    await expectOnlyChecked("week")

    await page.getByRole("button", {name: "Toggle ancestor"}).click()
    await expect.element(status).toHaveTextContent("day disabled: false")
    await getItemText("Month").click()
    await expectOnlyChecked("month")

    await page.getByRole("button", {name: "Toggle ancestor"}).click()
    await expect.element(status).toHaveTextContent("day disabled: true")
  })
})
