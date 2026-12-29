import {type ReactElement, useEffect, useState} from "react"

import {Icon} from "@qualcomm-ui/react-vscode/icon"
import {TextInput} from "@qualcomm-ui/react/text-input"
import {type Codicon, codiconNames} from "@qualcomm-ui/vscode-core/icon"

import "./icon-search-demo.css"

export function IconSearchDemo(): ReactElement {
  const [query, setQuery] = useState("")
  const [feedback, setFeedback] = useState<{
    copied: boolean
    icon: Codicon
  } | null>(null)
  const normalizedQuery = query.trim().toLowerCase()
  const icons = codiconNames.filter((name) => name.includes(normalizedQuery))

  useEffect(() => {
    if (!feedback) {
      return
    }
    const timer = setTimeout(() => setFeedback(null), 2000)
    return () => clearTimeout(timer)
  }, [feedback])

  async function copyIcon(icon: Codicon) {
    try {
      await navigator.clipboard.writeText(icon)
      setFeedback({copied: true, icon})
    } catch {
      setFeedback({copied: false, icon})
    }
  }

  return (
    <div className="vscode-icon-search">
      <div className="vscode-icon-search__input">
        <TextInput
          label="Search icons"
          onValueChange={setQuery}
          placeholder="Search by Codicon ID"
          size="sm"
        />
      </div>
      <p className="vscode-icon-search__status" role="status">
        {feedback
          ? feedback.copied
            ? `Copied ${feedback.icon}`
            : `Could not copy ${feedback.icon}. Select and copy the name manually.`
          : `${icons.length} icons`}
      </p>
      <div className="qui-vscode vscode-preview vscode-icon-search__viewport">
        {icons.length ? (
          <div className="vscode-icon-search__grid">
            {icons.map((icon) => (
              <button
                key={icon}
                aria-label={`Copy ${icon}`}
                className="vscode-icon-search__item"
                onClick={() => void copyIcon(icon)}
                type="button"
              >
                <Icon
                  icon={
                    feedback?.copied && feedback.icon === icon ? "check" : icon
                  }
                  size="var(--vscode-font-size, 16px)"
                />
                <span className="vscode-icon-search__name">{icon}</span>
              </button>
            ))}
          </div>
        ) : (
          <p>No icons match your search.</p>
        )}
      </div>
    </div>
  )
}
