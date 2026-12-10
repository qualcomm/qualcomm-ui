// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  OPEN_API_PROXY_ERROR_HEADER,
  OPEN_API_PROXY_HEADER_PREFIX,
  OPEN_API_PROXY_METHODS,
  OPEN_API_PROXY_RENAMED_HEADERS,
  OPEN_API_PROXY_STATUS_HEADER,
} from "@qualcomm-ui/mdx-common"

import {toOrigin} from "./origin.js"

export interface OpenApiProxyOptions {
  /**
   * The API servers the proxy may send requests to, as origins such as
   * `https://api.example.com`. A request to any other scheme, host, or port is
   * rejected. Entries can't contain a path.
   */
  allowedServers: string[]

  /**
   * The largest request or response body the proxy accepts, in bytes.
   *
   * @default 10485760
   */
  maxBodySize?: number

  /**
   * How long the proxy waits for the API server to respond, in milliseconds.
   *
   * @default 30000
   */
  timeout?: number
}

/**
 * The JSON body the browser POSTs to the proxy. It describes the request to
 * send to the API server.
 */
export interface OpenApiProxyRequest {
  body?: string
  headers?: Record<string, string>
  method: string
  url: string
}

const redirectStatuses = new Set([301, 302, 303, 307, 308])

const methods = new Set(OPEN_API_PROXY_METHODS)

const hopByHopHeaders = [
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "proxy-connection",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
]

const droppedRequestHeaders = new Set([
  ...hopByHopHeaders,
  "content-length",
  "host",
])

/**
 * `fetch` decodes the body, so the upstream encoding and length no longer
 * describe it. `set-cookie` and `clear-site-data` would otherwise apply to the
 * docs site's origin.
 */
const droppedResponseHeaders = new Set([
  ...hopByHopHeaders,
  "clear-site-data",
  "content-encoding",
  "content-length",
  "set-cookie",
  "set-cookie2",
])

const renamedResponseHeaders = new Set(OPEN_API_PROXY_RENAMED_HEADERS)

class ProxyError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
  }
}

async function readBody(
  stream: ReadableStream<Uint8Array> | null,
  maxBodySize: number,
  tooLarge: () => ProxyError,
): Promise<Uint8Array | null> {
  if (!stream) {
    return null
  }
  const chunks: Uint8Array[] = []
  let size = 0
  for await (const chunk of stream) {
    size += chunk.byteLength
    if (size > maxBodySize) {
      await stream.cancel().catch(() => {})
      throw tooLarge()
    }
    chunks.push(chunk)
  }
  if (!size) {
    return null
  }
  const body = new Uint8Array(size)
  let offset = 0
  for (const chunk of chunks) {
    body.set(chunk, offset)
    offset += chunk.byteLength
  }
  return body
}

function parseEnvelope(value: unknown): OpenApiProxyRequest {
  if (!value || typeof value !== "object") {
    throw new ProxyError(400, "The request body must be a JSON object.")
  }
  const {body, headers, method, url} = value as Record<string, unknown>
  if (typeof method !== "string" || !methods.has(method.toUpperCase())) {
    throw new ProxyError(400, `Unsupported method: ${String(method)}.`)
  }
  if (typeof url !== "string") {
    throw new ProxyError(400, "`url` must be a string.")
  }
  if (body !== undefined && typeof body !== "string") {
    throw new ProxyError(400, "`body` must be a string.")
  }
  if (
    headers !== undefined &&
    (!headers ||
      typeof headers !== "object" ||
      Object.values(headers).some((header) => typeof header !== "string"))
  ) {
    throw new ProxyError(400, "`headers` must map names to strings.")
  }
  return {
    body,
    headers: headers as Record<string, string> | undefined,
    method: method.toUpperCase(),
    url,
  }
}

function isTimeout(error: unknown): boolean {
  return error instanceof DOMException && error.name === "TimeoutError"
}

function errorResponse(error: ProxyError): Response {
  return Response.json(
    {error: error.message},
    {
      headers: {[OPEN_API_PROXY_ERROR_HEADER]: "true"},
      status: error.status,
    },
  )
}

/**
 * Creates the request handler behind the OpenAPI "Try it" dialog. The browser
 * POSTs an {@link OpenApiProxyRequest} describing an API call; the handler
 * sends it to the API server and relays the response.
 *
 * Only servers listed in `allowedServers` can be reached. Redirects are
 * returned rather than followed, as a 200 with their status in
 * {@link OPEN_API_PROXY_STATUS_HEADER} and their `Location` in
 * `x-openapi-proxy-location`. Cookies the API server sets are
 * dropped.
 *
 * @since next-release
 */
