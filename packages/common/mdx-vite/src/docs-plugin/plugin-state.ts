// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import chalk from "chalk"
import chokidar from "chokidar"
import {glob} from "glob"
import {readFileSync} from "node:fs"
import {mkdir, writeFile} from "node:fs/promises"
import {dirname, join, resolve} from "node:path"
import prettyMilliseconds from "pretty-ms"
import type {ViteDevServer} from "vite"

import type {
  KnowledgePages,
  KnowledgeSections,
  PageDocProps,
  SiteData,
} from "@qualcomm-ui/mdx-common"
import type {QuiPropTypes, SerializedRef} from "@qualcomm-ui/typedoc-common"

import {ConfigLoader} from "./config/config-loader.js"
import type {ResolvedQuiDocsConfig} from "./config/index.js"
import {selectTypeRefs} from "./doc-props/index.js"
import {type CompiledMdxFile, MdxFileReader} from "./markdown/index.js"
import {KnowledgeExporter} from "./markdown/knowledge/index.js"
import {PropFormatter} from "./markdown/knowledge/plugins/index.js"
import type {KnowledgePageCache} from "./markdown/knowledge/types.js"
import {prefetchRemoteSpecs} from "./open-api/remote-specs.js"
import {fixPath} from "./path-utils.js"
import {SearchIndexer} from "./search-indexer.js"

const isDev = process.env.NODE_ENV === "development"

// TODO: deprecate and rename to @qualcomm-ui/docs-plugin/site-data
export const PLUGIN_VIRTUAL_MODULE_ID = "\0@qualcomm-ui/mdx-vite-plugin"
export const CONFIG_VIRTUAL_MODULE_ID = "\0@qualcomm-ui/docs-plugin/config"
export const EXPORTS_VIRTUAL_MODULE_ID =
  "\0@qualcomm-ui/docs-plugin/markdown-content"
export const OPENAPI_VIRTUAL_MODULE_ID = "\0@qualcomm-ui/docs-plugin/openapi"

export interface ChangeOptions {
  onComplete?: () => void
}

export interface ExportsState {
  dir: string
  enabled: boolean
  pathnames: string[]
}

/**
 * TODO: adjust when https://github.com/vitejs/vite/discussions/16358 lands.
 */
export class PluginState {
  buildCount: number = 0
  config: ResolvedQuiDocsConfig | null = null
  configFilePath: string = ""
  docPropsFilePath: string = ""
  exports: ExportsState = {dir: "", enabled: false, pathnames: []}
  indexer!: SearchIndexer
  configLoader: ConfigLoader | null = null
  knowledgeConfig: ResolvedQuiDocsConfig["knowledge"] = undefined
  private knowledgePageCache: KnowledgePageCache = new Map()
  private knowledgePropFormatter: PropFormatter | undefined
  pages: KnowledgePages | null = null
  publicDir: string = ""
  sections: KnowledgeSections | null = null
  routesDir!: string
  servers: ViteDevServer[] = []
  /**
   * The refs of the type data file, by name.
   */
  private typeRefs: Record<string, SerializedRef> = {}
  timeout: ReturnType<typeof setTimeout> | undefined = undefined
  exportsTimeout: ReturnType<typeof setTimeout> | undefined = undefined
  watching = false

  cwd!: string

  init(cwd: string): void {
    this.cwd = cwd
  }

  getCwd(): string {
    return this.cwd
  }

  /**
   * The Vite public directory is only known after the Vite config resolves, which
   * happens after the indexer is first created.
   */
  setPublicDir(publicDir: string): void {
    this.publicDir = publicDir
    if (this.indexer) {
      this.indexer.publicDir = publicDir
    }
  }

  get docPropsDirectory(): string {
    if (!this.docPropsFilePath) {
      return ""
    }
    return this.docPropsFilePath.substring(
      0,
      this.docPropsFilePath.lastIndexOf("/"),
    )
  }

  get siteData(): SiteData & {
    config: Omit<ResolvedQuiDocsConfig, "filePath">
    exports: ExportsState
  } {
    const {filePath: _filePath, ...config} =
      this.config ?? ({} as ResolvedQuiDocsConfig)
    return {
      config,
      exports: this.exports,
      navItems: this.indexer.navItems,
      openApiNav: this.indexer.openApiNav,
      pageDocProps: this.indexer.pageDocProps as unknown as PageDocProps,
      pageMap: this.indexer.pageMap,
      searchIndex: this.indexer.searchIndex,
      typeRefs: selectTypeRefs(this.indexer.pageDocProps, this.typeRefs),
    }
  }

