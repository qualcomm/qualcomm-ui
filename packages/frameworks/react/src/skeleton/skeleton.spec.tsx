import {describe, expect, test} from "vitest"
import {render} from "vitest-browser-react"
import {type Locator, page} from "vitest/browser"

import {Skeleton} from "@qualcomm-ui/react/skeleton"

/**
 * Text and Row don't accept children, so everything they render inside
 * themselves is one of their generated bars. Those bars have no role, name, or
 * forwarded props to query by, so they're read from the container instead.
 */
function getBars(container: Locator): Locator[] {
  return Array.from(container.element().children, (child) =>
    page.elementLocator(child),
  )
}

const parts = [
  {name: "Bar", Part: Skeleton.Bar},
  {name: "Circle", Part: Skeleton.Circle},
  {name: "Text", Part: Skeleton.Text},
  {name: "Row", Part: Skeleton.Row},
]

const barGroups = [
  {name: "Text", Part: Skeleton.Text},
  {name: "Row", Part: Skeleton.Row},
]

describe("Skeleton", () => {
  describe("Text", () => {
    test("renders three bars by default", async () => {
      await render(<Skeleton.Text data-test-id="text" />)

      expect(getBars(page.getByTestId("text"))).toHaveLength(3)
    })

    test("renders one bar per line", async () => {
      await render(<Skeleton.Text data-test-id="text" lines={5} />)

      expect(getBars(page.getByTestId("text"))).toHaveLength(5)
    })

    test("renders no bars when lines is 0", async () => {
      await render(<Skeleton.Text data-test-id="text" lines={0} />)

      expect(getBars(page.getByTestId("text"))).toHaveLength(0)
    })

    test("updates the number of bars when lines changes", async () => {
      const screen = await render(
        <Skeleton.Text data-test-id="text" lines={2} />,
      )
      expect(getBars(page.getByTestId("text"))).toHaveLength(2)

      await screen.rerender(<Skeleton.Text data-test-id="text" lines={6} />)

      expect(getBars(page.getByTestId("text"))).toHaveLength(6)
    })
  })

  describe("Row", () => {
    test("renders four bars by default", async () => {
      await render(<Skeleton.Row data-test-id="row" />)

      expect(getBars(page.getByTestId("row"))).toHaveLength(4)
    })

    test("renders one bar per column", async () => {
      await render(<Skeleton.Row columns={2} data-test-id="row" />)

      expect(getBars(page.getByTestId("row"))).toHaveLength(2)
    })

    test("renders no bars when columns is 0", async () => {
      await render(<Skeleton.Row columns={0} data-test-id="row" />)

      expect(getBars(page.getByTestId("row"))).toHaveLength(0)
    })

    test("updates the number of bars when columns changes", async () => {
      const screen = await render(
        <Skeleton.Row columns={3} data-test-id="row" />,
      )
      expect(getBars(page.getByTestId("row"))).toHaveLength(3)

      await screen.rerender(<Skeleton.Row columns={1} data-test-id="row" />)

      expect(getBars(page.getByTestId("row"))).toHaveLength(1)
    })
  })

  describe("accessibility", () => {
    test("keeps a labelled part in the accessibility tree", async () => {
      await render(
        <Skeleton.Circle aria-label="Avatar placeholder" role="img" />,
      )

      await expect
        .element(page.getByRole("img", {name: "Avatar placeholder"}))
        .toBeInTheDocument()
    })
  })

  describe("props", () => {
    test.each(parts)(
      "forwards className and DOM attributes to $name",
      async ({Part}) => {
        await render(
          <Part
            aria-label="Loading content"
            className="custom-class"
            data-test-id="part"
          />,
        )

        const part = page.getByTestId("part")
        await expect.element(part).toHaveClass("custom-class")
        await expect
          .element(part)
          .toHaveAttribute("aria-label", "Loading content")
      },
    )

    test.each(parts)(
      "renders $name as the element passed to render",
      async ({Part}) => {
        await render(
          <ul>
            <Part render={<li />} />
          </ul>,
        )

        await expect.element(page.getByRole("listitem")).toBeInTheDocument()
      },
    )

    test.each(barGroups)(
      "renders bars inside $name when it uses render",
      async ({Part}) => {
        await render(
          <ul>
            <Part render={<li />} />
          </ul>,
        )

        expect(getBars(page.getByRole("listitem")).length).toBeGreaterThan(0)
      },
    )
  })
})
