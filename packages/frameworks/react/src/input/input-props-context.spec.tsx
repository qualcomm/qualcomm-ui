import {describe, expect, test} from "vitest"
import {render} from "vitest-browser-react"
import {type Locator, page} from "vitest/browser"

import {comboboxCollection} from "@qualcomm-ui/core/combobox"
import {selectCollection} from "@qualcomm-ui/core/select"
import type {QdsInputSize} from "@qualcomm-ui/qds-core/input"
import {Combobox} from "@qualcomm-ui/react/combobox"
import {FileInput} from "@qualcomm-ui/react/file-input"
import {InputPropsContextProvider} from "@qualcomm-ui/react/input"
import {NumberInput} from "@qualcomm-ui/react/number-input"
import {PasswordInput} from "@qualcomm-ui/react/password-input"
import {Select} from "@qualcomm-ui/react/select"
import {TextInput} from "@qualcomm-ui/react/text-input"

import {type MultiComponentTestCase, runTests} from "~test-utils/runner"

interface SizeProps {
  size?: QdsInputSize
}

type SizeRenderers = Required<
  Pick<MultiComponentTestCase<SizeProps>, "composite" | "simple">
>

const fileInputPlaceholder = "Choose a file"

const statusCollection = selectCollection({
  items: ["Active", "Pending", "Suspended"],
})

const countryCollection = comboboxCollection({
  items: ["Canada", "Mexico", "United States"],
})

function getLabelledField(label: string): Locator {
  return page.getByLabelText(label, {exact: true})
}

/**
 * The context size (`lg`) and the explicit size (`sm`) both differ from the
 * input default (`md`), so each assertion only passes when its source wins.
 */
function contextSizeTests(
  getField: () => Locator,
  renderers: SizeRenderers,
): MultiComponentTestCase<SizeProps> {
  return {
    ...renderers,
    testCase(getComponent) {
      test("takes its size from the surrounding input props context", async () => {
        await render(
          <InputPropsContextProvider value={{size: "lg"}}>
            {getComponent()}
          </InputPropsContextProvider>,
        )

        await expect.element(getField()).toHaveAttribute("data-size", "lg")
      })

      test("an explicit size overrides the input props context", async () => {
        await render(
          <InputPropsContextProvider value={{size: "lg"}}>
            {getComponent({size: "sm"})}
          </InputPropsContextProvider>,
        )

        await expect.element(getField()).toHaveAttribute("data-size", "sm")
      })
    },
  }
}

describe("Contextual input size", () => {
  describe("TextInput", () => {
    runTests([
      contextSizeTests(() => getLabelledField("Username"), {
        composite({size} = {}) {
          return (
            <TextInput.Root size={size}>
              <TextInput.Label>Username</TextInput.Label>
              <TextInput.Input />
            </TextInput.Root>
          )
        },
        simple({size} = {}) {
          return <TextInput label="Username" size={size} />
        },
      }),
    ])
  })

  describe("PasswordInput", () => {
    runTests([
      contextSizeTests(() => getLabelledField("Password"), {
        composite({size} = {}) {
          return (
            <PasswordInput.Root size={size}>
              <PasswordInput.Label>Password</PasswordInput.Label>
              <PasswordInput.InputGroup>
                <PasswordInput.Input />
                <PasswordInput.VisibilityTrigger />
              </PasswordInput.InputGroup>
            </PasswordInput.Root>
          )
        },
        simple({size} = {}) {
          return <PasswordInput label="Password" size={size} />
        },
      }),
    ])
  })

  describe("NumberInput", () => {
    runTests([
      contextSizeTests(() => getLabelledField("Quantity"), {
        composite({size} = {}) {
          return (
            <NumberInput.Root size={size}>
              <NumberInput.Label>Quantity</NumberInput.Label>
              <NumberInput.InputGroup>
                <NumberInput.Input />
                <NumberInput.Control />
              </NumberInput.InputGroup>
            </NumberInput.Root>
          )
        },
        simple({size} = {}) {
          return <NumberInput label="Quantity" size={size} />
        },
      }),
    ])
  })

  describe("Select", () => {
    runTests([
      contextSizeTests(
        () => page.getByRole("combobox", {exact: true, name: "Status"}),
        {
          composite({size} = {}) {
            return (
              <Select.Root collection={statusCollection} size={size}>
                <Select.Label>Status</Select.Label>
                <Select.Control>
                  <Select.ValueText />
                  <Select.Indicator />
                </Select.Control>
                <Select.HiddenSelect />
              </Select.Root>
            )
          },
          simple({size} = {}) {
            return (
              <Select
                collection={statusCollection}
                label="Status"
                size={size}
              />
            )
          },
        },
      ),
    ])
  })

  describe("Combobox", () => {
    runTests([
      contextSizeTests(
        () => page.getByRole("combobox", {exact: true, name: "Country"}),
        {
          composite({size} = {}) {
            return (
              <Combobox.Root collection={countryCollection} size={size}>
                <Combobox.Label>Country</Combobox.Label>
                <Combobox.Control>
                  <Combobox.Input />
                  <Combobox.Trigger />
                </Combobox.Control>
              </Combobox.Root>
            )
          },
          simple({size} = {}) {
            return (
              <Combobox
                collection={countryCollection}
                label="Country"
                size={size}
              />
            )
          },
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
      contextSizeTests(() => page.getByText(fileInputPlaceholder), {
        composite({size} = {}) {
          return (
            <FileInput.Root size={size}>
              <FileInput.Label>Attachment</FileInput.Label>
              <FileInput.Control>
                <FileInput.Display placeholder={fileInputPlaceholder} />
                <FileInput.ClearTrigger />
              </FileInput.Control>
              <FileInput.HiddenInput />
            </FileInput.Root>
          )
        },
        simple({size} = {}) {
          return (
            <FileInput
              label="Attachment"
              placeholder={fileInputPlaceholder}
              size={size}
            />
          )
        },
      }),
    ])
  })
})
