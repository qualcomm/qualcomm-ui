// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {afterEach, describe, expect, test} from "vitest"

import {
  getAlternativeLabel,
  getCredentials,
  loadAuthValues,
  loadExtraHeaders,
  maskCredential,
  maskHeaderLines,
  omitEmptyAuthValues,
  type OpenApiSecuritySchemeUse,
  saveAuthValues,
  saveExtraHeaders,
} from "./auth.js"

function use(
  name: string,
  scheme: Record<string, unknown> | null,
): OpenApiSecuritySchemeUse {
  return {name, scheme, scopes: []}
}

describe("getCredentials", () => {
  test("sends API keys where the scheme says", () => {
    expect(
      getCredentials(
        [
          use("Header", {in: "header", name: "X-Key", type: "apiKey"}),
          use("Query", {in: "query", name: "key", type: "apiKey"}),
          use("Cookie", {in: "cookie", name: "sid", type: "apiKey"}),
        ],
        {Cookie: {value: "c"}, Header: {value: "h"}, Query: {value: "q"}},
      ),
    ).toEqual([
      {in: "header", name: "X-Key", value: "h"},
      {in: "query", name: "key", value: "q"},
      {in: "cookie", name: "sid", value: "c"},
    ])
  })

  test("sends bearer tokens, including for OAuth 2 and OpenID Connect", () => {
    for (const scheme of [
      {scheme: "Bearer", type: "http"},
      {type: "oauth2"},
      {type: "openIdConnect"},
    ]) {
      expect(
        getCredentials([use("Auth", scheme)], {Auth: {value: "t"}}),
      ).toEqual([{in: "header", name: "Authorization", value: "Bearer t"}])
    }
  })

  test("encodes basic credentials as UTF-8", () => {
    expect(
      getCredentials([use("Basic", {scheme: "basic", type: "http"})], {
        Basic: {password: "pässword", username: "olaf"},
      }),
    ).toEqual([
      {
        in: "header",
        name: "Authorization",
        value: "Basic b2xhZjpww6Rzc3dvcmQ=",
      },
    ])
  })

  test("leaves out empty and unsupported schemes", () => {
    expect(
      getCredentials(
        [
          use("Key", {in: "header", name: "X-Key", type: "apiKey"}),
          use("Digest", {scheme: "digest", type: "http"}),
          use("Missing", null),
        ],
        {Digest: {value: "x"}, Missing: {value: "x"}},
      ),
    ).toEqual([])
  })
})

describe("getAlternativeLabel", () => {
  test("names the schemes, or says there's no authentication", () => {
    expect(getAlternativeLabel([use("A", null), use("B", null)])).toBe("A + B")
    expect(getAlternativeLabel([])).toBe("No authentication")
  })
})

describe("maskCredential", () => {
  test("hides the secret but keeps the Authorization scheme", () => {
    expect(
      maskCredential({in: "header", name: "Authorization", value: "Bearer t"}),
    ).toEqual({in: "header", name: "Authorization", value: "Bearer ********"})
    expect(maskCredential({in: "query", name: "key", value: "k 1"})).toEqual({
      in: "query",
      name: "key",
      value: "********",
    })
  })
})

describe("maskHeaderLines", () => {
  test("masks credential headers only", () => {
    expect(
      maskHeaderLines("Authorization: Bearer t\nCookie: a=1\nX-Trace: abc"),
    ).toBe("Authorization: Bearer ********\nCookie: ********\nX-Trace: abc")
  })
})

describe("omitEmptyAuthValues", () => {
  test("drops schemes whose fields are all empty", () => {
    expect(
      omitEmptyAuthValues({
        Basic: {password: "", username: "u"},
        Cleared: {value: ""},
      }),
    ).toEqual({Basic: {password: "", username: "u"}})
  })
})

describe("auth storage", () => {
  afterEach(() => sessionStorage.clear())

  test("keeps credentials per API", () => {
    saveAuthValues("/a", {Key: {value: "1"}})
    expect(loadAuthValues("/a")).toEqual({Key: {value: "1"}})
    expect(loadAuthValues("/b")).toEqual({})
  })

  test("keeps the extra headers per API and drops blank ones", () => {
    saveExtraHeaders("/a", "X-Trace: 1")
    expect(loadExtraHeaders("/a")).toBe("X-Trace: 1")
    expect(loadExtraHeaders("/b")).toBe("")
    saveExtraHeaders("/a", "  ")
    expect(sessionStorage.length).toBe(0)
  })

  test("removes the entry when there's nothing left", () => {
    saveAuthValues("/a", {Key: {value: "1"}})
    saveAuthValues("/a", {})
    expect(sessionStorage.length).toBe(0)
  })
})
