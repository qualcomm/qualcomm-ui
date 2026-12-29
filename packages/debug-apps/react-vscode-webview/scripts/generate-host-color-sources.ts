import {mkdir, writeFile} from "node:fs/promises"

import {hostColorTokens} from "@qualcomm-ui/vscode-core/tokens"

const outputDir = new URL("../generated/", import.meta.url)
await mkdir(outputDir, {recursive: true})
await writeFile(
  new URL("host-color-sources.css", outputDir),
  `${hostColorTokens
    .map(({name}) => `@source inline("{bg,text,border}-${name}");`)
    .join("\n")}\n`,
)
