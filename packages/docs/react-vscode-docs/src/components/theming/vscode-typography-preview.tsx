import type {ReactNode} from "react"

import {useAtomValue} from "jotai"

import {TypographyExampleDemo} from "../../routes/theming+/typography+/demos/typography-example-demo"
import {VscodeDemo} from "../demo/vscode-demo"
import {getPreviewFontSize} from "../demo/vscode-preview-controls"
import {previewFontSizeAtom} from "../demo/vscode-preview-state"

export function TypographyDemo(): ReactNode {
  return (
    <VscodeDemo
      component={TypographyExampleDemo}
      name="TypographyExampleDemo"
      showFontSizeControl
    />
  )
}

export function TypographySize({size}: {size: number}): ReactNode {
  const fontSize = useAtomValue(previewFontSizeAtom)

  return `${Number(((size / 13) * getPreviewFontSize(fontSize)).toFixed(2))}px`
}
