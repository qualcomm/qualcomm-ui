import {type ComponentPropsWithRef, createRef} from "react"

import {describe, expect, test} from "vitest"
import {render} from "vitest-browser-react"
import {page} from "vitest/browser"

import {Icon, IconOrElement} from "./index"

import "../styles/index.css"
import "@vscode/codicons/dist/codicon.css"

describe("Icon", () => {
  test.each(["element", "function"])(
    "forwards accessible labels, size, and refs to a %s render prop",
    async (kind) => {
      const ref = createRef<HTMLSpanElement>()
      await render(
        <Icon
          ref={ref}
          aria-label="Search"
          icon="search"
          render={
            kind === "element" ? (
              <i role="status" />
            ) : (
              (props: ComponentPropsWithRef<"span">) => (
                <i {...props} role="status" />
              )
            )
          }
          size={24}
        />,
      )
      const icon = page.getByRole("status", {name: "Search"})
      await expect.element(icon).toBeVisible()
      expect(ref.current).toBe(icon.element())
      expect(getComputedStyle(icon.element()).fontSize).toBe("24px")
    },
  )

  test("exposes labeled icons and forwards native props and refs", async () => {
    const ref = createRef<HTMLSpanElement>()
    await render(
      <Icon ref={ref} aria-label="Search" icon="search" title="Search files" />,
    )
    const icon = page.getByRole("img", {name: "Search"})
    await expect.element(icon).toBeVisible()
    await expect.element(icon).toHaveAttribute("title", "Search files")
    expect(ref.current).toBe(icon.element())
  })

  test("hides decorative glyphs from a button's accessible name", async () => {
    await render(
      <button>
        <Icon icon="search" />
        Search files
      </button>,
    )
    await expect
      .element(page.getByRole("button", {exact: true, name: "Search files"}))
      .toBeVisible()
    await expect.element(page.getByRole("img")).not.toBeInTheDocument()
  })

  test("supports labels supplied through aria-labelledby", async () => {
    await render(
      <>
        <span id="status-label">Success</span>
        <Icon aria-labelledby="status-label" icon="check" />
      </>,
    )
    await expect.element(page.getByRole("img", {name: "Success"})).toBeVisible()
  })

  test("uses the default, numeric, and inherited font sizes", async () => {
    await render(
      <div style={{fontSize: 20}}>
        <Icon aria-label="Default" icon="search" />
        <Icon aria-label="Custom" icon="search" size={24} />
        <Icon aria-label="Inherited" icon="search" size="inherit" />
      </div>,
    )
    for (const [name, size] of [
      ["Default", "16px"],
      ["Custom", "24px"],
      ["Inherited", "20px"],
    ]) {
      expect(
        getComputedStyle(page.getByRole("img", {name}).element()).fontSize,
      ).toBe(size)
    }
  })
})

describe("IconOrElement", () => {
  test.each(["element", "function"])(
    "supports a %s render prop for Codicon names and custom elements",
    async (kind) => {
      const iconRender =
        kind === "element" ? (
          <section role="group" />
        ) : (
          (props: ComponentPropsWithRef<"span">) => (
            <section {...props} role="group" />
          )
        )
      const ref = createRef<HTMLSpanElement>()
      await render(
        <>
          <IconOrElement
            aria-label="Folder"
            icon="folder"
            render={iconRender}
          />
          <IconOrElement
            ref={ref}
            aria-label="Custom icons"
            icon={<span aria-label="Custom icon" role="img" />}
            render={iconRender}
          />
        </>,
      )
      await expect
        .element(page.getByRole("group", {name: "Folder"}))
        .toBeVisible()
      const customGroup = page.getByRole("group", {name: "Custom icons"})
      await expect
        .element(customGroup.getByRole("img", {name: "Custom icon"}))
        .toBeInTheDocument()
      expect(ref.current).toBe(customGroup.element())
    },
  )

  test("renders Codicon names and preserves custom element sizing", async () => {
    await render(
      <>
        <IconOrElement aria-label="Folder" icon="folder" size={24} />
        <IconOrElement
          icon={
            <span aria-label="Custom icon" role="img" style={{fontSize: 12}} />
          }
          size={24}
        />
      </>,
    )
    await expect.element(page.getByRole("img", {name: "Folder"})).toBeVisible()
    expect(
      getComputedStyle(page.getByRole("img", {name: "Custom icon"}).element())
        .fontSize,
    ).toBe("12px")
  })
})
