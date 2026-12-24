// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

/**
 * Why `server` can't be an allowed server of the OpenAPI proxy, or
 * `undefined` when it's a valid origin.
 */
export function getOriginError(server: string): string | undefined {
  if (!URL.canParse(server)) {
    return `"${server}" is not a valid URL.`
  }
  const url = new URL(server)
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return `"${server}" must use http or https.`
  }
  if (url.pathname !== "/" || url.search || url.hash || url.username) {
    return `"${server}" must be an origin without a path, such as "${url.origin}".`
  }
  return undefined
}

/**
 * @param source names the setting in the error thrown for an invalid server.
 */
export function toOrigin(server: string, source = "allowedServers"): string {
  const error = getOriginError(server)
  if (error) {
    throw new Error(`${source}: ${error}`)
  }
  return new URL(server).origin
}
