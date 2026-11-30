import {describe, expect, test} from "vitest"
import {renderHook} from "vitest-browser-react"

import {useFilter, type UseFilterProps} from "./use-filter"

describe("useFilter", () => {
  test("returns the same filter across renders with equal inline options", async () => {
    const {rerender, result} = await renderHook(() =>
      useFilter({sensitivity: "base"}),
    )
    const first = result.current

    await rerender()

    expect(result.current).toBe(first)
  })

  test("returns a new filter when an option changes", async () => {
    const {rerender, result} = await renderHook(
      (props?: UseFilterProps) => useFilter(props),
      {initialProps: {sensitivity: "variant"}},
    )
    expect(result.current.contains("Résumé", "resume")).toBe(false)

    await rerender({sensitivity: "base"})

    expect(result.current.contains("Résumé", "resume")).toBe(true)
  })
})
