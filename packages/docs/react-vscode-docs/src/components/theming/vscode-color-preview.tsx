import {type ReactElement, useEffect, useRef, useState} from "react"

import {useAtomValue} from "jotai"

import {previewThemeAtom} from "../demo/vscode-preview-state"

import "./vscode-color-preview.css"

export function VscodeColorPreview({
  variable,
}: {
  variable: string
}): ReactElement {
  const theme = useAtomValue(previewThemeAtom)
  const containerRef = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState<string | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (container) {
      setValue(getComputedStyle(container).getPropertyValue(variable).trim())
    }
  }, [theme, variable])

  return (
    <div
      ref={containerRef}
      className="qui-vscode vscode-preview vscode-color-preview"
      data-vscode-preview-theme={theme}
    >
      {value ? (
        <span
          aria-hidden="true"
          className="vscode-color-swatch"
          style={{backgroundColor: `var(${variable})`}}
        />
      ) : null}
      <code>
        {value === null ? "Loading" : value || "Not supplied by theme"}
      </code>
    </div>
  )
}
