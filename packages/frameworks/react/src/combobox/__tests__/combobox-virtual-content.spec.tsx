import {useState} from "react"

import {describe, expect, test} from "vitest"
import {render} from "vitest-browser-react"
import {page, userEvent} from "vitest/browser"

import {comboboxCollection} from "@qualcomm-ui/core/combobox"
import {useAsyncListCollection} from "@qualcomm-ui/react-core/collection"
import {Portal} from "@qualcomm-ui/react-core/portal"
import {Combobox} from "@qualcomm-ui/react/combobox"

import {type MultiComponentTestCase, runTests} from "~test-utils/runner"

const stringCollection = comboboxCollection({
  items: ["Option 1", "Option 2", "Option 3"],
})

const highlightCollection = comboboxCollection({
  items: ["Delta", "Zeta", "Eta"],
})

interface Person {
  id: string
  name: string
  role: string
}

const peopleCollection = comboboxCollection<Person>({
  itemLabel: (item) => item.name,
  items: [
    {id: "ada", name: "Ada Lovelace", role: "Mathematician"},
    {id: "grace", name: "Grace Hopper", role: "Computer Scientist"},
    {id: "katherine", name: "Katherine Johnson", role: "Engineer"},
  ],
  itemValue: (item) => item.id,
})

const longCollection = comboboxCollection({
  items: Array.from({length: 200}, (_, i) => `Item ${i + 1}`),
})

const queryCollection = comboboxCollection({
  items: ["Alpha", "Abacus", "Beta"],
})

function openList() {
  return page.getByRole("button", {name: /toggle suggestions/i}).click()
}

function renderCompositeVirtualCombobox() {
  return (
    <Combobox.Root collection={stringCollection}>
      <Combobox.Label>Label</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input />
        <Combobox.Trigger />
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner>
          <Combobox.VirtualContent>
            <Combobox.Empty>No results</Combobox.Empty>
          </Combobox.VirtualContent>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  )
}

function renderCustomItem({item, ...itemProps}: any) {
  const person = item as Person

  return (
    <Combobox.Item item={person} {...itemProps}>
      <div>
        <Combobox.ItemText>{person.name}</Combobox.ItemText>
        <span>{person.role}</span>
      </div>
      <Combobox.ItemIndicator />
    </Combobox.Item>
  )
}

function markedText(option: {element(): Element}): string {
  return Array.from(option.element().querySelectorAll("mark"))
    .map((mark) => mark.textContent)
    .join("")
}

