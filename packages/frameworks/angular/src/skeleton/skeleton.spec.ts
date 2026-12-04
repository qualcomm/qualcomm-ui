// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Component, signal} from "@angular/core"
import {render} from "@testing-library/angular"
import {describe, expect, test} from "vitest"
import {page} from "vitest/browser"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

/**
 * Skeleton parts have no role or accessible name, so they are located by test id.
 * Text and row parts render one bar per direct child.
 */
function bars(testId: string): Element[] {
  return Array.from(page.getByTestId(testId).element().children)
}

describe("Skeleton", () => {
  describe("text", () => {
    test("renders three lines by default", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <div data-test-id="text" q-skeleton-text></div>
        `,
      })
      class TestComponent {}

      await render(TestComponent)

      await expect.poll(() => bars("text")).toHaveLength(3)
    })

    test("renders the number of lines set by a static attribute", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <div data-test-id="text" lines="5" q-skeleton-text></div>
        `,
      })
      class TestComponent {}

      await render(TestComponent)

      await expect.poll(() => bars("text")).toHaveLength(5)
    })

    test("re-renders the lines when the bound value changes", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button" (click)="lines.set(5)">More lines</button>
          <button type="button" (click)="lines.set(1)">Fewer lines</button>
          <div data-test-id="text" q-skeleton-text [lines]="lines()"></div>
        `,
      })
      class TestComponent {
        readonly lines = signal(2)
      }

      await render(TestComponent)
      await expect.poll(() => bars("text")).toHaveLength(2)

      await page.getByRole("button", {name: "More lines"}).click()
      await expect.poll(() => bars("text")).toHaveLength(5)

      await page.getByRole("button", {name: "Fewer lines"}).click()
      await expect.poll(() => bars("text")).toHaveLength(1)
    })

    test("falls back to three lines when bound to undefined", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <div data-test-id="text" q-skeleton-text [lines]="lines"></div>
        `,
      })
      class TestComponent {
        readonly lines: number | undefined = undefined
      }

      await render(TestComponent)

      await expect.poll(() => bars("text")).toHaveLength(3)
    })
  })

  describe("row", () => {
    test("renders four columns by default", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <div data-test-id="row" q-skeleton-row></div>
        `,
      })
      class TestComponent {}

      await render(TestComponent)

      await expect.poll(() => bars("row")).toHaveLength(4)
    })

    test("renders the number of columns set by a static attribute", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <div columns="2" data-test-id="row" q-skeleton-row></div>
        `,
      })
      class TestComponent {}

      await render(TestComponent)

      await expect.poll(() => bars("row")).toHaveLength(2)
    })

    test("re-renders the columns when the bound value changes", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button" (click)="columns.set(6)">More columns</button>
          <button type="button" (click)="columns.set(1)">Fewer columns</button>
          <div data-test-id="row" q-skeleton-row [columns]="columns()"></div>
        `,
      })
      class TestComponent {
        readonly columns = signal(3)
      }

      await render(TestComponent)
      await expect.poll(() => bars("row")).toHaveLength(3)

      await page.getByRole("button", {name: "More columns"}).click()
      await expect.poll(() => bars("row")).toHaveLength(6)

      await page.getByRole("button", {name: "Fewer columns"}).click()
      await expect.poll(() => bars("row")).toHaveLength(1)
    })
  })

  test("keeps host classes and attributes on every part", async () => {
    @Component({
      imports: [SkeletonModule],
      template: `
        <div
          class="avatar"
          data-test-id="circle"
          id="avatar-placeholder"
          q-skeleton-circle
        ></div>
        <div
          class="title"
          data-test-id="bar"
          id="title-placeholder"
          q-skeleton-bar
        ></div>
        <div
          class="body"
          data-test-id="text"
          id="body-placeholder"
          lines="2"
          q-skeleton-text
        ></div>
        <div
          class="meta"
          columns="3"
          data-test-id="row"
          id="meta-placeholder"
          q-skeleton-row
        ></div>
      `,
    })
    class TestComponent {}

    await render(TestComponent)

    const parts = [
      {className: "avatar", id: "avatar-placeholder", testId: "circle"},
      {className: "title", id: "title-placeholder", testId: "bar"},
      {className: "body", id: "body-placeholder", testId: "text"},
      {className: "meta", id: "meta-placeholder", testId: "row"},
    ]
    for (const {className, id, testId} of parts) {
      const part = page.getByTestId(testId)
      await expect.element(part).toHaveClass(className)
      await expect.element(part).toHaveAttribute("id", id)
    }
  })
})
