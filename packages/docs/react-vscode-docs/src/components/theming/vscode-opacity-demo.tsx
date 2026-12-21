import type {ReactElement} from "react"

import {useAtom} from "jotai"

import {OpacityExampleDemo} from "../../routes/theming+/demos/opacity-example-demo"
import {VscodeDemo} from "../demo/vscode-demo"

import {previewThemeAtom} from "./vscode-preview-theme"

export function VscodeOpacityDemo(): ReactElement {
  const [theme, setTheme] = useAtom(previewThemeAtom)

  return (
    <VscodeDemo
      component={OpacityExampleDemo}
      name="OpacityExampleDemo"
      onThemeChange={setTheme}
      previewTheme={theme}
    />
  )
}
