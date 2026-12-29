// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {TocHeading} from "@qualcomm-ui/mdx-common"
import type {QuiPropTypes} from "@qualcomm-ui/typedoc-common"

import type {NavConfig} from "../nav-builder/types.js"

export type RoutingStrategy =
  | "react-router-directory-groups"
  | "vite-generouted"
  | ((filePath: string) => string[])

export interface KnowledgeFrontmatterConfig {
  /**
   * Glob patterns for frontmatter fields to exclude (applied after include).
   */
  exclude?: string[]
  /**
   * Glob patterns for frontmatter fields to include in output.
   * Use ["*"] to include all fields.
   */
  include?: string[]
}

/**
 * Controls how page timestamp metadata is populated from git history.
 * - "off": No timestamp data is added
 * - "timestamp": Only `updatedOn` is populated
 * - "user-and-timestamp": Both `updatedOn` and `updatedBy` are populated
 */
export type PageTimestampMetadataMode =
  | "off"
  | "timestamp"
  | "user-and-timestamp"

export interface QuiDocsTypeDocOptions {
  /**
   * Whether to include each page's TypeDocProps property documentation in the
   * search index. If this is true, the property documentation for each occurrence
   * of `<TypeDocProps />` will be built into the search index.
   */
  includeInSearchIndex?: boolean | undefined
}

/**
 * Extra content to include in knowledge output. Assumed to be Markdown.
 */
export interface KnowledgeExtraFile {
  /**
   * The Markdown content for this file.
   */
  contents: string

  /**
   * Unique identifier for this file, used for the output filename.
   */
  id: string

  /**
   * Whether to process this file as MDX content, replacing relative URLs, and
   * applying other transformations as if the file were authored as mdx
   * documentation.
   */
  processAsMdx?: boolean

  /**
   * Display title for this content.
   */
  title?: string
}

/**
 * Knowledge generation configuration for LLM integrations.
 * Presence of this config enables knowledge generation.
 */
export interface KnowledgeConfig {
  /**
   * Base URL for documentation links in the generated output.
   */
  baseUrl?: string

  /**
   * Glob patterns to exclude, relative to the resolved page directory. Supports
   * full glob syntax via minimatch.
   *
   * @example
   * ```ts
   * exclude: ['**\/internal/**', 'guide/drafts/*', '*.draft.mdx']
   * ```
   */
  exclude?: string[]

  /**
   * Extra files to include in knowledge output beyond the generated page content.
   *
   * @inheritDoc
   */
  extraFiles?: KnowledgeExtraFile[]

  /**
   * Configuration for which frontmatter fields to include in the generated
   * Markdown output. Uses glob patterns for flexible field selection.
   *
   * @inheritDoc
   */
  frontmatter?: KnowledgeFrontmatterConfig

  /**
   * Output directory for generated knowledge files, relative to the public dir.
   *
   * @default 'exports'
   */
  outputPath?: string

  /**
   * Prefix to use for page IDs. Used to generate unique page IDs for knowledgebases
   * that span multiple QUI Docs sites with potentially overlapping routes.
   *
   * @example `table-`
   */
  pageIdPrefix?: string

  /**
   * Configuration for whole-page JSON exports.
   *
   * @inheritDoc
   */
  pages?: PagesExportConfig

  /**
   * Configuration for header-scoped section exports.
   *
   * @inheritDoc
   */
  sections?: SectionExportConfig
}

export interface SearchIndexerOptions {
  /**
   * Disable the file cache. This cache stores the result of parsed MDX files based
   * on each file's md5 checksum. On subsequent edits, values are retrieved from the
   * cache and parsing is avoided for files that have not changed.
   */
  disableCache?: boolean

  /**
   * Whether to disable the legacy built-in search indexer. This has been replaced
   * with a new semantic search engine.
   */
  disableLegacySearchIndex?: boolean

  /**
   * ToC headings.
   *
   * @default ['h2','h3','h4']
   */
  headings?: TocHeading[]

  /**
   * Lint rules applied to MDX pages during indexing.
   *
   * @inheritDoc
   */
  lint?: QuiDocsLintOptions

  /**
   * Optional property for defining nav item hierarchy and page metadata.
   *
   * @inheritDoc
   */
  navConfig?: NavConfig[]

  /**
   * Name of the directory where the MDX pages are located. NOT the full path to the
   * directory.
   */
  pageDirectory: string

  /**
   * Controls how page timestamp metadata is populated from git history.
   *
   * @default "off"
   */
  pageTimestampMetadata?: PageTimestampMetadataMode

  /**
   * Resolved path to the Vite public directory. Links to files in this directory
   * pass link validation. Set by the plugin from the resolved Vite config.
   */
  publicDir?: string

  /**
   * Strategy to use for building each route's path segments.  Omit this property if
   * you are using the default {@link https://github.com/kiliman/remix-flat-routes
   * remix-flat-routes} configuration.
   */
  routingStrategy?: RoutingStrategy

  /**
   * Resolved path to the React Router app directory.
   */
  srcDir: string

  /**
   * Whether to throw an error if any issues occur during MDX processing.
   *
   * @default false
   */
  throwOnError?: boolean

  /**
   * Resolved QUI TypeDoc props.
   */
  typeDocProps?: Record<string, QuiPropTypes>

  /**
   * Options for TypeDoc property documentation.
   */
  typeDocPropsOptions?: QuiDocsTypeDocOptions

