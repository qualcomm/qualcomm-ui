// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {createServer, type IncomingMessage, type Server} from "node:http"
import type {AddressInfo} from "node:net"
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
  vi,
} from "vitest"

import {
  OPEN_API_PROXY_ERROR_HEADER,
  OPEN_API_PROXY_STATUS_HEADER,
} from "@qualcomm-ui/mdx-common"

import {
  createOpenApiProxy,
  type OpenApiProxyRequest,
} from "../open-api-proxy.js"

interface Received {
  body: string
  headers: IncomingMessage["headers"]
  method: string
  url: string
}

describe("createOpenApiProxy", () => {
  let server: Server
  let origin: string
  let received: Received[] = []

  beforeAll(async () => {
    server = createServer((req, res) => {
      let body = ""
      req.on("data", (chunk) => (body += chunk))
      req.on("end", () => {
        received.push({
          body,
          headers: req.headers,
          method: req.method ?? "",
          url: req.url ?? "",
        })
        if (req.url === "/redirect") {
          res.writeHead(302, {location: "http://169.254.169.254/"}).end()
          return
        }
        if (req.url === "/cookie") {
          res
            .writeHead(200, {
              "clear-site-data": '"*"',
              "set-cookie": "session=1",
              "x-openapi-proxy-error": "true",
              "x-openapi-proxy-location": "http://169.254.169.254/",
              "x-request-id": "42",
            })
            .end("ok")
          return
        }
        if (req.url === "/large") {
          res.end("x".repeat(2048))
          return
        }
        if (req.url === "/slow") {
          setTimeout(() => res.end("late"), 500)
          return
        }
        if (req.url === "/csp") {
          res
            .writeHead(200, {
              "content-security-policy": "frame-ancestors 'self'",
              "x-content-type-options": "nosniff-upstream",
            })
            .end("ok")
          return
        }
        if (req.url === "/odd-status") {
          res.writeHead(999).end("odd")
          return
        }
        if (req.url === "/empty") {
          res.writeHead(204).end()
          return
        }
        res.writeHead(201, {"content-type": "application/json"})
        res.end(JSON.stringify({pet: "rex"}))
      })
    })
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
    origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  })

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve))
  })

  beforeEach(() => {
    received = []
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  function send(
    envelope: OpenApiProxyRequest | string,
    init: RequestInit = {},
  ): Request {
    return new Request("http://docs.test/openapi-proxy", {
      body: typeof envelope === "string" ? envelope : JSON.stringify(envelope),
      method: "POST",
      ...init,
      headers: {"content-type": "application/json", ...init.headers},
    })
  }

  test("forwards the described request and relays the response", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(
      send({
        body: '{"name":"rex"}',
        headers: {"content-type": "application/json", "x-api-key": "secret"},
        method: "post",
        url: `${origin}/pets?limit=1`,
      }),
    )

    expect(response.status).toBe(201)
    expect(response.headers.get("content-type")).toBe("application/json")
    expect(response.headers.has(OPEN_API_PROXY_ERROR_HEADER)).toBe(false)
    expect(await response.json()).toEqual({pet: "rex"})
    expect(received).toHaveLength(1)
    expect(received[0]).toMatchObject({
      body: '{"name":"rex"}',
      method: "POST",
      url: "/pets?limit=1",
    })
    expect(received[0].headers["x-api-key"]).toBe("secret")
  })

  test("does not forward the proxy request's own cookies", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    await proxy(
      send(
        {method: "GET", url: `${origin}/pets`},
        {headers: {cookie: "docs-session=1"}},
      ),
    )

    expect(received[0].headers.cookie).toBeUndefined()
  })

  test("drops the host and hop-by-hop headers the caller sets", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    await proxy(
      send({
        headers: {host: "internal.test", "proxy-authorization": "Basic x"},
        method: "GET",
        url: `${origin}/pets`,
      }),
    )

    expect(received[0].headers.host).toBe(new URL(origin).host)
    expect(received[0].headers["proxy-authorization"]).toBeUndefined()
  })

  test.each([
    ["another port", "http://127.0.0.1:1/pets"],
    ["another scheme", () => `${origin.replace("http:", "https:")}/pets`],
    ["another host", "http://localhost:5432/"],
    ["a subdomain", "http://evil.127.0.0.1.nip.io/"],
    ["credentials in the URL", () => origin.replace("//", "//user:pw@")],
  ])("rejects %s", async (_, url) => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(
      send({method: "GET", url: typeof url === "function" ? url() : url}),
    )

    expect(response.status).toBe(403)
    expect(response.headers.get(OPEN_API_PROXY_ERROR_HEADER)).toBe("true")
    expect(received).toHaveLength(0)
  })

  test("returns redirects instead of following them", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(
      send({method: "GET", url: `${origin}/redirect`}),
    )

    expect(response.status).toBe(200)
    expect(response.headers.get(OPEN_API_PROXY_STATUS_HEADER)).toBe("302")
    expect(response.headers.has("location")).toBe(false)
    expect(response.headers.get("x-openapi-proxy-location")).toBe(
      "http://169.254.169.254/",
    )
    expect(received).toHaveLength(1)
  })

  test("drops headers that would affect the docs site or spoof the proxy", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(send({method: "GET", url: `${origin}/cookie`}))

    expect(response.headers.has("set-cookie")).toBe(false)
    expect(response.headers.has("clear-site-data")).toBe(false)
    expect(response.headers.has(OPEN_API_PROXY_ERROR_HEADER)).toBe(false)
    expect(response.headers.has("x-openapi-proxy-location")).toBe(false)
    expect(response.headers.get("x-request-id")).toBe("42")
  })

  test("relays empty responses", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(
      send({method: "DELETE", url: `${origin}/empty`}),
    )

    expect(response.status).toBe(204)
    expect(await response.text()).toBe("")
  })

  test("rejects responses larger than maxBodySize", async () => {
    const proxy = createOpenApiProxy({
      allowedServers: [origin],
      maxBodySize: 1024,
    })
    const response = await proxy(send({method: "GET", url: `${origin}/large`}))

    expect(response.status).toBe(502)
    expect(response.headers.get(OPEN_API_PROXY_ERROR_HEADER)).toBe("true")
  })

  test("rejects requests larger than maxBodySize", async () => {
    const proxy = createOpenApiProxy({
      allowedServers: [origin],
      maxBodySize: 1024,
    })
    const response = await proxy(
      send({body: "x".repeat(2048), method: "POST", url: `${origin}/pets`}),
    )

    expect(response.status).toBe(413)
    expect(received).toHaveLength(0)
  })

  test("times out slow API servers", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin], timeout: 50})
    const response = await proxy(send({method: "GET", url: `${origin}/slow`}))

    expect(response.status).toBe(504)
    expect(response.headers.get(OPEN_API_PROXY_ERROR_HEADER)).toBe("true")
  })

  test("reports unreachable API servers", async () => {
    const proxy = createOpenApiProxy({allowedServers: ["http://127.0.0.1:1"]})
    const response = await proxy(
      send({method: "GET", url: "http://127.0.0.1:1/pets"}),
    )

    expect(response.status).toBe(502)
    expect(response.headers.get(OPEN_API_PROXY_ERROR_HEADER)).toBe("true")
  })

  test("rejects requests that aren't JSON, like form submissions", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(
      send(
        {method: "GET", url: `${origin}/pets`},
        {headers: {"content-type": "text/plain"}},
      ),
    )

    expect(response.status).toBe(415)
    expect(received).toHaveLength(0)
  })

  test("keeps relayed responses from running as a page", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(send({method: "GET", url: `${origin}/pets`}))

    expect(response.headers.get("content-security-policy")).toContain("sandbox")
    expect(response.headers.get("x-content-type-options")).toBe("nosniff")
  })

  test("relays the security headers the proxy overrides under its prefix", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(send({method: "GET", url: `${origin}/csp`}))

    expect(response.headers.get("content-security-policy")).toContain("sandbox")
    expect(
      response.headers.get("x-openapi-proxy-content-security-policy"),
    ).toBe("frame-ancestors 'self'")
    expect(response.headers.get("x-openapi-proxy-x-content-type-options")).toBe(
      "nosniff-upstream",
    )
  })

  test("reports statuses it can't relay as a proxy error", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(
      send({method: "GET", url: `${origin}/odd-status`}),
    )

    expect(response.status).toBe(502)
    expect(response.headers.get(OPEN_API_PROXY_ERROR_HEADER)).toBe("true")
  })

  test("reports unexpected failures as a proxy error", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      status: 200,
    } as Response)
    vi.spyOn(console, "error").mockImplementationOnce(() => {})
    const response = await proxy(send({method: "GET", url: `${origin}/pets`}))

    expect(response.status).toBe(500)
    expect(response.headers.get(OPEN_API_PROXY_ERROR_HEADER)).toBe("true")
  })

  test("only accepts POST", async () => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(new Request("http://docs.test/openapi-proxy"))

    expect(response.status).toBe(405)
  })

  test.each([
    ["invalid JSON", "{"],
    ["a non-object", "42"],
    [
      "an unsupported method",
      JSON.stringify({method: "CONNECT", url: "https://api.example.com"}),
    ],
    ["a missing url", JSON.stringify({method: "GET"})],
    ["an invalid url", JSON.stringify({method: "GET", url: "not a url"})],
    [
      "an invalid header name",
      JSON.stringify({
        headers: {"bad name": "x"},
        method: "GET",
        url: "https://api.example.com",
      }),
    ],
    [
      "an invalid header value",
      JSON.stringify({
        headers: {"x-a": "a\nb"},
        method: "GET",
        url: "https://api.example.com",
      }),
    ],
    [
      "a non-string body",
      JSON.stringify({
        body: {},
        method: "POST",
        url: "https://api.example.com",
      }),
    ],
    [
      "non-string headers",
      JSON.stringify({
        headers: {a: 1},
        method: "GET",
        url: "https://api.example.com",
      }),
    ],
  ])("rejects %s with 400", async (_, body) => {
    const proxy = createOpenApiProxy({allowedServers: [origin]})
    const response = await proxy(send(body))

    expect(response.status).toBe(400)
    expect(await response.json()).toHaveProperty("error")
    expect(received).toHaveLength(0)
  })

  test.each([
    ["a path", "https://api.example.com/v1"],
    ["a non-http scheme", "ftp://api.example.com"],
    ["an invalid URL", "api.example.com"],
  ])("throws when an allowed server has %s", (_, server) => {
    expect(() => createOpenApiProxy({allowedServers: [server]})).toThrow(
      "allowedServers",
    )
  })

  test("accepts an allowed server with a trailing slash", async () => {
    const proxy = createOpenApiProxy({allowedServers: [`${origin}/`]})
    const response = await proxy(send({method: "GET", url: `${origin}/pets`}))

    expect(response.status).toBe(201)
  })
})
