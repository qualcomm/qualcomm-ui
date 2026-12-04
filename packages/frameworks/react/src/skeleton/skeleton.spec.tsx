import {useEffect} from "react"

import {describe, expect, test, vi} from "vitest"
import {render} from "vitest-browser-react"
import {cdp, type Locator, page, userEvent} from "vitest/browser"

import {Skeleton, type SkeletonOverlayProps} from "@qualcomm-ui/react/skeleton"

/**
 * Text doesn't accept children, so everything it renders inside itself is one
 * of its generated bars. Those bars have no role, name, or forwarded props to
 * query by, so they're read from the container instead.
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
  {name: "Overlay", Part: Skeleton.Overlay},
]

const loadingStates: {name: string; props: SkeletonOverlayProps}[] = [
  {name: "by default", props: {}},
  {name: "when loading is true", props: {loading: true}},
]

interface OverlayWithButtonProps extends SkeletonOverlayProps {
  onSave?: () => void
}

/**
 * Surrounds the overlay with focusable buttons so that tab order shows whether
 * the overlay's content can receive focus.
 */
function OverlayWithButton({onSave, ...props}: OverlayWithButtonProps) {
  return (
    <>
      <button type="button">Before</button>
      <Skeleton.Overlay {...props}>
        <button onClick={onSave} type="button">
          Save
        </button>
      </Skeleton.Overlay>
      <button type="button">After</button>
    </>
  )
}

function MountCounter({onMount}: {onMount: () => void}) {
  useEffect(() => {
    onMount()
  }, [onMount])

  return <p>Quarterly report</p>
}

function getSaveButton() {
  return page.getByRole("button", {name: "Save"})
}

/**
 * The locator engine doesn't treat `inert` as hidden, so `getByRole` still
 * matches inert elements that are visible. Chromium's accessibility tree, which
 * is what assistive technology reads, leaves them out, so it's read over CDP.
 */
async function getAccessibleButtonNames(): Promise<string[]> {
  const session = cdp()
  const {frameTree} = await session.send("Page.getFrameTree")
  const frames = [frameTree]
  for (const frame of frames) {
    frames.push(...(frame.childFrames ?? []))
  }
  const trees = await Promise.all(
    frames.map(({frame}) =>
      session.send("Accessibility.getFullAXTree", {frameId: frame.id}),
    ),
  )
  return trees.flatMap(({nodes}) =>
    nodes
      .filter((node) => !node.ignored && node.role?.value === "button")
      .map((node) => String(node.name?.value)),
  )
}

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

  describe("Overlay", () => {
    test.each(loadingStates)(
      "hides its children from assistive technology $name",
      async ({props}) => {
        await render(<OverlayWithButton {...props} />)

        await expect.element(getSaveButton()).not.toBeInTheDocument()
      },
    )

    test.each(loadingStates)(
      "skips its children in the tab order $name",
      async ({props}) => {
        await render(<OverlayWithButton {...props} />)

        await page.getByRole("button", {name: "Before"}).click()
        await userEvent.tab()

        await expect
          .element(page.getByRole("button", {name: "After"}))
          .toHaveFocus()
      },
    )

    test.each(loadingStates)(
      "ignores clicks on its children $name",
      async ({props}) => {
        const onSave = vi.fn()
        await render(<OverlayWithButton {...props} onSave={onSave} />)

        await page
          .getByRole("button", {includeHidden: true, name: "Save"})
          .click({force: true})

        expect(onSave).not.toHaveBeenCalled()
      },
    )

    test("blocks children that force themselves visible while loading", async () => {
      const onSave = vi.fn()
      await render(
        <>
          <button type="button">Before</button>
          <Skeleton.Overlay>
            <button
              onClick={onSave}
              style={{visibility: "visible"}}
              type="button"
            >
              Save
            </button>
          </Skeleton.Overlay>
          <button type="button">After</button>
        </>,
      )
      // The child overrides the overlay's hidden styling, so only inert keeps
      // it out of reach.
      await expect.element(getSaveButton()).toBeVisible()

      const accessibleButtons = await getAccessibleButtonNames()
      expect(accessibleButtons).toContain("Before")
      expect(accessibleButtons).not.toContain("Save")

      await page.getByRole("button", {name: "Before"}).click()
      await userEvent.tab()
      await expect
        .element(page.getByRole("button", {name: "After"}))
        .toHaveFocus()

      await getSaveButton().click({force: true})
      expect(onSave).not.toHaveBeenCalled()
    })

    test("exposes its children to assistive technology when loading is false", async () => {
      await render(<OverlayWithButton loading={false} />)

      await expect.element(getSaveButton()).toBeVisible()
    })

    test("includes its children in the tab order when loading is false", async () => {
      await render(<OverlayWithButton loading={false} />)

      await page.getByRole("button", {name: "Before"}).click()
      await userEvent.tab()

      await expect.element(getSaveButton()).toHaveFocus()
    })

    test("passes clicks to its children when loading is false", async () => {
      const onSave = vi.fn()
      await render(<OverlayWithButton loading={false} onSave={onSave} />)

      await getSaveButton().click()

      expect(onSave).toHaveBeenCalledOnce()
    })

    test("makes its children interactive when loading switches to false", async () => {
      const onSave = vi.fn()
      const screen = await render(<OverlayWithButton loading onSave={onSave} />)
      await expect.element(getSaveButton()).not.toBeInTheDocument()

      await screen.rerender(
        <OverlayWithButton loading={false} onSave={onSave} />,
      )
      await page.getByRole("button", {name: "Before"}).click()
      await userEvent.tab()
      await expect.element(getSaveButton()).toHaveFocus()
      await getSaveButton().click()

      expect(onSave).toHaveBeenCalledOnce()
    })

    test("keeps its children mounted when loading switches to false", async () => {
      const onMount = vi.fn()
      const screen = await render(
        <Skeleton.Overlay>
          <MountCounter onMount={onMount} />
        </Skeleton.Overlay>,
      )

      await screen.rerender(
        <Skeleton.Overlay loading={false}>
          <MountCounter onMount={onMount} />
        </Skeleton.Overlay>,
      )

      await expect.element(page.getByText("Quarterly report")).toBeVisible()
      expect(onMount).toHaveBeenCalledOnce()
    })

    test("keeps its children's state when loading toggles", async () => {
      const screen = await render(
        <Skeleton.Overlay loading={false}>
          <input aria-label="Title" />
        </Skeleton.Overlay>,
      )
      await page.getByRole("textbox", {name: "Title"}).fill("Draft")

      await screen.rerender(
        <Skeleton.Overlay loading>
          <input aria-label="Title" />
        </Skeleton.Overlay>,
      )
      await screen.rerender(
        <Skeleton.Overlay loading={false}>
          <input aria-label="Title" />
        </Skeleton.Overlay>,
      )

      await expect
        .element(page.getByRole("textbox", {name: "Title"}))
        .toHaveValue("Draft")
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

    test("renders bars inside Text when it uses render", async () => {
      await render(
        <ul>
          <Skeleton.Text render={<li />} />
        </ul>,
      )

      expect(getBars(page.getByRole("listitem")).length).toBeGreaterThan(0)
    })
  })
})