  /**
   * Properties in the qui-docs config that the config schema doesn't recognize.
   * These are reported by the `configs` lint rule.
   *
   * @internal
   */
  unrecognizedConfigKeys?: UnrecognizedConfigKeys
}

/**
 * - `off`: the rule is disabled.
 * - `warn`: issues are logged to the console.
 * - `error`: issues are logged in development and fail the production build.
 */
export type LintSeverity = "off" | "warn" | "error"

export interface QuiDocsLintOptions {
  /**
   * Validates internal links and fragment references after the page map and table
   * of contents have been assembled.
   *
   * @default "warn"
   */
  brokenLinks?: LintSeverity

  /**
   * Validates the qui-docs config and `_nav.json` files. Reports properties that
   * the config doesn't recognize, like misspelled options, and nav entries whose
   * `id` doesn't match a page or folder, like a route that was renamed or
   * removed.
   *
   * @default "warn"
   */
  configs?: LintSeverity

  /**
   * Reports internal links to MDX pages that use URL paths, like
   * `/components/button` or `./#size`, instead of relative `.mdx` file paths like
   * `../button+/_button.mdx` or `#size`. URL paths don't resolve in GitHub's
   * markdown viewer.
   *
   * @default "off"
   */
  fileLinks?: LintSeverity

  /**
   * Requires every MDX page to start with a single h1 title, like
   * `# {frontmatter.title}`, and reports any additional h1 headings.
   *
   * @default "warn"
   */
  pageTitle?: LintSeverity
}

export interface QuiDocsOpenApiProxyConfig {
  /**
   * The API servers the "Try it" dialog may send requests to, as origins such
   * as `https://api.example.com`. Merged with the comma-separated origins in the
   * `QUI_DOCS_OPENAPI_PROXY_SERVERS` environment variable, which is read at
   * build time and can come from a `.env` file.
   *
   * The `servers` of a spec are not allowed automatically: a remote spec could
   * otherwise point the proxy at any host.
   */
  allowedServers?: string[]
}

export interface QuiDocsOpenApiConfig {
  /**
   * Enables the "Try it" dialog on operation pages. Its requests go through a
   * proxy route that `withOpenApiRoutes` mounts at `/openapi-proxy`, which
   * only forwards them to the allowed servers.
   */
  proxy?: QuiDocsOpenApiProxyConfig
}

export interface QuiDocsConfig extends Omit<
  SearchIndexerOptions,
  | "srcDir"
  | "pageDirectory"
  | "publicDir"
  | "typeDocProps"
  | "unrecognizedConfigKeys"
> {
  /**
   * Root app directory. NOT the full path to the directory.
   *
   * @default 'app'
   */
  appDirectory?: string

  /**
   * Matched files will not trigger a rebuild on hot update.
   */
  hotUpdateIgnore?: RegExp

  /**
   * Knowledge generation configuration for LLM integrations.
   *
   * @inheritDoc
   */
  knowledge?: KnowledgeConfig

  /**
   * Options for OpenAPI reference pages.
   *
   * @since next-release
   */
  openApi?: QuiDocsOpenApiConfig

  /**
   * Name of the directory where the MDX pages are located. NOT the full path to the
   * directory. This is relative to the {@link appDirectory}.
   *
   * @default 'routes'
   */
  pageDirectory?: string

  /**
   * Relative path to the typeDocProps json file. If the `<TypeDocProps />`
   * component is used in an mdx page, the data for its referenced entity will be
   * made available for property documentation rendering.
   *
   * Refer to the {@link https://docs.qui.qualcomm.com/typescoop QUI Typescoop guide} to learn more.
   */
  typeDocProps?: string

  /**
   * Options for TypeDoc property documentation.
   */
  typeDocPropsOptions?: QuiDocsTypeDocOptions
}

export interface ResolvedQuiDocsConfig extends QuiDocsConfig {
  appDirectory: string
  /**
   * The `lint` option as written in the config file, before defaults are applied.
   */
  configuredLint: QuiDocsLintOptions
  /**
   * full path to the cosmiconfig file.
   */
  filePath: string
  lint: Required<QuiDocsLintOptions>
  pageDirectory: string
  /**
   * Properties in the config file that the config schema doesn't recognize.
   */
  unrecognizedConfigKeys: UnrecognizedConfigKeys
}

export interface UnrecognizedConfigKeys {
  /**
   * full path to the cosmiconfig file.
   */
  filePath: string
  messages: string[]
}

/**
 * Configuration for whole-page exports.
 */
export interface PagesExportConfig {
  /**
   * Output path for pages.json, relative to the knowledge output directory.
   * @default 'pages.json'
   */
  outputPath?: string
}

/**
 * Configuration for header-scoped section exports.
 */
export interface SectionExportConfig {
  /**
   * Header depths that define section boundaries.
   * @default [1, 2, 3]
   */
  depths?: number[]

  /**
   * Minimum content length to create a section entry.
   * @default 0
   */
  minContentLength?: number

  /**
   * Output path for sections.json, relative to the knowledge output directory.
   * @default 'sections.json'
   */
  outputPath?: string
}

export interface QuiDocsPluginOptions {
  /**
   * Path to the qui-docs config file. This is automatically detected if omitted.
   */
  configFile?: string

  /**
   * The current working directory.
   *
   * @default process.cwd()
   */
  cwd?: string
}
