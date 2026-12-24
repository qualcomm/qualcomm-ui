// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {TryItCredential} from "./build-request.js"
import {toBase64} from "./send-request.js"

/**
 * A security scheme an operation requires, as the docs plugin resolves it.
 * `scheme` is `null` when the spec doesn't define it.
 */
export interface OpenApiSecuritySchemeUse {
  name: string
  scheme: Record<string, unknown> | null
  scopes: string[]
}

/**
 * The inputs a scheme needs. `unsupported` schemes, like HTTP digest or mutual
 * TLS, can't be sent from the dialog.
 */
export type AuthInputKind = "apiKey" | "basic" | "bearer" | "unsupported"

/**
 * What the user entered for a scheme. Basic auth uses `username` and
 * `password`; the other kinds use `value`.
 */
export interface AuthValue {
  password?: string
  username?: string
  value?: string
}

export function getAuthInputKind(
  scheme: OpenApiSecuritySchemeUse["scheme"],
): AuthInputKind {
  const type = scheme?.type
  if (
    type === "apiKey" &&
    ["cookie", "header", "query"].includes(String(scheme?.in))
  ) {
    return "apiKey"
  }
  if (type === "http") {
    const httpScheme = String(scheme?.scheme).toLowerCase()
    if (httpScheme === "basic") {
      return "basic"
    }
    if (httpScheme === "bearer") {
      return "bearer"
    }
  }
  if (type === "oauth2" || type === "openIdConnect") {
    return "bearer"
  }
  return "unsupported"
}

/**
 * The credentials to send for one security alternative. Schemes without a
 * value are left out.
 */
export function getCredentials(
  alternative: OpenApiSecuritySchemeUse[],
  values: Record<string, AuthValue>,
): TryItCredential[] {
  return alternative.flatMap(({name, scheme}): TryItCredential[] => {
    const value = values[name] ?? {}
    switch (getAuthInputKind(scheme)) {
      case "apiKey":
        return value.value
          ? [
              {
                in: scheme!.in as TryItCredential["in"],
                name: String(scheme!.name),
                value: value.value,
              },
            ]
          : []
      case "basic":
        return value.username || value.password
          ? [
              {
                in: "header",
                name: "Authorization",
                value: `Basic ${toBase64(
                  new TextEncoder().encode(
                    `${value.username ?? ""}:${value.password ?? ""}`,
                  ),
                )}`,
              },
            ]
          : []
      case "bearer":
        return value.value
          ? [
              {
                in: "header",
                name: "Authorization",
                value: `Bearer ${value.value}`,
              },
            ]
          : []
      default:
        return []
    }
  })
}

/**
 * Drops the schemes whose fields are all empty, so cleared fields don't count
 * as entered credentials.
 */
export function omitEmptyAuthValues(
  values: Record<string, AuthValue>,
): Record<string, AuthValue> {
  return Object.fromEntries(
    Object.entries(values).filter(([, value]) =>
      Object.values(value).some(Boolean),
    ),
  )
}

function getStorageKey(api: string, kind = "auth"): string {
  return `qui-docs-openapi-${kind}:${api}`
}

/**
 * Credentials live in `sessionStorage`, per API: they survive reloads and
 * moving between operations, and are gone when the tab closes.
 */
export function loadAuthValues(api: string): Record<string, AuthValue> {
  try {
    return JSON.parse(
      sessionStorage.getItem(getStorageKey(api)) ?? "{}",
    ) as Record<string, AuthValue>
  } catch {
    return {}
  }
}

export function saveAuthValues(
  api: string,
  values: Record<string, AuthValue>,
): void {
  try {
    if (Object.keys(values).length) {
      sessionStorage.setItem(getStorageKey(api), JSON.stringify(values))
    } else {
      sessionStorage.removeItem(getStorageKey(api))
    }
  } catch {
    // Storage can be unavailable, e.g. in some private browsing modes.
  }
}

/**
 * The additional headers, kept like credentials since they often carry one.
 */
export function loadExtraHeaders(api: string): string {
  try {
    return sessionStorage.getItem(getStorageKey(api, "headers")) ?? ""
  } catch {
    return ""
  }
}

export function saveExtraHeaders(api: string, text: string): void {
  try {
    if (text.trim()) {
      sessionStorage.setItem(getStorageKey(api, "headers"), text)
    } else {
      sessionStorage.removeItem(getStorageKey(api, "headers"))
    }
  } catch {
    // Storage can be unavailable, e.g. in some private browsing modes.
  }
}

export function getAlternativeLabel(
  alternative: OpenApiSecuritySchemeUse[],
): string {
  return alternative.length
    ? alternative.map(({name}) => name).join(" + ")
    : "No authentication"
}

/**
 * The credential with its secret replaced, for showing the sent request. The
 * scheme of an `Authorization` header, like `Bearer`, stays readable.
 */
export function maskCredential(credential: TryItCredential): TryItCredential {
  const scheme =
    credential.name.toLowerCase() === "authorization"
      ? (/^\S+ /.exec(credential.value)?.[0] ?? "")
      : ""
  return {...credential, value: `${scheme}********`}
}

const secretHeaders = new Set([
  "authorization",
  "cookie",
  "proxy-authorization",
])

/**
 * Masks the values of the credential headers among `Name: value` lines.
 */
export function maskHeaderLines(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      const colon = line.indexOf(":")
      const name = line.slice(0, colon).trim()
      return colon > 0 && secretHeaders.has(name.toLowerCase())
        ? `${name}: ${maskCredential({in: "header", name, value: line.slice(colon + 1).trim()}).value}`
        : line
    })
    .join("\n")
}
