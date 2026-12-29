import {type ReactNode, useEffect, useState} from "react"

import {getDemo} from "virtual:qui-demo-scope/auto"

import type {ReactDemoData} from "@qualcomm-ui/mdx-common"
import {ReactDemo, type ReactDemoProps} from "@qualcomm-ui/react-mdx/code-demo"
import {Theme, useTheme} from "@qualcomm-ui/react-router-utils/client"

import {
  getPreviewFontSize,
  VscodePreviewControls,
} from "./vscode-preview-controls"

interface Props extends Omit<ReactDemoProps, "demo" | "colorScheme"> {
  fontSize?: string
  onFontSizeChange?: (fontSize: string) => void
  onThemeChange?: (theme: string) => void
  previewTheme?: string
  showFontSizeControl?: boolean
}

/**
 * Render host theme fixtures inside the shared docs demo and source viewer.
 * Each demo's theme is independent of the documentation site's QDS theme.
 */
export function VscodeDemo({
  actions,
  fontSize,
  onFontSizeChange,
  onThemeChange,
  previewTheme: previewThemeProp,
  showFontSizeControl,
  wrapperProps,
  ...props
}: Props): ReactNode {
  const [siteTheme] = useTheme()
  const [localPreviewTheme, setPreviewTheme] = useState("dark-modern")
  const [localFontSize, setBaseFontSize] = useState("13")
  const previewTheme = previewThemeProp ?? localPreviewTheme
  const baseFontSize = fontSize ?? localFontSize
  const [demo, setDemo] = useState<ReactDemoData>(getDemo(props.name))
  const previewFontSize = getPreviewFontSize(baseFontSize)

  useEffect(() => {
    if (!import.meta.hot) {
      return
    }
    const handler = (data: ReactDemoData) => {
      if (data.demoName === props.name) {
        setDemo(data)
      }
    }
    import.meta.hot.on("qui-demo:update", handler)
    return () => import.meta.hot?.off("qui-demo:update", handler)
  }, [props.name])

  return (
    <ReactDemo
      actions={
        <>
          <VscodePreviewControls
            fontSize={showFontSizeControl ? baseFontSize : undefined}
            onFontSizeChange={(value) => {
              setBaseFontSize(value)
              onFontSizeChange?.(value)
            }}
            onThemeChange={(value) => {
              setPreviewTheme(value)
              onThemeChange?.(value)
            }}
            theme={previewTheme}
          />
          {actions}
        </>
      }
      colorScheme={siteTheme === Theme.LIGHT ? "light" : "dark"}
      demo={demo}
      keepActionBarVisible
      wrapperProps={
        {
          ...wrapperProps,
          className: ["qui-vscode vscode-preview", wrapperProps?.className]
            .filter(Boolean)
            .join(" "),
          "data-vscode-preview-theme": previewTheme,
          style: {
            ...wrapperProps?.style,
            ...(showFontSizeControl && {
              "--vscode-font-size": `${previewFontSize}px`,
            }),
          },
        } as ReactDemoProps["wrapperProps"]
      }
      {...props}
    />
  )
}
