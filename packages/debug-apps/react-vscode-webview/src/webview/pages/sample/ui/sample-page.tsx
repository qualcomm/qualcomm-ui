import {type CSSProperties, useEffect, useState} from "react"

import {type HostTheme, isExtensionMessage} from "../../../../shared/messages"
import {isBrowserPreview, vscode} from "../../../shared/vscode"
import {vscodePreviewThemes} from "../config/preview-themes"

import {ColorPreview} from "./color-preview"
import {DebugControls} from "./debug-controls"
import {HostColorPanel} from "./host-color-panel"
import {TypographyPreview} from "./typography-preview"

export function SamplePage() {
  const [connected, setConnected] = useState(false)
  const [previewTheme, setPreviewTheme] = useState("light-modern")
  const [hostThemes, setHostThemes] = useState<HostTheme[]>([])
  const [hostTheme, setHostTheme] = useState("")
  const [themeError, setThemeError] = useState("")
  const [fontSize, setFontSize] = useState("13")
  const [previewFontSize, setPreviewFontSize] = useState(13)
  const theme = isBrowserPreview ? previewTheme : hostTheme

  useEffect(() => {
    const sample = document.querySelector("main.sample")
    if (!sample) {
      return
    }
    const hostSize = Number.parseFloat(
      getComputedStyle(sample).getPropertyValue("--vscode-font-size"),
    )
    const size = Number.isFinite(hostSize)
      ? Math.min(99, Math.max(1, Math.round(hostSize)))
      : 13
    setFontSize(String(size))
    setPreviewFontSize(size)
  }, [])

  useEffect(() => {
    const receiveMessage = (event: MessageEvent<unknown>) => {
      if (!isExtensionMessage(event.data)) {
        return
      }
      if (event.data.type === "host-ready") {
        setConnected(true)
        setHostThemes(event.data.themes ?? [])
        setHostTheme(event.data.theme ?? "")
      } else if (event.data.type === "theme-changed") {
        setHostTheme(event.data.theme)
        setThemeError("")
      } else if (event.data.type === "theme-error") {
        setThemeError(event.data.text)
      }
    }
    window.addEventListener("message", receiveMessage)
    return () => window.removeEventListener("message", receiveMessage)
  }, [])

  useEffect(() => {
    vscode.postMessage({type: "ready"})
  }, [])

  return (
    <main
      className={
        isBrowserPreview
          ? "sample qui-vscode vscode-preview"
          : "sample qui-vscode"
      }
      data-vscode-preview-theme={isBrowserPreview ? previewTheme : undefined}
    >
      <DebugControls
        fontSize={fontSize}
        onFontSizeChange={(value) => {
          setFontSize(value)
          const size = Number(value)
          if (size >= 1) {
            setPreviewFontSize(size)
          }
        }}
        onThemeChange={(theme) => {
          if (isBrowserPreview) {
            setPreviewTheme(theme)
          } else {
            setThemeError("")
            vscode.postMessage({theme, type: "set-theme"})
          }
        }}
        previewFontSize={previewFontSize}
        theme={theme}
        themeDisabled={!isBrowserPreview && (!connected || !hostThemes.length)}
        themeError={themeError}
        themeLabel={isBrowserPreview ? "Preview theme" : "VS Code theme"}
        themes={isBrowserPreview ? vscodePreviewThemes : hostThemes}
      />
      <h1 className="font-heading-xxl text-normal">QUI React VS Code Sample</h1>
      <p className="font-paragraph-md">
        Preview the implemented typography and color utilities in the active VS
        Code theme.
      </p>
      <div
        className="sample-preview qui-vscode"
        style={{"--vscode-font-size": `${previewFontSize}px`} as CSSProperties}
      >
        <TypographyPreview />
        <ColorPreview />
        <HostColorPanel theme={theme} />
      </div>
    </main>
  )
}
