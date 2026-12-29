import {writeFile} from "node:fs/promises"
import {dirname, resolve} from "node:path"
import {fileURLToPath} from "node:url"

import {hostColorTokens} from "../src/tokens/host-tokens.js"
import {tokens} from "../src/tokens/tokens.js"

const scriptsDirectory = dirname(fileURLToPath(import.meta.url))
const stylesDirectory = resolve(scriptsDirectory, "../src/styles")

/**
 * The Tailwind adapter ships from @qualcomm-ui/tailwind-plugin, but it is
 * generated here so that package does not depend on vscode-core.
 */
const tailwindAdapterPath = resolve(
  scriptsDirectory,
  "../../tailwind-plugin/src/vscode.css",
)

const header =
  "/** Generated from src/tokens/tokens.ts. Do not edit directly. */\n"
const declarations = tokens
  .map(({name, value}) => `  --${name}: ${value};`)
  .join("\n")

const utilities = tokens.flatMap(({name, type}) => {
  if (type === "typography") {
    const role = name.slice("font-static-".length).replace(/-default$/, "")
    return [`@utility font-${role} {font: var(--${name});}`]
  }
  if (type === "opacity") {
    return [`@utility ${name} {opacity: var(--${name});}`]
  }
  if (type === "color") {
    return [`@utility text-${name.slice(11)} {color: var(--${name});}`]
  }
  if (type === "shadow") {
    return [`@utility ${name} {box-shadow: var(--${name});}`]
  }
  return []
})

await Promise.all([
  writeFile(
    resolve(stylesDirectory, "tokens.css"),
    `${header}:where(.qui-vscode) {\n${declarations}\n}\n`,
  ),
  writeFile(
    tailwindAdapterPath,
    [
      "/** Generated from @qualcomm-ui/vscode-core/tokens. Do not edit directly. */",
      "@theme inline {",
      "  --font-sans: var(--type-font-family-primary);",
      "  --font-mono: var(--vscode-editor-font-family, ui-monospace, monospace);",
      ...["xs", "sm", "md"].flatMap((size) => {
        const utilitySize = size === "md" ? "base" : size
        return [
          `  --text-${utilitySize}: var(--type-font-size-${size});`,
          `  --text-${utilitySize}--line-height: normal;`,
        ]
      }),
      ...hostColorTokens.map(
        ({name, variable}) => `  --color-${name}: var(${variable});`,
      ),
      "}",
      ...utilities,
      "",
    ].join("\n"),
  ),
])
