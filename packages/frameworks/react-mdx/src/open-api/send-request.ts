// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  OPEN_API_PROXY_ERROR_HEADER,
  OPEN_API_PROXY_STATUS_HEADER,
} from "@qualcomm-ui/mdx-common"

import type {TryItRequest} from "./build-request.js"

export interface TryItResponse {
  /**
   * `null` for binary content, like images.
   */
  body: string | null
  /**
   * Round trip through the proxy, in milliseconds.
   */
  elapsed: number
  headers: [string, string][]
  /**
   * A `data:` URL, set for image content.
   */
  image?: string
  kind: "response"
  size: number
  status: number
  statusText: string
}

export type TryItResult = TryItResponse | {kind: "error"; message: string}

/**
 * `undefined` when `text` isn't valid JSON.
 */
export function parseJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

export function toBase64(bytes: Uint8Array): string {
  let binary = ""
  for (let start = 0; start < bytes.length; start += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(start, start + 0x8000))
  }
  return btoa(binary)
}

const binaryContentType =
  /^(?:audio|font|image|video)\/|\/(?:octet-stream|pdf|zip|gzip|wasm)\b/i

/**
 * Sends the request through the OpenAPI proxy. Throws an `AbortError` when
 * `signal` aborts.
 */
export async function sendRequest(
  proxyUrl: string,
  request: TryItRequest,
  signal: AbortSignal,
): Promise<TryItResult> {
  const start = performance.now()
  let response: Response
  let bytes: ArrayBuffer
  try {
    response = await fetch(proxyUrl, {
      body: JSON.stringify(request),
      headers: {"Content-Type": "application/json"},
      method: "POST",
      signal,
    })
    bytes = await response.arrayBuffer()
  } catch (error) {
    if (signal.aborted) {
      throw error
    }
    return {kind: "error", message: "Could not reach the proxy."}
  }
  const elapsed = Math.round(performance.now() - start)

  if (response.headers.get(OPEN_API_PROXY_ERROR_HEADER)) {
    const parsed = parseJson(new TextDecoder().decode(bytes)) as
      | {error?: string}
      | undefined
    return {
      kind: "error",
      message: parsed?.error ?? "The proxy rejected the request.",
    }
  }
  const contentType = response.headers.get("content-type") ?? ""
  const redirectStatus = response.headers.get(OPEN_API_PROXY_STATUS_HEADER)
  return {
    body: binaryContentType.test(contentType)
      ? null
      : new TextDecoder().decode(bytes),
    elapsed,
    headers: [...response.headers],
    image: /^image\//i.test(contentType)
      ? `data:${contentType};base64,${toBase64(new Uint8Array(bytes))}`
      : undefined,
    kind: "response",
    size: bytes.byteLength,
    status: redirectStatus ? Number(redirectStatus) : response.status,
    statusText: redirectStatus ? "" : response.statusText,
  }
}
