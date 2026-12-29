import {type ReactNode, useEffect, useState} from "react"

import {useAtom} from "jotai"
import {getDemo} from "virtual:qui-demo-scope/auto"

import type {ReactDemoData} from "@qualcomm-ui/mdx-common"
import {ReactDemo, type ReactDemoProps} from "@qualcomm-ui/react-mdx/code-demo"
import {Theme, useTheme} from "@qualcomm-ui/react-router-utils/client"

import {
  getPreviewFontSize,
  VscodePreviewControls,
} from "./vscode-preview-controls"
import {previewFontSizeAtom, previewThemeAtom} from "./vscode-preview-state"

interface Props extends Omit<ReactDemoProps, "demo" | "colorScheme"> {
  fontSizeLabel?: string
  showFontSizeControl?: boolean
}

/**
 * Render host theme fixtures inside the shared docs demo and source viewer.
 * Preview settings are shared across routes and independent of the QDS site theme.
 */
export function VscodeDemo({
  actions,
  fontSizeLabel,
  showFontSizeControl,
  wrapperProps,
  ...props
}: Props): ReactNode {
  const [siteTheme] = useTheme()
  const [previewTheme, setPreviewTheme] = useAtom(previewThemeAtom)
  const [fontSize, setFontSize] = useAtom(previewFontSizeAtom)
  const [demo, setDemo] = useState<ReactDemoData>(getDemo(props.name))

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
            fontSize={showFontSizeControl ? fontSize : undefined}
            fontSizeLabel={fontSizeLabel}
            onFontSizeChange={setFontSize}
            onThemeChange={setPreviewTheme}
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
          "data-vscode-preview-theme": previewTheme,
          style: {
            ...wrapperProps?.style,
            "--vscode-font-size": `${getPreviewFontSize(fontSize)}px`,
          },
        } as ReactDemoProps["wrapperProps"]
      }
      {...props}
    />
  )
}