  /**
   * Reads the type data file. Its refs are kept for the site data.
   */
  private resolveDocProps(): Record<string, QuiPropTypes> {
    this.typeRefs = {}
    if (!this.docPropsFilePath) {
      return {}
    }
    try {
      const typeData = JSON.parse(readFileSync(this.docPropsFilePath, "utf-8"))
      this.typeRefs = typeData?.refs ?? {}
      return typeData?.props
    } catch {
      console.debug(
        "Invalid doc props file. Unable to parse JSON. Please check the file",
      )
      return {}
    }
  }

  createIndexer(config: ResolvedQuiDocsConfig): void {
    this.knowledgePageCache.clear()
    this.knowledgePropFormatter = undefined
    this.config = config
    this.configFilePath = config.filePath
    this.docPropsFilePath = config.typeDocProps
      ? fixPath(resolve(this.cwd, config.typeDocProps))
      : ""
    this.routesDir = fixPath(resolve(config.appDirectory, config.pageDirectory))
    this.knowledgeConfig = config.knowledge
    this.indexer = new SearchIndexer({
      ...config,
      publicDir: this.publicDir,
      srcDir: fixPath(resolve(this.cwd, config.appDirectory)),
      typeDocProps: this.resolveDocProps(),
    })

    const knowledgeEnabled = !!config.knowledge
    const outputPath = config.knowledge?.outputPath ?? "exports"
    this.exports = {
      dir: knowledgeEnabled ? `/${outputPath}` : "",
      enabled: knowledgeEnabled,
      pathnames: [],
    }
  }

  async buildIndex(shouldLog: boolean): Promise<CompiledMdxFile[]> {
    const files = glob.sync(
      [`${this.routesDir}/**/*.mdx`, `${this.routesDir}/**/*.tsx`],
      {
        absolute: true,
        cwd: this.cwd,
      },
    )

    if (!files.length) {
      return []
    }

    await prefetchRemoteSpecs(files)

    const startTime = Date.now()

    const compiledMdxFiles = this.indexer.buildIndex(files, shouldLog)

    // Vite only watches its root, and specs aren't imported, so it wouldn't see
    // a spec elsewhere in a monorepo.
    for (const server of this.servers) {
      server.watcher.add([...this.indexer.openApiSpecFiles])
    }

    if (isDev && shouldLog) {
      console.debug(
        `${chalk.magenta.bold(`@qualcomm-ui/mdx-vite/docs-plugin:`)} Compiled page data in: ${chalk.blueBright.bold(prettyMilliseconds(Date.now() - startTime))}${this.indexer.cachedFileCount ? chalk.greenBright.bold(` (${this.indexer.cachedFileCount}/${this.indexer.mdxFileCount} files cached)`) : ""}`,
      )
    }

    return compiledMdxFiles
  }

  sendUpdate(): void {
    for (const server of this.servers) {
      const virtualModule = server.moduleGraph.getModuleById(
        PLUGIN_VIRTUAL_MODULE_ID,
      )
      if (virtualModule) {
        server.moduleGraph.invalidateModule(virtualModule)
        void server.reloadModule(virtualModule)
      }
    }
  }

  handleChange(opts: ChangeOptions = {}): void {
    clearTimeout(this.timeout)
    this.timeout = setTimeout(() => {
      this.buildIndex(true)
        .then(() => {
          this.sendUpdate()
          opts?.onComplete?.()
        })
        .catch((error: unknown) => {
          console.error(
            chalk.redBright.bold("Failed to rebuild the page data:"),
            error,
          )
        })
    }, 300)
  }

  /**
   * Recreates the indexer to pick up `_nav.json` changes. This also clears the
   * MDX cache, which holds section data derived from the previous nav titles.
   */
  reloadIndexer(opts: ChangeOptions = {}): void {
    if (!this.config) {
      return
    }
    this.createIndexer(this.config)
    this.handleChange(opts)
  }

