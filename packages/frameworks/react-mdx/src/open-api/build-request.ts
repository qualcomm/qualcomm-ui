// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {isJsonMediaType} from "./get-example.js"
import type {OpenApiParameter} from "./parameters.js"
import {appendQuery, serializeSimple} from "./request-url.js"
import type {JsonSchema} from "./schema-type.js"

/**
 * A value to send for an authentication scheme, e.g. an API key header.
 */
export interface TryItCredential {
  in: "cookie" | "header" | "query"
  name: string
  value: string
}

export interface TryItInput {
  body?: {contentType: string; required?: boolean; text: string}
  credentials?: TryItCredential[]
  /**
   * Headers the user added, one `Name: value` per line. Sent last, so they
   * override the others.
   */
  extraHeaders?: string
  method: string
  parameters: OpenApiParameter[]
  path: string
  serverUrl: string
  /**
   * What the user typed, keyed by {@link getParameterKey}.
   */
  values: Record<string, string>
}

export interface TryItRequest {
  body?: string
  headers: Record<string, string>
  method: string
  url: string
}

export interface TryItError {
  /**
   * The {@link getParameterKey} of the field, or `body`, `headers` or
   * `server`.
   */
  key: string
  message: string
}

export type TryItBuildResult =
  | {errors: TryItError[]; request?: never}
  | {errors?: never; request: TryItRequest}

/**
 * Header parameters with these names are ignored, per the OpenAPI spec.
 */
const reservedHeaders = new Set(["accept", "authorization", "content-type"])

const defaultStyles: Record<string, string> = {
  cookie: "form",
  header: "simple",
  path: "simple",
  query: "form",
}

/**
 * Header parameters the spec says to ignore, which the dialog doesn't offer.
 */
export function isIgnoredParameter(parameter: {
  in: string
  name: string
}): boolean {
  return (
    parameter.in === "header" &&
    reservedHeaders.has(parameter.name.toLowerCase())
  )
}

const headerName = /^[!#$%&'*+.^_`|~\w-]+$/

/**
 * Parses `Name: value` lines. Blank lines are skipped.
 */
export function parseHeaderLines(
  text: string,
):
  | {error: string; headers?: never}
  | {error?: never; headers: [string, string][]} {
  const headers: [string, string][] = []
  for (const [index, line] of text.split("\n").entries()) {
    if (!line.trim()) {
      continue
    }
    const colon = line.indexOf(":")
    const name = line.slice(0, colon).trim()
    if (colon < 0 || !headerName.test(name)) {
      return {error: `Line ${index + 1}: expected "Name: value".`}
    }
    headers.push([name, line.slice(colon + 1).trim()])
  }
  return {headers}
}

export function getParameterKey(parameter: {in: string; name: string}): string {
  return `${parameter.in}:${parameter.name}`
}

function isStructured(schema: JsonSchema | undefined): boolean {
  const type = schema?.type
  const types = Array.isArray(type) ? type : [type]
  return types.includes("array") || types.includes("object")
}

/**
 * Keeps the characters a path segment allows, so the `;`, `=` and `,` of a
 * `matrix` or `label` value stay delimiters.
 */
function encodePathText(text: string): string {
  return text.replace(/[^\w\-.~!$&'()*+,;=:@]/gu, encodeURIComponent)
}

/**
 * Only encodes what a cookie value can't contain, since servers don't
 * necessarily decode cookies.
 */
function encodeCookieValue(value: string): string {
  return value.replace(/[\s",;\\%]/gu, encodeURIComponent)
}

/**
 * Builds the request the "Try it" dialog sends. Empty optional fields are
 * left out. Array and object values are entered as JSON. Parameters with a
 * non-default `style` or a `content` map are sent as typed, with only the
 * characters their location can't contain percent-encoded.
 */
export function buildRequest({
  body,
  credentials = [],
  extraHeaders = "",
  method,
  parameters,
  path,
  serverUrl,
  values,
}: TryItInput): TryItBuildResult {
  const errors: TryItError[] = []
  if (!URL.canParse(serverUrl) || !/^https?:/.test(serverUrl)) {
    errors.push({key: "server", message: "Needs an absolute http(s) URL."})
  }

  let resolvedPath = path
  const query = new URLSearchParams()
  const headers = new Map<string, [string, string]>()
  const cookies = new Map<string, string>()

  for (const parameter of parameters) {
    if (isIgnoredParameter(parameter)) {
      continue
    }
    const key = getParameterKey(parameter)
    const text = values[key] ?? ""
    if (!text) {
      if (parameter.required) {
        errors.push({key, message: "Required."})
      }
      continue
    }
    const raw =
      !!parameter.content ||
      (parameter.style ?? defaultStyles[parameter.in]) !==
        defaultStyles[parameter.in]
    let value: unknown = text
    if (!raw && isStructured(parameter.schema)) {
      try {
        value = JSON.parse(text)
      } catch {
        errors.push({key, message: "Enter a JSON array or object."})
        continue
      }
    }

    if (parameter.in === "path") {
      resolvedPath = resolvedPath.replaceAll(
        `{${parameter.name}}`,
        raw
          ? encodePathText(text)
          : serializeSimple(value, parameter.explode ?? false, true),
      )
    } else if (parameter.in === "query") {
      if (raw) {
        query.append(parameter.name, text)
      } else {
        appendQuery(query, parameter.name, value, parameter.explode ?? true)
      }
    } else if (parameter.in === "header") {
      headers.set(parameter.name.toLowerCase(), [
        parameter.name,
        raw ? text : serializeSimple(value, parameter.explode ?? false),
      ])
    } else if (parameter.in === "cookie") {
      cookies.set(parameter.name, raw ? text : serializeSimple(value, false))
    }
  }

  let requestBody: string | undefined
  if (body?.text) {
    if (isJsonMediaType(body.contentType)) {
      try {
        JSON.parse(body.text)
      } catch (error) {
        errors.push({key: "body", message: (error as Error).message})
      }
    }
    requestBody = body.text
    headers.set("content-type", ["Content-Type", body.contentType])
  } else if (body?.required) {
    errors.push({key: "body", message: "Required."})
  }

  for (const credential of credentials) {
    if (credential.in === "header") {
      headers.set(credential.name.toLowerCase(), [
        credential.name,
        credential.value,
      ])
    } else if (credential.in === "query") {
      query.set(credential.name, credential.value)
    } else {
      cookies.set(credential.name, credential.value)
    }
  }
  if (cookies.size) {
    headers.set("cookie", [
      "Cookie",
      [...cookies]
        .map(([name, value]) => `${name}=${encodeCookieValue(value)}`)
        .join("; "),
    ])
  }

  const extra = parseHeaderLines(extraHeaders)
  if (extra.error) {
    errors.push({key: "headers", message: extra.error})
  }
  for (const [name, value] of extra.headers ?? []) {
    headers.set(name.toLowerCase(), [name, value])
  }

  if (errors.length) {
    return {errors}
  }
  const search = query.size ? `?${query}` : ""
  return {
    request: {
      body: requestBody,
      headers: Object.fromEntries(headers.values()),
      method: method.toUpperCase(),
      url: serverUrl.replace(/\/$/, "") + resolvedPath + search,
    },
  }
}
