import {type FormEvent, type ReactNode, useState} from "react"

import {Grid2x2, List} from "lucide-react"
import {describe, expect, test, vi} from "vitest"
import {render} from "vitest-browser-react"
import {page, userEvent} from "vitest/browser"

import {SegmentGroup} from "@qualcomm-ui/react/segment-group"

import {type MultiComponentTestCase, runTests} from "~test-utils/runner"

import {
  CompositeSegmentGroup,
  getItemText,
  getRadio,
  groupLabel,
  items,
  SimpleSegmentGroup,
  type TestSegmentGroupProps,
} from "./test-segment-group"

type FormValues = Record<string, FormDataEntryValue>

function handleSubmit(
  event: FormEvent<HTMLFormElement>,
  onSubmit: (data: FormValues) => void,
) {
  event.preventDefault()
  onSubmit(Object.fromEntries(new FormData(event.currentTarget)))
}

interface ControlledHarnessProps {
  initialValue: string | null
  onValueChange?: (value: string | null) => void
  renderGroup: (props?: TestSegmentGroupProps) => ReactNode
}

function ControlledHarness({
  initialValue,
  onValueChange,
  renderGroup,
}: ControlledHarnessProps) {
  const [value, setValue] = useState<string | null>(initialValue)
  return (
    <>
      {renderGroup({
        onValueChange(nextValue) {
          onValueChange?.(nextValue)
          setValue(nextValue)
        },
        value,
      })}
      {items.map((item) => (
        <button
          key={item.value}
          onClick={() => setValue(item.value)}
          type="button"
        >
          Set {item.value}
        </button>
      ))}
      <button onClick={() => setValue(null)} type="button">
        Clear value
      </button>
    </>
  )
}

const contextControls = (
  <SegmentGroup.Context>
    {(api) => (
      <>
        <span>Current value: {api.value ?? "none"}</span>
        <button onClick={() => api.setValue("month")} type="button">
          Choose last
        </button>
        <button onClick={() => api.clearValue()} type="button">
          Clear selection
        </button>
      </>
    )}
  </SegmentGroup.Context>
)

const variants = {
  composite: (props?: TestSegmentGroupProps) => (
    <CompositeSegmentGroup {...props} />
  ),
  simple: (props?: TestSegmentGroupProps) => <SimpleSegmentGroup {...props} />,
}

/**
 * Matches the `expect.poll` timeout from the vitest config so a missing state
 * change fails on the assertion instead of waiting out the whole test timeout.
 */
const settleTimeout = {timeout: 2500}

async function expectOnlyChecked(text: string | null) {
  for (const item of items) {
    const radio = getRadio(item.text)
    if (item.text === text) {
      await expect.element(radio, settleTimeout).toBeChecked()
    } else {
      await expect.element(radio, settleTimeout).not.toBeChecked()
    }
  }
}

