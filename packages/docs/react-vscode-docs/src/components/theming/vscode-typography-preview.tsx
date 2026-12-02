import {createContext, type ReactNode, useContext, useState} from "react"

import {TypographyExampleDemo} from "../../routes/theming+/typography+/demos/typography-example-demo"
import {VscodeDemo} from "../demo/vscode-demo"
import {getPreviewFontSize} from "../demo/vscode-preview-controls"

const TypographyPreviewContext = createContext({
  fontSize: "13",
  setFontSize: (_fontSize: string) => {},
})

export function useTypographyPreview() {
  return useContext(TypographyPreviewContext)
}

export function TypographyPreview({
  children,
}: {
  children: ReactNode
}): ReactNode {
  const [fontSize, setFontSize] = useState("13")

  return (
    <TypographyPreviewContext.Provider value={{fontSize, setFontSize}}>
      {children}
    </TypographyPreviewContext.Provider>
  )
}

export function TypographyDemo(): ReactNode {
  const {fontSize, setFontSize} = useTypographyPreview()

  return (
    <VscodeDemo
      component={TypographyExampleDemo}
      fontSize={fontSize}
      name="TypographyExampleDemo"
      onFontSizeChange={setFontSize}
      showFontSizeControl
    />
  )
}

export function TypographySize({size}: {size: number}): ReactNode {
  const {fontSize} = useTypographyPreview()

  return `${Number(((size / 13) * getPreviewFontSize(fontSize)).toFixed(2))}px`
}
