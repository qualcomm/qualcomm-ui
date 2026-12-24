// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

/**
 * Prefix of the headers the OpenAPI proxy uses to talk to the "Try it" dialog.
 * The proxy drops API server headers with this prefix, so they can't spoof it.
 */
export const OPEN_API_PROXY_HEADER_PREFIX = "x-openapi-proxy-"

/**
 * Set on responses the proxy produced itself, as opposed to responses it
 * relayed from the API server. Their body is `{"error": string}`.
 */
export const OPEN_API_PROXY_ERROR_HEADER = "x-openapi-proxy-error"

/**
 * Carries the status of a relayed redirect, which the proxy answers with a
 * 200: frameworks like React Router treat a 3xx from a route as their own
 * redirect.
 */
export const OPEN_API_PROXY_STATUS_HEADER = "x-openapi-proxy-status"

/**
 * API server headers the proxy relays under {@link OPEN_API_PROXY_HEADER_PREFIX}.
 * It sets its own `content-security-policy` and `x-content-type-options`, and a
 * browser `fetch` would follow a `location`, sending the proxy request itself
 * to the redirect target.
 */
export const OPEN_API_PROXY_RENAMED_HEADERS: readonly string[] = [
  "content-security-policy",
  "location",
  "x-content-type-options",
]

/**
 * The HTTP methods the proxy sends.
 */
export const OPEN_API_PROXY_METHODS: readonly string[] = [
  "DELETE",
  "GET",
  "HEAD",
  "OPTIONS",
  "PATCH",
  "POST",
  "PUT",
  "QUERY",
]
