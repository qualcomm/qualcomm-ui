// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {readFile} from "node:fs/promises"
import {resolve} from "node:path"
import {fileURLToPath} from "node:url"

import type {QuiDocsConfig} from "../config/types.js"
import {parseFrontmatterYaml} from "../markdown/markdown-file-reader.js"

/**
 * Structural subset of React Router's `RouteConfigEntry`.
 */
export interface OpenApiRouteEntry {
  caseSensitive?: boolean
  children?: OpenApiRouteEntry[]
  file: string
  id?: string
  index?: boolean
  path?: string
}

export interface WithOpenApiRoutesOptions {
  /**
   * The React Router app directory that route files are relative to.
   */
  appDirectory: string

  /**
   * The qui-docs config. When it sets `openApi.proxy`, the proxy route behind
   * the "Try it" dialog is mounted at `/openapi-proxy`.
   */
  config?: Pick<QuiDocsConfig, "openApi">

  /**
   * Absolute path to the component that renders operation pages.
   */
  operationPage: string
}

/**
 * Adds a `<path>/*` route next to every MDX route whose frontmatter declares
 * `openApi`. The added route renders the generated operation pages. Also
 * mounts the OpenAPI proxy route when the config enables it.
 *
 * @since next-release
 */
export async function withOpenApiRoutes<T extends OpenApiRouteEntry>(
  routes: T[],
  {appDirectory, config, operationPage}: WithOpenApiRoutesOptions,
): Promise<T[]> {
  async function isApiPage(route: T): Promise<boolean> {
    if (!route.file.endsWith(".mdx")) {
      return false
    }
    const contents = await readFile(resolve(appDirectory, route.file), "utf-8")
    return (
      contents.includes("openApi:") && !!parseFrontmatterYaml(contents)?.openApi
    )
  }

  async function visit(entries: T[], parentPath: string): Promise<T[]> {
    const visited = await Promise.all(
      entries.map(async (route): Promise<T[]> => {
        const fullPath = [parentPath, route.path].filter(Boolean).join("/")
        const [children, apiPage] = await Promise.all([
          route.children && visit(route.children as T[], fullPath),
          isApiPage(route),
        ])
        const entry = children ? {...route, children} : route
        if (!apiPage) {
          return [entry]
        }
        // Its operation route would be `/*`, the site's own catch-all.
        if (!fullPath.replaceAll("/", "")) {
          throw new Error(
            `${route.file}: the site's root page can't be an OpenAPI page. Move it to a subpath.`,
          )
        }
        return [
          entry,
          {
            file: operationPage,
            id: `${route.id ?? route.file}/openapi`,
            path: route.path ? `${route.path}/*` : "*",
          } as T,
        ]
      }),
    )
    return visited.flat()
  }

  const visited = await visit(routes, "")
  if (!config?.openApi?.proxy) {
    return visited
  }
  return [
    ...visited,
    {
      file: fileURLToPath(
        new URL("./open-api-proxy-route.js", import.meta.url),
      ),
      id: "openapi-proxy",
      path: "openapi-proxy",
    } as T,
  ]
}