const tests: MultiComponentTestCase<TestSegmentGroupProps>[] = [
  {
    ...variants,
    testCase(component) {
      test(`renders every item unchecked without a default value - ${component.name}`, async () => {
        await render(component())

        await expectOnlyChecked(null)
      })

      test(`checks the defaultValue item on mount - ${component.name}`, async () => {
        await render(component({defaultValue: "week"}))

        await expectOnlyChecked("Week")
      })

      test(`clicking an item checks it and unchecks the previous item - ${component.name}`, async () => {
        await render(component())

        await getItemText("Week").click()
        await expectOnlyChecked("Week")

        await getItemText("Month").click()
        await expectOnlyChecked("Month")
      })

      test(`clicking the checked item keeps it checked without calling onValueChange - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(component({defaultValue: "week", onValueChange}))

        await getItemText("Week").click()

        await expectOnlyChecked("Week")
        expect(onValueChange).not.toHaveBeenCalled()
      })

      test(`calls onValueChange with the newly checked value - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(component({onValueChange}))

        await getItemText("Week").click()
        await expect
          .poll(() => onValueChange)
          .toHaveBeenNthCalledWith(1, "week")

        await getItemText("Day").click()
        await expect.poll(() => onValueChange).toHaveBeenNthCalledWith(2, "day")
        expect(onValueChange).toHaveBeenCalledTimes(2)
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`controlled value updates through onValueChange - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(
          <ControlledHarness
            initialValue="day"
            onValueChange={onValueChange}
            renderGroup={component}
          />,
        )

        await expectOnlyChecked("Day")

        await getItemText("Week").click()
        await expectOnlyChecked("Week")
        expect(onValueChange).toHaveBeenLastCalledWith("week")
      })

      test(`controlled value reflects external updates - ${component.name}`, async () => {
        await render(
          <ControlledHarness initialValue="day" renderGroup={component} />,
        )

        await page.getByRole("button", {name: "Set month"}).click()
        await expectOnlyChecked("Month")

        await page.getByRole("button", {name: "Clear value"}).click()
        await expectOnlyChecked(null)
      })

      test(`controlled value stays on the controlled item when the parent ignores changes - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(component({onValueChange, value: "day"}))

        await getItemText("Week").click()

        await expect.poll(() => onValueChange).toHaveBeenCalledWith("week")
        await expectOnlyChecked("Day")
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`Tab moves focus to the checked item and leaves the group in one step - ${component.name}`, async () => {
        await render(
          <>
            <button type="button">Before</button>
            {component({defaultValue: "week"})}
            <button type="button">After</button>
          </>,
        )

        await userEvent.tab()
        await expect
          .element(page.getByRole("button", {name: "Before"}))
          .toHaveFocus()

        await userEvent.tab()
        await expect.element(getRadio("Week")).toHaveFocus()

        await userEvent.tab()
        await expect
          .element(page.getByRole("button", {name: "After"}))
          .toHaveFocus()

        await userEvent.tab({shift: true})
        await expect.element(getRadio("Week")).toHaveFocus()
      })

      test(`Tab focuses the first item when nothing is checked and Space checks it - ${component.name}`, async () => {
        await render(component())

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()
        await expectOnlyChecked(null)

        await userEvent.keyboard("{Space}")
        await expectOnlyChecked("Day")
      })

      test(`arrow keys check the adjacent item and wrap at both ends - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(component({defaultValue: "day", onValueChange}))

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()

        await userEvent.keyboard("{ArrowRight}")
        await expect.element(getRadio("Week")).toHaveFocus()
        await expectOnlyChecked("Week")
        expect(onValueChange).toHaveBeenLastCalledWith("week")

        await userEvent.keyboard("{ArrowRight}")
        await expectOnlyChecked("Month")

        await userEvent.keyboard("{ArrowRight}")
        await expect.element(getRadio("Day")).toHaveFocus()
        await expectOnlyChecked("Day")

        await userEvent.keyboard("{ArrowLeft}")
        await expect.element(getRadio("Month")).toHaveFocus()
        await expectOnlyChecked("Month")
        expect(onValueChange).toHaveBeenLastCalledWith("month")
      })

      test(`arrow keys skip disabled items - ${component.name}`, async () => {
        await render(
          component({defaultValue: "day", itemProps: {week: {disabled: true}}}),
        )

        await userEvent.tab()
        await userEvent.keyboard("{ArrowRight}")
        await expect.element(getRadio("Month")).toHaveFocus()
        await expectOnlyChecked("Month")

        await userEvent.keyboard("{ArrowLeft}")
        await expect.element(getRadio("Day")).toHaveFocus()
        await expectOnlyChecked("Day")
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`disabled group disables every item and ignores clicks - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(
          component({defaultValue: "day", disabled: true, onValueChange}),
        )

        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeDisabled()
        }

        await getItemText("Week").click({force: true})
        await getItemText("Month").click({force: true})

        await expectOnlyChecked("Day")
        expect(onValueChange).not.toHaveBeenCalled()
      })

      test(`disabled group is skipped by Tab - ${component.name}`, async () => {
        await render(
          <>
            {component({defaultValue: "day", disabled: true})}
            <button type="button">After</button>
          </>,
        )

        await userEvent.tab()
        await expect
          .element(page.getByRole("button", {name: "After"}))
          .toHaveFocus()
      })

      test(`disabled item ignores clicks while the other items stay interactive - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(
          component({itemProps: {week: {disabled: true}}, onValueChange}),
        )

        await expect.element(getRadio("Week")).toBeDisabled()
        await expect.element(getRadio("Day")).not.toBeDisabled()
        await expect.element(getRadio("Month")).not.toBeDisabled()

        await getItemText("Week").click({force: true})
        await expectOnlyChecked(null)
        expect(onValueChange).not.toHaveBeenCalled()

        await getItemText("Month").click()
        await expectOnlyChecked("Month")
        expect(onValueChange).toHaveBeenCalledWith("month")
      })

      test(`items are disabled inside a disabled ancestor fieldset - ${component.name}`, async () => {
        await render(
          <fieldset disabled>{component({defaultValue: "day"})}</fieldset>,
        )

        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeDisabled()
        }

        await getItemText("Week").click({force: true})
        await expectOnlyChecked("Day")
      })

      test(`item state reports disabled inside a disabled ancestor fieldset - ${component.name}`, async () => {
        await render(
          <fieldset disabled>
            {component({
              children: (
                <SegmentGroup.Context>
                  {(api) => (
                    <span>
                      Day disabled:{" "}
                      {`${api.getItemState({value: "day"}).disabled}`}
                    </span>
                  )}
                </SegmentGroup.Context>
              ),
            })}
          </fieldset>,
        )

        await expect
          .element(page.getByText("Day disabled: true"), settleTimeout)
          .toBeVisible()
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`read-only group is marked aria-readonly and ignores clicks - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(
          component({defaultValue: "day", onValueChange, readOnly: true}),
        )

        await expect
          .element(page.getByRole("radiogroup", {name: groupLabel}))
          .toHaveAttribute("aria-readonly", "true")

        await getItemText("Week").click()

        await expectOnlyChecked("Day")
        expect(onValueChange).not.toHaveBeenCalled()
      })

      test(`read-only group stays focusable but arrow keys do not change the value - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(
          component({defaultValue: "day", onValueChange, readOnly: true}),
        )

        await userEvent.tab()
        await expect.element(getRadio("Day")).toHaveFocus()

        await userEvent.keyboard("{ArrowRight}")

        await expectOnlyChecked("Day")
        expect(onValueChange).not.toHaveBeenCalled()
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`submits the checked value under the name prop - ${component.name}`, async () => {
        const onSubmit = vi.fn()
        await render(
          <form onSubmit={(event) => handleSubmit(event, onSubmit)}>
            {component({name: "view"})}
            <button type="submit">Submit</button>
          </form>,
        )

        await page.getByRole("button", {name: "Submit"}).click()
        expect(onSubmit).toHaveBeenNthCalledWith(1, {})

        await getItemText("Week").click()
        await page.getByRole("button", {name: "Submit"}).click()
        expect(onSubmit).toHaveBeenNthCalledWith(2, {view: "week"})
      })

      test(`submits to the form referenced by the form prop - ${component.name}`, async () => {
        const onSubmit = vi.fn()
        await render(
          <>
            <form
              id="external-form"
              onSubmit={(event) => handleSubmit(event, onSubmit)}
            >
              <button type="submit">Submit</button>
            </form>
            {component({
              defaultValue: "month",
              form: "external-form",
              name: "view",
            })}
          </>,
        )

        await page.getByRole("button", {name: "Submit"}).click()
        expect(onSubmit).toHaveBeenCalledWith({view: "month"})
      })

      test(`form reset restores the defaultValue - ${component.name}`, async () => {
        await render(
          <form>
            {component({defaultValue: "day", name: "view"})}
            <button type="reset">Reset</button>
          </form>,
        )

        await getItemText("Month").click()
        await expectOnlyChecked("Month")

        await page.getByRole("button", {name: "Reset"}).click()
        await expectOnlyChecked("Day")
      })

      test(`form reset restores the defaultValue when the group joins a form through the form prop - ${component.name}`, async () => {
        await render(
          <>
            <form id="external-form">
              <button type="reset">Reset</button>
            </form>
            {component({
              defaultValue: "day",
              form: "external-form",
              name: "view",
            })}
          </>,
        )

        await getItemText("Month").click()
        await expectOnlyChecked("Month")

        await page.getByRole("button", {name: "Reset"}).click()
        await expectOnlyChecked("Day")
      })

      test(`required group blocks submission until an item is checked - ${component.name}`, async () => {
        const onSubmit = vi.fn()
        await render(
          <form onSubmit={(event) => handleSubmit(event, onSubmit)}>
            {component({name: "view", required: true})}
            <button type="submit">Submit</button>
          </form>,
        )

        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeRequired()
        }

        await page.getByRole("button", {name: "Submit"}).click()
        expect(onSubmit).not.toHaveBeenCalled()

        await getItemText("Day").click()
        await page.getByRole("button", {name: "Submit"}).click()
        expect(onSubmit).toHaveBeenCalledWith({view: "day"})
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`names the radiogroup from aria-label and each radio from its item text - ${component.name}`, async () => {
        await render(component())

        await expect
          .element(page.getByRole("radiogroup", {name: groupLabel}))
          .toBeVisible()
        for (const item of items) {
          await expect.element(getRadio(item.text)).toBeInTheDocument()
        }
      })
    },
  },
  {
    composite() {
      return (
        <SegmentGroup.Root aria-label="Layout" defaultValue="list">
          <SegmentGroup.ItemRoot icon={List} value="list">
            <SegmentGroup.HiddenInput aria-label="List view" />
          </SegmentGroup.ItemRoot>
          <SegmentGroup.ItemRoot icon={Grid2x2} value="grid">
            <SegmentGroup.ItemText>Grid</SegmentGroup.ItemText>
            <SegmentGroup.HiddenInput />
          </SegmentGroup.ItemRoot>
        </SegmentGroup.Root>
      )
    },
    simple() {
      return (
        <SegmentGroup.Root aria-label="Layout" defaultValue="list">
          <SegmentGroup.Item aria-label="List view" icon={List} value="list" />
          <SegmentGroup.Item icon={Grid2x2} value="grid">
            Grid
          </SegmentGroup.Item>
        </SegmentGroup.Root>
      )
    },
    testCase(component) {
      test(`icon-only item is named by aria-label and icon with text is named by its text - ${component.name}`, async () => {
        await render(component())

        await expect
          .element(page.getByRole("radiogroup", {name: "Layout"}))
          .toBeVisible()
        await expect.element(getRadio("List view")).toBeChecked()
        await expect.element(getRadio("Grid")).not.toBeChecked()

        await userEvent.tab()
        await expect.element(getRadio("List view")).toHaveFocus()
        await userEvent.keyboard("{ArrowRight}")
        await expect.element(getRadio("Grid")).toBeChecked()
        await expect.element(getRadio("List view")).not.toBeChecked()
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`vertical orientation is exposed on the radiogroup - ${component.name}`, async () => {
        await render(component({orientation: "vertical"}))

        await expect
          .element(page.getByRole("radiogroup", {name: groupLabel}))
          .toHaveAttribute("aria-orientation", "vertical")
      })

      test(`horizontal orientation is the default - ${component.name}`, async () => {
        await render(component())

        await expect
          .element(page.getByRole("radiogroup", {name: groupLabel}))
          .toHaveAttribute("aria-orientation", "horizontal")
      })

      test(`up and down arrows move the selection in a vertical group - ${component.name}`, async () => {
        await render(component({defaultValue: "day", orientation: "vertical"}))

        await userEvent.tab()
        await userEvent.keyboard("{ArrowDown}")
        await expect.element(getRadio("Week")).toHaveFocus()
        await expectOnlyChecked("Week")

        await userEvent.keyboard("{ArrowUp}")
        await expectOnlyChecked("Day")

        await userEvent.keyboard("{ArrowUp}")
        await expectOnlyChecked("Month")
      })
    },
  },
  {
    ...variants,
    testCase(component) {
      test(`Context exposes the value and setValue or clearValue change it - ${component.name}`, async () => {
        const onValueChange = vi.fn()
        await render(
          component({
            children: contextControls,
            defaultValue: "day",
            onValueChange,
          }),
        )

        await expect.element(page.getByText("Current value: day")).toBeVisible()

        await getItemText("Week").click()
        await expect
          .element(page.getByText("Current value: week"))
          .toBeVisible()

        await page.getByRole("button", {name: "Choose last"}).click()
        await expect
          .element(page.getByText("Current value: month"))
          .toBeVisible()
        expect(onValueChange).toHaveBeenLastCalledWith("month")

        await page.getByRole("button", {name: "Clear selection"}).click()
        await expect
          .element(page.getByText("Current value: none"))
          .toBeVisible()
        expect(onValueChange).toHaveBeenLastCalledWith(null)
      })

      test(`Context setValue and clearValue update the checked radio - ${component.name}`, async () => {
        await render(
          component({children: contextControls, defaultValue: "day"}),
        )

        await page.getByRole("button", {name: "Choose last"}).click()
        await expectOnlyChecked("Month")

        await page.getByRole("button", {name: "Clear selection"}).click()
        await expectOnlyChecked(null)
      })
    },
  },
]

describe("SegmentGroup", () => {
  runTests(tests)

  test("simple item uses aria-labelledby as the radio name", async () => {
    await render(
      <>
        <span id="agenda-label">Agenda</span>
        <SegmentGroup.Root aria-label="Layout">
          <SegmentGroup.Item
            aria-labelledby="agenda-label"
            icon={List}
            value="agenda"
          />
        </SegmentGroup.Root>
      </>,
    )

    await expect.element(getRadio("Agenda")).toBeInTheDocument()
  })
})
