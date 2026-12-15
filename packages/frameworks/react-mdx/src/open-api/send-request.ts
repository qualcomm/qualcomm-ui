// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {OPEN_API_PROXY_ERROR_HEADER} from "@qualcomm-ui/mdx-common"

import type {TryItRequest} from "./build-request.js"

export interface TryItResponse {
  body: string
  headers: [string, string][]
  kind: "response"
  status: number
  statusText: string
}

export type TryItResult = TryItResponse | {kind: "error"; message: string}

/**
 * Sends the request through the OpenAPI proxy. Throws an `AbortError` when
 * `signal` aborts.
 */
export async function sendRequest(
  proxyUrl: string,
  request: TryItRequest,
  signal: AbortSignal,
): Promise<TryItResult> {
  let response: Response
  try {
    response = await fetch(proxyUrl, {
      body: JSON.stringify(request),
      headers: {"Content-Type": "application/json"},
      method: "POST",
      signal,
    })
  } catch (error) {
    if (signal.aborted) {
      throw error
    }
    return {kind: "error", message: "Could not reach the proxy."}
  }
  if (response.headers.get(OPEN_API_PROXY_ERROR_HEADER)) {
    const {error} = (await response.json().catch(() => ({}))) as {
      error?: string
    }
    return {kind: "error", message: error ?? "The proxy rejected the request."}
  }
  return {
    body: await response.text(),
    headers: [...response.headers],
    kind: "response",
    status: response.status,
    statusText: response.statusText,
  }
}
