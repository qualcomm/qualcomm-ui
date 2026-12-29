import react from "@vitejs/plugin-react"
import {readFile} from "node:fs/promises"
import {createRequire} from "node:module"
import {dirname, resolve} from "node:path"
import {defineConfig, type Plugin} from "vite"

import {dependenciesToExternal, libraryEntriesPlugin} from "@qualcomm-ui/vite"

function codiconsAssetsPlugin(): Plugin {
  const require = createRequire(import.meta.url)
  const directory = dirname(require.resolve("@vscode/codicons/package.json"))
  const files = [
    ["dist/codicon.css", "codicons.css"],
    ["dist/codicon.ttf", "codicon.ttf"],
    ["LICENSE", "codicons-LICENSE"],
    ["LICENSE-CODE", "codicons-LICENSE-CODE"],
  ] as const

  return {
    async generateBundle() {
      const sources = await Promise.all(
        files.map(([path]) => readFile(resolve(directory, path))),
      )
      for (const [index, [, fileName]] of files.entries()) {
        this.emitFile({fileName, source: sources[index], type: "asset"})
      }
    },
    name: "codicons-assets",
  }
}

export default defineConfig({
  build: {
    emptyOutDir: false,
    lib: {
      cssFileName: "styles",
      entry: {},
      formats: ["es"],
    },
    rolldownOptions: {
      external: [...(await dependenciesToExternal()), /^@qualcomm-ui\//],
      output: {
        banner: `"use client";`,
        entryFileNames: "[name].js",
      },
    },
    sourcemap: true,
  },
  plugins: [
    codiconsAssetsPlugin(),
    react({compiler: true}),
    libraryEntriesPlugin({logTotalBundleSize: true}),
  ],
})
