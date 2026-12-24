// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {describe, expect, test} from "vitest"

import {
  getOpenApiModuleCode,
  getOperationModuleCode,
} from "../open-api/get-module-code.js"

interface LoaderArgs {
  params: Record<string, string | undefined>
  pattern: string
  request: Request
}

function toDataUrl(code: string): string {
  return `data:text/javascript,${encodeURIComponent(code)}`
}

async function getLoader(
  operations: Record<string, unknown>,
  allowedServers: string[] | null = null,
) {
  const code = getOpenApiModuleCode(Object.keys(operations), {
    allowedServers,
    getModuleId: (pathname) =>
      toDataUrl(getOperationModuleCode(operations[pathname])),
  })
  const module = (await import(/* @vite-ignore */ toDataUrl(code))) as {
    loader: (args: LoaderArgs) => Promise<unknown>
  }
  return (pattern: string, splat: string, url = "http://docs.test/") =>
    module.loader({params: {"*": splat}, pattern, request: new Request(url)})
}

describe("getOpenApiModuleCode", () => {
  test("finds the operation from the route pattern and splat", async () => {
    const loader = await getLoader({
      "/api/getMetadata": {slug: "getMetadata"},
      "/api/users-{id}:activate-post": {slug: "users-{id}:activate-post"},
    })
    expect(await loader("/api/*", "getMetadata")).toMatchObject({
      slug: "getMetadata",
    })
    expect(await loader("/api/*", "getMetadata/")).toMatchObject({
      slug: "getMetadata",
    })
    expect(await loader("api/*", "getMetadata")).toMatchObject({
      slug: "getMetadata",
    })
    expect(await loader("/api/*", "users-{id}:activate-post")).toMatchObject({
      slug: "users-{id}:activate-post",
    })
  })

  test("adds the API pathname, the request origin, and no proxy", async () => {
    const loader = await getLoader({"/guide/api/getMetadata": {slug: "a"}})
    expect(await loader("/guide/api/*", "getMetadata")).toEqual({
      api: "/guide/api",
      proxy: null,
      siteOrigin: "http://docs.test",
      slug: "a",
    })
  })

  test("adds the proxy URL, keeping the basename", async () => {
    const loader = await getLoader({"/api/getMetadata": {}}, [
      "https://api.example.com",
    ])
    for (const [url, proxyUrl] of [
      ["http://docs.test/api/getMetadata", "/openapi-proxy"],
      ["http://docs.test/docs/v2/api/getMetadata/", "/docs/v2/openapi-proxy"],
      ["http://docs.test/docs/api/getMetadata.data", "/docs/openapi-proxy"],
    ]) {
      expect(await loader("/api/*", "getMetadata", url)).toMatchObject({
        proxy: {allowedServers: ["https://api.example.com"], url: proxyUrl},
      })
    }
  })

  test("keeps a remote spec's server base", async () => {
    const loader = await getLoader({
      "/api/getMetadata": {serverBase: "https://pets.example.com/openapi.json"},
    })
    expect(await loader("/api/*", "getMetadata")).toMatchObject({
      serverBase: "https://pets.example.com/openapi.json",
    })
  })

  test("responds with a 404 for unknown operations", async () => {
    const loader = await getLoader({"/api/getMetadata": {}})
    for (const splat of ["nope", "constructor", "__proto__"]) {
      const response = (await loader("/api/*", splat)) as Response
      expect(response.status).toBe(404)
      expect(await response.json()).toBeNull()
    }
  })
})

describe("getOperationModuleCode", () => {
  test("exports the operation", async () => {
    const operation = {description: 'Quotes " and\nnewlines', slug: "a"}
    const module = (await import(
      /* @vite-ignore */ toDataUrl(getOperationModuleCode(operation))
    )) as {default: unknown}
    expect(module.default).toEqual(operation)
  })
})