export function createOpenApiProxy({
  allowedServers,
  maxBodySize = 10 * 1024 * 1024,
  timeout = 30_000,
}: OpenApiProxyOptions): (request: Request) => Promise<Response> {
  const origins = new Set(allowedServers.map((server) => toOrigin(server)))

  async function proxy(request: Request): Promise<Response> {
    if (request.method !== "POST") {
      throw new ProxyError(405, "The proxy only accepts POST requests.")
    }
    // A cross-origin HTML form can't send this content type, so it can't make
    // the browser render a relayed response as a page of the docs site.
    if (
      !/^application\/json\s*(?:;|$)/i.test(
        request.headers.get("content-type") ?? "",
      )
    ) {
      throw new ProxyError(415, "The proxy only accepts application/json.")
    }
    const raw = await readBody(
      request.body,
      maxBodySize,
      () => new ProxyError(413, "The request body is too large."),
    )
    let envelope: OpenApiProxyRequest
    try {
      envelope = parseEnvelope(
        JSON.parse(new TextDecoder().decode(raw ?? undefined)),
      )
    } catch (error) {
      throw error instanceof ProxyError
        ? error
        : new ProxyError(400, "The request body must be valid JSON.")
    }

    const headers = new Headers()
    for (const [name, value] of Object.entries(envelope.headers ?? {})) {
      if (droppedRequestHeaders.has(name.toLowerCase())) {
        continue
      }
      try {
        headers.set(name, value)
      } catch {
        throw new ProxyError(400, `Invalid header: ${name}.`)
      }
    }

    let target: URL
    try {
      target = new URL(envelope.url)
    } catch {
      throw new ProxyError(400, `Invalid URL: ${envelope.url}.`)
    }
    if (!origins.has(target.origin) || target.username || target.password) {
      throw new ProxyError(
        403,
        `${target.origin} is not in the proxy's allowed servers.`,
      )
    }

    let upstream: Response
    try {
      upstream = await fetch(target, {
        body:
          envelope.method === "GET" || envelope.method === "HEAD"
            ? undefined
            : envelope.body,
        headers,
        method: envelope.method,
        redirect: "manual",
        signal: AbortSignal.timeout(timeout),
      })
    } catch (error) {
      if (isTimeout(error)) {
        throw new ProxyError(504, `${target.origin} did not respond in time.`)
      }
      throw new ProxyError(502, `Could not reach ${target.origin}.`)
    }

    const responseHeaders = new Headers()
    upstream.headers.forEach((value, name) => {
      if (renamedResponseHeaders.has(name)) {
        responseHeaders.set(`${OPEN_API_PROXY_HEADER_PREFIX}${name}`, value)
      } else if (
        !droppedResponseHeaders.has(name) &&
        !name.startsWith(OPEN_API_PROXY_HEADER_PREFIX)
      ) {
        responseHeaders.append(name, value)
      }
    })
    let body: Uint8Array | null
    try {
      body = await readBody(
        upstream.body,
        maxBodySize,
        () => new ProxyError(502, "The response body is too large."),
      )
    } catch (error) {
      if (error instanceof ProxyError) {
        throw error
      }
      if (isTimeout(error)) {
        throw new ProxyError(504, `${target.origin} did not respond in time.`)
      }
      throw new ProxyError(502, `${target.origin} closed the connection.`)
    }
    if (upstream.status < 200 || upstream.status > 599) {
      throw new ProxyError(
        502,
        `${target.origin} responded with status ${upstream.status}, which the proxy can't relay.`,
      )
    }
    const redirect = redirectStatuses.has(upstream.status)
    if (redirect) {
      responseHeaders.set(OPEN_API_PROXY_STATUS_HEADER, String(upstream.status))
    }
    responseHeaders.set(
      "content-security-policy",
      "default-src 'none'; sandbox",
    )
    responseHeaders.set("x-content-type-options", "nosniff")
    return new Response(body as BodyInit | null, {
      headers: responseHeaders,
      status: redirect ? 200 : upstream.status,
      statusText: redirect ? "OK" : upstream.statusText,
    })
  }

  return async (request) => {
    try {
      return await proxy(request)
    } catch (error) {
      if (error instanceof ProxyError) {
        return errorResponse(error)
      }
      console.error(error)
      return errorResponse(
        new ProxyError(500, "The proxy failed to handle the request."),
      )
    }
  }
}
