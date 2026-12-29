import type {ReactElement} from "react"

import {OpacityExampleDemo} from "../../routes/theming+/demos/opacity-example-demo"
import {VscodeDemo} from "../demo/vscode-demo"

export function VscodeOpacityDemo(): ReactElement {
  return <VscodeDemo component={OpacityExampleDemo} name="OpacityExampleDemo" />
}
