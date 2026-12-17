// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Component, signal} from "@angular/core"
import {render} from "@testing-library/angular"
import {describe, expect, test} from "vitest"
import {page, userEvent} from "vitest/browser"

import {SkeletonModule} from "@qualcomm-ui/angular/skeleton"

/**
 * Skeleton parts have no role or accessible name, so they are located by test id.
 * The text part renders one block per direct child.
 */
function blocks(testId: string): Element[] {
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

      await expect.poll(() => blocks("text")).toHaveLength(3)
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

      await expect.poll(() => blocks("text")).toHaveLength(5)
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
      await expect.poll(() => blocks("text")).toHaveLength(2)

      await page.getByRole("button", {name: "More lines"}).click()
      await expect.poll(() => blocks("text")).toHaveLength(5)

      await page.getByRole("button", {name: "Fewer lines"}).click()
      await expect.poll(() => blocks("text")).toHaveLength(1)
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

      await expect.poll(() => blocks("text")).toHaveLength(3)
    })
  })

  describe("overlay", () => {
    /**
     * Each overlay test wraps a "Save" counter button between "Before" and
     * "After" buttons, so tabbing from "Before" either skips the wrapped content
     * or lands on it.
     */
    async function expectContentBlocked() {
      await expect
        .element(page.getByRole("button", {name: "Save"}))
        .not.toBeInTheDocument()

      await expectContentIgnoresInput()
    }

    /**
     * The click is forced to skip Playwright's actionability checks, which
     * reject hidden content. It still dispatches a real pointer click at the
     * content's position. The click count is asserted last, after the focus
     * round trips, so a click that did land has been rendered by then.
     */
    async function expectContentIgnoresInput() {
      await page.getByText("Save").click({force: true})

      await page.getByRole("button", {name: "Before"}).click()
      await userEvent.tab()
      await expect
        .element(page.getByRole("button", {name: "After"}))
        .toHaveFocus()

      await expect
        .element(page.getByRole("status"))
        .toHaveTextContent("Clicks: 0")
    }

    async function expectContentInteractive() {
      await page.getByRole("button", {name: "Before"}).click()
      await userEvent.tab()
      await expect
        .element(page.getByRole("button", {name: "Save"}))
        .toHaveFocus()

      await page.getByRole("button", {name: "Save"}).click()
      await expect
        .element(page.getByRole("status"))
        .toHaveTextContent("Clicks: 1")
    }

    test("blocks the content while loading by default", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div q-skeleton-overlay>
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      await expectContentBlocked()
    })

    test("blocks the content with a static loading attribute", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div loading q-skeleton-overlay>
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      await expectContentBlocked()
    })

    test("blocks the content when loading is bound to true", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div q-skeleton-overlay [loading]="true">
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      await expectContentBlocked()
    })

    test("blocks content that forces itself visible while loading", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div q-skeleton-overlay>
            <button
              style="visibility: visible"
              type="button"
              (click)="clicks.set(clicks() + 1)"
            >
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      /**
       * vitest's role queries don't account for `inert`, so the visible button
       * still matches by role here even though browsers drop inert content from
       * the accessibility tree. Only the focus and pointer checks apply.
       */
      await expectContentIgnoresInput()
    })

    test("blocks the content while loading with the text variant", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div q-skeleton-overlay variant="text">
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      /**
       * The text variant keeps the wrapped element visible so it can draw the
       * lines, so as above, only the focus and pointer checks apply.
       */
      await expectContentIgnoresInput()
    })

    test("leaves the content interactive with the text variant when loading is bound to false", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div q-skeleton-overlay variant="text" [loading]="false">
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      await expectContentInteractive()
    })

    test("leaves the content interactive when loading is bound to false", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div q-skeleton-overlay [loading]="false">
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      await expectContentInteractive()
    })

    test("leaves the content interactive with a static loading attribute of false", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div loading="false" q-skeleton-overlay>
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
      }

      await render(TestComponent)

      await expectContentInteractive()
    })

    test("unblocks the same content without replacing it when loading finishes", async () => {
      @Component({
        imports: [SkeletonModule],
        template: `
          <button type="button">Before</button>
          <div q-skeleton-overlay [loading]="loading()">
            <button type="button" (click)="clicks.set(clicks() + 1)">
              Save
            </button>
          </div>
          <button type="button">After</button>
          <output>Clicks: {{ clicks() }}</output>
          <button type="button" (click)="loading.set(false)">
            Finish loading
          </button>
        `,
      })
      class TestComponent {
        readonly clicks = signal(0)
        readonly loading = signal(true)
      }

      await render(TestComponent)
      await expectContentBlocked()
      const contentWhileLoading = page.getByText("Save").element()

      await page.getByRole("button", {name: "Finish loading"}).click()

      await expectContentInteractive()
      expect(page.getByRole("button", {name: "Save"}).element()).toBe(
        contentWhileLoading,
      )
    })

    describe("provider", () => {
      test("blocks the content when the provider's loading is bound to true", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="true">
              <div q-skeleton-overlay>
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentBlocked()
      })

      test("leaves the content interactive when the provider's loading is bound to false", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="false">
              <div q-skeleton-overlay>
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentInteractive()
      })

      test("leaves the content interactive when the provider has a static loading attribute of false", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div loading="false" q-skeleton-overlay-provider>
              <div q-skeleton-overlay>
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentInteractive()
      })

      test("unblocks the content when the provider's loading finishes", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="loading()">
              <div q-skeleton-overlay>
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
            <button type="button" (click)="loading.set(false)">
              Finish loading
            </button>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
          readonly loading = signal(true)
        }

        await render(TestComponent)
        await expectContentBlocked()

        await page.getByRole("button", {name: "Finish loading"}).click()

        await expectContentInteractive()
      })

      test("blocks the content when the provider has no loading input", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider>
              <div q-skeleton-overlay>
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentBlocked()
      })

      test("leaves the content interactive when the overlay sets loading to false inside a loading provider", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="true">
              <div q-skeleton-overlay [loading]="false">
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentInteractive()
      })

      test("blocks the content when the overlay sets loading to true inside a provider that isn't loading", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="false">
              <div q-skeleton-overlay [loading]="true">
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentBlocked()
      })

      test("follows the nearest provider when a provider that isn't loading is nested in a loading one", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="true">
              <div q-skeleton-overlay-provider [loading]="false">
                <div q-skeleton-overlay>
                  <button type="button" (click)="clicks.set(clicks() + 1)">
                    Save
                  </button>
                </div>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentInteractive()
      })

      test("follows the nearest provider when a loading provider is nested in one that isn't loading", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="false">
              <div q-skeleton-overlay-provider [loading]="true">
                <div q-skeleton-overlay>
                  <button type="button" (click)="clicks.set(clicks() + 1)">
                    Save
                  </button>
                </div>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentBlocked()
      })

      test("follows the outer provider when a nested provider has no loading input", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <div q-skeleton-overlay-provider [loading]="false">
              <div q-skeleton-overlay-provider>
                <div q-skeleton-overlay>
                  <button type="button" (click)="clicks.set(clicks() + 1)">
                    Save
                  </button>
                </div>
              </div>
            </div>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
        }

        await render(TestComponent)

        await expectContentInteractive()
      })

      test("unblocks the content when the loading of a provider on an ng-container finishes", async () => {
        @Component({
          imports: [SkeletonModule],
          template: `
            <button type="button">Before</button>
            <ng-container q-skeleton-overlay-provider [loading]="loading()">
              <div q-skeleton-overlay>
                <button type="button" (click)="clicks.set(clicks() + 1)">
                  Save
                </button>
              </div>
            </ng-container>
            <button type="button">After</button>
            <output>Clicks: {{ clicks() }}</output>
            <button type="button" (click)="loading.set(false)">
              Finish loading
            </button>
          `,
        })
        class TestComponent {
          readonly clicks = signal(0)
          readonly loading = signal(true)
        }

        await render(TestComponent)
        await expectContentBlocked()

        await page.getByRole("button", {name: "Finish loading"}).click()

        await expectContentInteractive()
      })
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
          data-test-id="block"
          id="title-placeholder"
          q-skeleton-block
        ></div>
        <div
          class="body"
          data-test-id="text"
          id="body-placeholder"
          lines="2"
          q-skeleton-text
        ></div>
      `,
    })
    class TestComponent {}

    await render(TestComponent)

    const parts = [
      {className: "avatar", id: "avatar-placeholder", testId: "circle"},
      {className: "title", id: "title-placeholder", testId: "block"},
      {className: "body", id: "body-placeholder", testId: "text"},
    ]
    for (const {className, id, testId} of parts) {
      const part = page.getByTestId(testId)
      await expect.element(part).toHaveClass(className)
      await expect.element(part).toHaveAttribute("id", id)
    }
  })
})