  initWatchers(configFile?: string): void {
    if (this.watching) {
      return
    }
    this.initConfigWatcher(configFile)
    this.watching = true
  }

  private initConfigWatcher(configFile?: string) {
    const paths: string[] = [this.configFilePath]
    if (this.docPropsFilePath) {
      paths.push(this.docPropsFilePath)
    }
    chokidar
      .watch(paths, {
        cwd: this.cwd,
      })
      .on("change", () => {
        console.debug(`qui-docs config changed, reloading plugin`)
        const previousOpenApi = JSON.stringify(this.config?.openApi)
        this.configLoader = new ConfigLoader({configFile})
        const resolvedConfig = this.configLoader.loadConfig()
        this.configFilePath = resolvedConfig.filePath
        // The proxy route and its allowlist are loaded once by the server.
        if (JSON.stringify(resolvedConfig.openApi) !== previousOpenApi) {
          this.servers.forEach((server) => void server.restart())
          return
        }
        this.createIndexer(resolvedConfig)
        this.handleChange({
          onComplete: () => {
            for (const server of this.servers) {
              server.ws.send({type: "full-reload"})
            }
          },
        })
      })
  }

  async generateKnowledge(publicDir: string): Promise<void> {
    if (!this.knowledgeConfig) {
      return
    }

    const outputDir = join(
      publicDir,
      this.knowledgeConfig.outputPath ?? "exports",
    )
    const startTime = Date.now()

    const fileReader = new MdxFileReader(isDev)
    this.knowledgePropFormatter ??= new PropFormatter({
      docPropsPath: this.docPropsFilePath || undefined,
      routeDir: this.routesDir,
    })
    const exporter = new KnowledgeExporter(
      {
        baseUrl: this.knowledgeConfig.baseUrl,
        docPropsPath: this.docPropsFilePath || undefined,
        exclude: this.knowledgeConfig.exclude,
        extraFiles: this.knowledgeConfig.extraFiles,
        frontmatter: this.knowledgeConfig.frontmatter,
        generatedPages: this.indexer?.generatedPages,
        ignoredMdxFiles: this.indexer?.ignoredMdxFiles,
        pageIdPrefix: this.knowledgeConfig.pageIdPrefix,
        pageMap: this.indexer?.pageMap,
        pages: this.knowledgeConfig.pages,
        routeDir: this.routesDir,
        routingStrategy: this.config?.routingStrategy,
        sections: this.knowledgeConfig.sections,
      },
      fileReader,
      this.knowledgePageCache,
      this.knowledgePropFormatter,
    )

    const result = await exporter.generate()
    this.pages = result.pages
    this.sections = result.sections

    const sectionsOutputPath = join(
      outputDir,
      this.knowledgeConfig.sections?.outputPath ?? "sections.json",
    )
    const pagesOutputPath = join(
      outputDir,
      this.knowledgeConfig.pages?.outputPath ?? "pages.json",
    )

    await Promise.all([
      mkdir(dirname(sectionsOutputPath), {recursive: true}),
      mkdir(dirname(pagesOutputPath), {recursive: true}),
    ])
    await writeFile(
      sectionsOutputPath,
      JSON.stringify(result.sections, null, 2),
      "utf-8",
    )
    await writeFile(
      pagesOutputPath,
      JSON.stringify(result.pages, null, 2),
      "utf-8",
    )

    this.exports.pathnames = result.pages.pages.map((p) => p.pathname)

    const cacheInfo =
      result.cachedPageCount > 0
        ? chalk.greenBright.bold(
            ` (${result.cachedPageCount}/${result.totalPageCount} pages cached)`,
          )
        : ""
    console.debug(
      `${chalk.magenta.bold(`@qualcomm-ui/mdx-vite/docs-plugin:`)} Generated knowledge exports in: ${chalk.blueBright.bold(prettyMilliseconds(Date.now() - startTime))}${cacheInfo}`,
    )
  }

  debouncedGenerateKnowledge(
    publicDir: string,
    opts: {onDone?: () => void} = {},
  ): void {
    if (!this.knowledgeConfig) {
      return
    }
    clearTimeout(this.exportsTimeout)
    this.exportsTimeout = setTimeout(() => {
      void this.generateKnowledge(publicDir).then(() => {
        opts.onDone?.()
      })
    }, 500)
  }
}
