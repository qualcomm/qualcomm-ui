import {readFile, writeFile} from "node:fs/promises"
import {createRequire} from "node:module"
import {dirname, resolve} from "node:path"
import {fileURLToPath} from "node:url"

const require = createRequire(import.meta.url)
const stylesheet = await readFile(
  require.resolve("@vscode/codicons/dist/codicon.css"),
  "utf8",
)
const names = [
  ...new Set(
    [...stylesheet.matchAll(/\.codicon-([\w-]+):before/g)].map(
      (match) => match[1],
    ),
  ),
].sort()
if (!names.length) {
  throw new Error("No Codicon names found in the installed stylesheet")
}
const {version} = JSON.parse(
  await readFile(require.resolve("@vscode/codicons/package.json"), "utf8"),
) as {version: string}
await writeFile(
  resolve(dirname(fileURLToPath(import.meta.url)), "../src/icon/codicon.ts"),
  `// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.\n// SPDX-License-Identifier: BSD-3-Clause-Clear\n\n/** Generated from @vscode/codicons ${version}. Run pnpm vscode-core generate-icons to update. */\nexport type Codicon =\n${names.map((name) => `  | ${JSON.stringify(name)}`).join("\n")}\n\n/** Available names from the bundled Codicons stylesheet. */\nexport const codiconNames: readonly Codicon[] = [\n${names.map((name) => `  ${JSON.stringify(name)},`).join("\n")}\n]\n`,
)
