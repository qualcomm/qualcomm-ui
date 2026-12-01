import {type ReactNode, useState} from "react"

import {describe, expect, test, vi} from "vitest"
import {render} from "vitest-browser-react"
import {page, userEvent} from "vitest/browser"

import {comboboxCollection} from "@qualcomm-ui/core/combobox"
import {Portal} from "@qualcomm-ui/react-core/portal"
import {Combobox, type ComboboxRootProps} from "@qualcomm-ui/react/combobox"

import {type MultiComponentTestCase, runTests} from "~test-utils/runner"

const stringCollection = comboboxCollection({
  items: ["Option 1", "Option 2", "Option 3"],
})

const tests: MultiComponentTestCase[] = [
  {
    composite() {
      return (
        <Combobox.Root
          collection={stringCollection}
          defaultValue={["Option 2"]}
        >
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.Content>
                <Combobox.Items />
              </Combobox.Content>
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return (
        <Combobox
          collection={stringCollection}
          defaultValue={["Option 2"]}
          label="Label"
        />
      )
    },
    testCase: (getComponent) => {
      test("clear trigger clears selected value", async () => {
        await render(getComponent())

        const input = page.getByRole("combobox", {name: /label/i})
        await expect.element(input).toHaveValue("Option 2")

        const clearButton = page.getByRole("button", {name: /clear value/i})
        await clearButton.click()

        await expect.element(input).toHaveValue("")
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root
          collection={stringCollection}
          defaultValue={["Option 1", "Option 2"]}
          multiple
        >
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.Content>
                <Combobox.Items />
              </Combobox.Content>
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return (
        <Combobox
          collection={stringCollection}
          defaultValue={["Option 1", "Option 2"]}
          label="Label"
          multiple
        />
      )
    },
    testCase: (getComponent) => {
      test("clear trigger clears all values in multiple mode", async () => {
        await render(getComponent())

        const clearButton = page.getByRole("button", {name: /clear value/i})
        await clearButton.click()

        const input = page.getByRole("combobox", {name: /label/i})
        await expect.element(input).toHaveValue("")
      })
    },
  },
]

type Props = Partial<ComboboxRootProps<string>>

function withOutside(element: ReactNode) {
  return (
    <>
      <button type="button">Outside</button>
      {element}
    </>
  )
}

function ControlledCombobox({
  renderCombobox,
  ...props
}: {
  onValueChange: NonNullable<Props["onValueChange"]>
  renderCombobox: (props?: Props) => ReactNode
}) {
  const [value, setValue] = useState(["Option 2"])
  const [inputValue, setInputValue] = useState("Option 2")
  return renderCombobox({
    inputValue,
    onInputValueChange: (details) => setInputValue(details.inputValue),
    onValueChange: (details) => {
      props.onValueChange(details)
      setValue(details.value)
    },
    value,
  })
}

const keyboardTests: MultiComponentTestCase<Props>[] = [
  {
    composite(props?: Props) {
      return (
        <Combobox.Root collection={stringCollection} {...props}>
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.ClearTrigger />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.Content>
                <Combobox.Items />
              </Combobox.Content>
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple(props?: Props) {
      return <Combobox collection={stringCollection} label="Label" {...props} />
    },
    testCase: (getComponent) => {
      const getInput = () => page.getByRole("combobox", {name: /label/i})
      const getClear = () => page.getByRole("button", {name: /clear value/i})

      test("clear trigger is reachable with Tab from the input when a value is selected", async () => {
        await render(getComponent({defaultValue: ["Option 2"]}))

        await getInput().click()
        await expect.element(getInput()).toHaveFocus()
        await userEvent.tab()

        await expect.element(getClear()).toHaveFocus()
      })

      test("Enter on the focused clear trigger clears the value and refocuses the input", async () => {
        await render(getComponent({defaultValue: ["Option 2"]}))

        await getInput().click()
        await userEvent.tab()
        await expect.element(getClear()).toHaveFocus()
        await userEvent.keyboard("{Enter}")

        await expect.element(getInput()).toHaveValue("")
        await expect.element(getInput()).toHaveFocus()
      })

      test("Enter on the clear trigger after closing the open list with Escape clears the value and keeps focus on the input", async () => {
        await render(getComponent({defaultValue: ["Option 2"]}))

        await getInput().click()
        await userEvent.keyboard("{Backspace}")
        await expect.element(getInput()).toHaveValue("Option ")
        await userEvent.tab()
        await expect.element(getClear()).toHaveFocus()
        await userEvent.keyboard("{Escape}")
        await expect.element(getClear()).toHaveFocus()
        await userEvent.keyboard("{Enter}")

        await expect.element(getInput()).toHaveValue("")
        await expect.element(getInput()).toHaveFocus()
        await expect.element(getClear()).not.toBeInTheDocument()
      })

      test("Space on the focused clear trigger clears the value and refocuses the input", async () => {
        await render(getComponent({defaultValue: ["Option 2"]}))

        await getInput().click()
        await userEvent.tab()
        await userEvent.keyboard(" ")

        await expect.element(getInput()).toHaveValue("")
        await expect.element(getInput()).toHaveFocus()
      })

      test("clear trigger is not exposed when there is no value", async () => {
        await render(getComponent())

        await expect.element(getClear()).not.toBeInTheDocument()
      })

      test("emptying the input by typing clears the value", async () => {
        const onValueChange = vi.fn()
        await render(getComponent({defaultValue: ["Option 2"], onValueChange}))

        await getInput().click()
        await userEvent.keyboard(`{End}${"{Backspace}".repeat(8)}`)

        await expect.element(getInput()).toHaveValue("")
        await expect
          .poll(() => onValueChange)
          .toHaveBeenCalledWith(expect.objectContaining({value: []}))
      })

      test("input stays empty after blur when it was emptied by typing", async () => {
        await render(withOutside(getComponent({defaultValue: ["Option 2"]})))

        await getInput().click()
        await userEvent.keyboard(`{End}${"{Backspace}".repeat(8)}`)
        await page.getByText("Outside").click()

        await expect.element(getInput()).not.toHaveFocus()
        await expect.element(getInput()).toHaveValue("")
        await expect.element(getClear()).not.toBeInTheDocument()
      })

      test("partially deleting the input reverts to the selected label on blur", async () => {
        const onValueChange = vi.fn()
        await render(
          withOutside(
            getComponent({defaultValue: ["Option 2"], onValueChange}),
          ),
        )

        await getInput().click()
        await userEvent.keyboard("{Backspace}{Backspace}")
        await expect.element(getInput()).toHaveValue("Option")
        await page.getByText("Outside").click()

        await expect.element(getInput()).not.toHaveFocus()
        await expect.element(getInput()).toHaveValue("Option 2")
        expect(onValueChange).not.toHaveBeenCalled()
      })

      test("emptying the input does not clear the value in multiple mode", async () => {
        const onValueChange = vi.fn()
        await render(
          getComponent({
            defaultValue: ["Option 1", "Option 2"],
            multiple: true,
            onValueChange,
          }),
        )

        await getInput().click()
        await userEvent.keyboard("abc")
        await userEvent.keyboard(`{End}${"{Backspace}".repeat(11)}`)
        await expect.element(getInput()).toHaveValue("")

        expect(onValueChange).not.toHaveBeenCalled()
        await expect.element(getClear()).toBeVisible()
      })

      test("emptying the input does not clear a fully controlled value", async () => {
        const onValueChange = vi.fn()
        await render(
          <ControlledCombobox
            onValueChange={onValueChange}
            renderCombobox={getComponent}
          />,
        )

        await getInput().click()
        await userEvent.keyboard(`{End}${"{Backspace}".repeat(8)}`)
        await expect.element(getInput()).toHaveValue("")

        expect(onValueChange).not.toHaveBeenCalled()
        await expect.element(getClear()).toBeVisible()
      })
    },
  } satisfies MultiComponentTestCase<Props>,
]

describe("Combobox - Clear", () => {
  runTests(tests)
  runTests(keyboardTests)
})
