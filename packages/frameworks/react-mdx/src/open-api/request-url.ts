// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {Root} from "hast"

export interface OpenApiServer {
  description?: Root
  url?: string
  variables?: Record<string, {default?: string; enum?: string[]}>
}

/**
 * @param values server variable values; missing ones fall back to the default.
 * @param base the URL a relative server URL is relative to.
 */
export function getServerUrl(
  server: OpenApiServer | undefined,
  values: Record<string, string> = {},
  base?: string,
): string {
  let url = (server?.url ?? "https://api.example.com").replace(
    /\{([^}]+)\}/g,
    (placeholder, name: string) =>
      values[name] ?? server?.variables?.[name]?.default ?? placeholder,
  )
  if (base && !/^[a-z][\w+.-]*:/i.test(url) && URL.canParse(url, base)) {
    url = new URL(url, base).href
  }
  return url.replace(/\/$/, "")
}

export function toParameterValue(value: unknown): string {
  if (value === undefined || value === null) {
    return ""
  }
  return typeof value === "string" ? value : JSON.stringify(value)
}

/**
 * OpenAPI's default `form` style: arrays and objects repeat their keys when
 * exploded, and are comma-separated otherwise.
 */
export function appendQuery(
  query: URLSearchParams,
  name: string,
  value: unknown,
  explode: boolean,
): void {
  if (Array.isArray(value)) {
    if (explode) {
      for (const item of value) {
        query.append(name, toParameterValue(item))
      }
    } else {
      query.append(name, value.map(toParameterValue).join(","))
    }
  } else if (value !== null && typeof value === "object") {
    const entries = Object.entries(value)
    if (explode) {
      for (const [key, item] of entries) {
        query.append(key, toParameterValue(item))
      }
    } else {
      query.append(name, entries.flat().map(toParameterValue).join(","))
    }
  } else {
    query.append(name, toParameterValue(value))
  }
}

/**
 * OpenAPI's `simple` style, the default for path and header parameters: comma
 * separated, with exploded objects as `key=value` pairs.
 */
export function serializeSimple(
  value: unknown,
  explode: boolean,
  encode = false,
): string {
  const format = (item: unknown) =>
    encode ? encodeURIComponent(toParameterValue(item)) : toParameterValue(item)
  if (Array.isArray(value)) {
    return value.map(format).join(",")
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value)
      .map(([key, item]) =>
        explode
          ? `${format(key)}=${format(item)}`
          : `${format(key)},${format(item)}`,
      )
      .join(",")
  }
  return format(value)
}
