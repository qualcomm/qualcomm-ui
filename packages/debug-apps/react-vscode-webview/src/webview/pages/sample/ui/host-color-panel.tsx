import {useEffect, useRef, useState} from "react"

import {hostColorTokens} from "@qualcomm-ui/vscode-core/tokens"

const colorProperties = [
  ["bg", "background-color"],
  ["text", "color"],
  ["border", "border-top-color"],
] as const

type Status = "match" | "unset" | "mismatch"

interface Result {
  mismatches: string[]
  name: string
  status: Status
  value: string
  variable: string
}

const statusLabels: Record<Status, string> = {
  match: "Match",
  mismatch: "Mismatch",
  unset: "Not supplied by this theme",
}

function checkHostColors(container: HTMLElement): Result[] {
  const utilities = colorProperties.map(() => document.createElement("span"))
  const reference = document.createElement("span")
  container.replaceChildren(...utilities, reference)
  const utilityStyles = utilities.map((node) => getComputedStyle(node))
  const referenceStyle = getComputedStyle(reference)

  try {
    return hostColorTokens.map(({name, variable}): Result => {
      const value = referenceStyle.getPropertyValue(variable).trim()
      colorProperties.forEach(([prefix, property], index) => {
        utilities[index].className = `${prefix}-${name}`
        reference.style.setProperty(property, `var(${variable})`)
      })

      const matches = (index: number) => {
        const [, property] = colorProperties[index]
        return (
          utilityStyles[index].getPropertyValue(property) ===
          referenceStyle.getPropertyValue(property)
        )
      }
      const hostMismatches = value
        ? colorProperties.map((_, index) => !matches(index))
        : []

      // Changing just this token exposes missing rules or wrong mappings even
      // when the host omits the token or gives several tokens the same color.
      container.style.setProperty(variable, "rgb(19, 123, 211)")
      const mismatches = colorProperties.flatMap(([prefix], index) =>
        hostMismatches[index] || !matches(index) ? [`${prefix}-${name}`] : [],
      )
      container.style.removeProperty(variable)

      return {
        mismatches,
        name,
        status: mismatches.length ? "mismatch" : value ? "match" : "unset",
        value,
        variable,
      }
    })
  } finally {
    container.replaceChildren()
  }
}

export function HostColorPanel({theme}: {theme: string}) {
  const probes = useRef<HTMLDivElement>(null)
  const [results, setResults] = useState<Result[]>([])
  const [filter, setFilter] = useState<Status | "all">("all")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const container = probes.current
    if (!open || !container) {
      return
    }

    let frame: number
    const refresh = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() =>
        setResults(checkHostColors(container)),
      )
    }
    const observer = new MutationObserver(refresh)
    observer.observe(document.documentElement, {
      attributeFilter: ["style"],
    })
    refresh()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [open, theme])

  const matches = results.filter(({status}) => status === "match").length
  const mismatches = results.filter(({status}) => status === "mismatch").length
  const unset = results.length - matches - mismatches
  const visible =
    filter === "all" ? results : results.filter(({status}) => status === filter)

  return (
    <section aria-label="Host colors">
      <details onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary className="font-heading-xl text-normal">Host colors</summary>
        <p>
          Checks the background, text, and border utilities for each host color.
        </p>
        <p role="status">
          {results.length
            ? `${results.length} tokens: ${matches} matched, ${mismatches} mismatched, ${unset} not supplied by this theme.`
            : "Checking host colors…"}
        </p>
        <label htmlFor="host-color-filter">Filter results</label>{" "}
        <select
          id="host-color-filter"
          onChange={(event) => setFilter(event.target.value as Status | "all")}
          value={filter}
        >
          <option value="all">All tokens</option>
          {Object.entries(statusLabels).map(([status, label]) => (
            <option key={status} value={status}>
              {label}
            </option>
          ))}
        </select>
        {open && results.length > 0 ? (
          <div className="host-color-results">
            <table aria-label="Host color utility results">
              <thead>
                <tr>
                  <th scope="col">VS Code variable</th>
                  <th scope="col">Background</th>
                  <th scope="col">Text</th>
                  <th scope="col">Border</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {visible.map(({mismatches, name, status, value, variable}) => (
                  <tr key={variable}>
                    <th scope="row">
                      <code>{variable}</code>
                    </th>
                    {colorProperties.map(([prefix]) => {
                      const utility = `${prefix}-${name}`
                      return (
                        <td key={prefix}>
                          <div className="host-color-utility">
                            {value ? (
                              <span
                                aria-hidden="true"
                                className={
                                  prefix === "text"
                                    ? utility
                                    : `host-color-swatch ${prefix === "border" ? "border-2 " : ""}${utility}`
                                }
                              >
                                {prefix === "text" ? "Aa" : null}
                              </span>
                            ) : null}
                            <code>{utility}</code>
                          </div>
                        </td>
                      )
                    })}
                    <td>
                      {statusLabels[status]}
                      {mismatches.length ? (
                        <div>
                          <code>{mismatches.join(", ")}</code>
                        </div>
                      ) : null}
                    </td>
                  </tr>
                ))}
                {visible.length === 0 ? (
                  <tr>
                    <td colSpan={5}>No tokens match this filter.</td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        ) : null}
      </details>
      <div ref={probes} hidden />
    </section>
  )
}