const tests: MultiComponentTestCase[] = [
  {
    composite() {
      return renderCompositeVirtualCombobox()
    },
    simple() {
      return <Combobox collection={stringCollection} label="Label" virtual />
    },
    testCase: (getComponent) => {
      test("renders virtual options and selects an option", async () => {
        await render(getComponent())

        await page.getByRole("button", {name: /toggle suggestions/i}).click()

        await expect.element(page.getByRole("listbox")).toBeVisible()
        await expect
          .element(page.getByRole("option", {name: "Option 2"}))
          .toBeVisible()

        await page.getByRole("option", {name: "Option 2"}).click()

        await expect.element(page.getByRole("listbox")).not.toBeInTheDocument()
        await expect
          .element(page.getByRole("combobox", {name: /label/i}))
          .toHaveValue("Option 2")
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root collection={peopleCollection}>
          <Combobox.Label>People</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.VirtualContent renderItem={renderCustomItem}>
                <Combobox.Empty>No people found</Combobox.Empty>
              </Combobox.VirtualContent>
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return (
        <Combobox
          collection={peopleCollection}
          label="People"
          renderItem={renderCustomItem}
          virtual
        />
      )
    },
    testCase: (getComponent) => {
      test("renders custom virtual options and selects by item value", async () => {
        await render(getComponent())

        await page.getByRole("button", {name: /toggle suggestions/i}).click()

        await expect
          .element(page.getByRole("option", {name: /Grace Hopper/}))
          .toBeVisible()
        await expect.element(page.getByText("Computer Scientist")).toBeVisible()

        await page.getByRole("option", {name: /Grace Hopper/}).click()

        await expect
          .element(page.getByRole("combobox", {name: /people/i}))
          .toHaveValue("Grace Hopper")
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root
          collection={highlightCollection}
          defaultInputValue="ta"
          defaultOpen
        >
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.VirtualContent highlightMatchingText>
                <Combobox.Empty>No results</Combobox.Empty>
              </Combobox.VirtualContent>
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return (
        <Combobox
          collection={highlightCollection}
          defaultInputValue="ta"
          defaultOpen
          highlightMatchingText
          label="Label"
          virtual
        />
      )
    },
    testCase: (getComponent) => {
      test("highlights matching text inside virtual options", async () => {
        await render(getComponent())

        const option = page.getByRole("option", {name: "Delta"})
        await expect.element(option).toBeVisible()
        await expect.element(option).toHaveTextContent("Delta")
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root collection={stringCollection} defaultOpen>
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.VirtualContent
                virtualOptions={{rangeExtractor: () => [1]}}
              />
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    testCase: (getComponent) => {
      test("forwards virtualizer options to choose rendered options", async () => {
        await render(getComponent())

        await expect
          .element(page.getByRole("option", {name: "Option 2"}))
          .toBeVisible()
        await expect
          .element(page.getByRole("option", {name: "Option 1"}))
          .not.toBeInTheDocument()
        await expect
          .element(page.getByRole("option", {name: "Option 3"}))
          .not.toBeInTheDocument()
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root collection={stringCollection}>
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.VirtualContent />
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return <Combobox collection={stringCollection} label="Label" virtual />
    },
    testCase: (getComponent) => {
      test("moves the highlight between rows with the arrow keys", async () => {
        await render(getComponent())
        await openList()

        await userEvent.keyboard("{ArrowDown}")
        await userEvent.keyboard("{ArrowDown}")

        await expect
          .element(page.getByRole("option", {name: "Option 2"}))
          .toHaveAttribute("data-highlighted")
        await expect
          .element(page.getByRole("option", {name: "Option 1"}))
          .not.toHaveAttribute("data-highlighted")
      })

      test("updates the selected row after the selection changes", async () => {
        await render(getComponent())

        await openList()
        await page.getByRole("option", {name: "Option 1"}).click()
        await openList()
        await expect
          .element(page.getByRole("option", {name: "Option 1"}))
          .toHaveAttribute("aria-selected", "true")

        await page.getByRole("option", {name: "Option 2"}).click()
        await openList()
        await expect
          .element(page.getByRole("option", {name: "Option 2"}))
          .toHaveAttribute("aria-selected", "true")
        await expect
          .element(page.getByRole("option", {name: "Option 1"}))
          .not.toHaveAttribute("aria-selected", "true")
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root collection={peopleCollection}>
          <Combobox.Label>People</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.VirtualContent renderItem={renderCustomItem} />
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return (
        <Combobox
          collection={peopleCollection}
          label="People"
          renderItem={renderCustomItem}
          virtual
        />
      )
    },
    testCase: (getComponent) => {
      test("moves the highlight between rows rendered with renderItem", async () => {
        await render(getComponent())
        await openList()

        await userEvent.keyboard("{ArrowDown}")
        await userEvent.keyboard("{ArrowDown}")

        await expect
          .element(page.getByRole("option", {name: /Grace Hopper/}))
          .toHaveAttribute("data-highlighted")
        await expect
          .element(page.getByRole("option", {name: /Ada Lovelace/}))
          .not.toHaveAttribute("data-highlighted")
      })

      test("updates the selected row rendered with renderItem after the selection changes", async () => {
        await render(getComponent())

        await openList()
        await page.getByRole("option", {name: /Ada Lovelace/}).click()
        await openList()
        await expect
          .element(page.getByRole("option", {name: /Ada Lovelace/}))
          .toHaveAttribute("aria-selected", "true")

        await page.getByRole("option", {name: /Grace Hopper/}).click()
        await openList()
        await expect
          .element(page.getByRole("option", {name: /Grace Hopper/}))
          .toHaveAttribute("aria-selected", "true")
        await expect
          .element(page.getByRole("option", {name: /Ada Lovelace/}))
          .not.toHaveAttribute("aria-selected", "true")
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root collection={queryCollection} defaultOpen>
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.VirtualContent highlightMatchingText />
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return (
        <Combobox
          collection={queryCollection}
          defaultOpen
          highlightMatchingText
          label="Label"
          virtual
        />
      )
    },
    testCase: (getComponent) => {
      test("updates the highlighted match as the query changes", async () => {
        await render(getComponent())

        await userEvent.type(page.getByRole("combobox", {name: /label/i}), "a")
        const alpha = page.getByRole("option", {name: "Alpha"})
        await expect.poll(() => markedText(alpha)).toBe("A")

        await userEvent.keyboard("b")
        const abacus = page.getByRole("option", {name: "Abacus"})
        await expect.poll(() => markedText(abacus)).toBe("Ab")
      })
    },
  },
  {
    composite() {
      return (
        <Combobox.Root collection={longCollection} defaultOpen>
          <Combobox.Label>Label</Combobox.Label>
          <Combobox.Control>
            <Combobox.Input />
            <Combobox.Trigger />
          </Combobox.Control>
          <Portal>
            <Combobox.Positioner>
              <Combobox.VirtualContent />
            </Combobox.Positioner>
          </Portal>
        </Combobox.Root>
      )
    },
    simple() {
      return (
        <Combobox
          collection={longCollection}
          defaultOpen
          label="Label"
          virtual
        />
      )
    },
    testCase: (getComponent) => {
      test("renders the rows for the scrolled position", async () => {
        await render(getComponent())

        await expect
          .element(page.getByRole("option", {exact: true, name: "Item 1"}))
          .toBeVisible()
        await expect
          .element(page.getByRole("option", {exact: true, name: "Item 150"}))
          .not.toBeInTheDocument()

        const positioner = document.querySelector<HTMLElement>(
          `[data-combobox-part="positioner"]`,
        )!
        positioner.scrollTop = 150 * 40

        await expect
          .element(page.getByRole("option", {exact: true, name: "Item 155"}))
          .toBeInTheDocument()
        await expect
          .element(page.getByRole("option", {exact: true, name: "Item 1"}))
          .not.toBeInTheDocument()
      })
      test("after scrolling, the row at that position is at the top of the list", async () => {
        await render(getComponent())

        const positioner = document.querySelector<HTMLElement>(
          `[data-combobox-part="positioner"]`,
        )!
        await expect
          .element(page.getByRole("option", {exact: true, name: "Item 1"}))
          .toBeVisible()
        positioner.scrollTop = 150 * 40

        const row = page.getByRole("option", {exact: true, name: "Item 151"})
        await expect
          .poll(() => {
            const rowTop = row.element().getBoundingClientRect().top
            const viewportTop =
              positioner.getBoundingClientRect().top + positioner.clientTop
            return Math.abs(rowTop - viewportTop) <= 1
          })
          .toBe(true)
        await expect.element(row).toBeVisible()
      })
    },
  },
]

function FilteredCombobox() {
  const [inputValue, setInputValue] = useState("")
  const {collection} = useAsyncListCollection<string>({
    filter: (itemText, filterText) =>
      itemText.toLowerCase().includes(filterText.toLowerCase()),
    filterText: inputValue,
    items: ["Alpha", "Beta", "Gamma"],
  })
  return (
    <Combobox
      collection={collection}
      defaultOpen
      inputValue={inputValue}
      label="Label"
      onInputValueChange={(details) => setInputValue(details.inputValue)}
      virtual
    />
  )
}

function SlowResetCombobox() {
  return (
    <Combobox
      collection={longCollection}
      contentProps={{virtualOptions: {isScrollingResetDelay: 10_000}}}
      defaultOpen
      label="Label"
      virtual
    />
  )
}

describe("Combobox - Virtual Content", () => {
  runTests(tests)

  test("keeps rows aligned with small scroll steps inside one row", async () => {
    await render(<SlowResetCombobox />)

    const first = page.getByRole("option", {exact: true, name: "Item 1"})
    await expect.element(first).toBeVisible()
    const positioner = first
      .element()
      .closest<HTMLElement>(`[data-combobox-part="positioner"]`)!
    const offsetFromViewport = () =>
      first.element().getBoundingClientRect().top -
      positioner.getBoundingClientRect().top -
      positioner.clientTop

    positioner.scrollTop = 10
    await expect.poll(offsetFromViewport).toBeCloseTo(-10, 0)
    positioner.scrollTop = 25
    await expect.poll(offsetFromViewport).toBeCloseTo(-25, 0)
  })

  test("moves a row to its new position when filtering reorders the list", async () => {
    await render(<FilteredCombobox />)

    const gamma = page.getByRole("option", {name: "Gamma"})
    const offsetInList = () => {
      const listTop = page
        .getByRole("listbox")
        .element()
        .getBoundingClientRect().top
      return gamma.element().getBoundingClientRect().top - listTop
    }
    await expect.element(gamma).toBeVisible()
    const offsetBefore = offsetInList()

    await userEvent.type(page.getByRole("combobox", {name: "Label"}), "ga")

    await expect
      .element(page.getByRole("option", {name: "Alpha"}))
      .not.toBeInTheDocument()
    await expect.poll(offsetInList).toBeLessThan(offsetBefore)
  })
})
