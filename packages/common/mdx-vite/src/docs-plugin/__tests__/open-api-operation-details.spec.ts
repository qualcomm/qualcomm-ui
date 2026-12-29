// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {describe, expect, test} from "vitest"

import {resolveOperation} from "../open-api/get-operation-details.js"
import {getOperations} from "../open-api/get-operations.js"

const document = {
  components: {
    parameters: {PetId: {in: "path", name: "petId", required: true}},
  },
  paths: {
    "/pet/{petId}": {
      get: {
        description: "Returns a single pet.",
        operationId: "getPetById",
        parameters: [{in: "query", name: "expand"}],
      },
      parameters: [{$ref: "#/components/parameters/PetId"}],
      put: {
        operationId: "updatePet",
        parameters: [{description: "Own", in: "path", name: "petId"}],
        servers: [{url: "https://write.example.com"}],
      },
    },
  },
  servers: [{url: "https://api.example.com"}],
}

function details(slug: string) {
  const operation = getOperations(document).find((op) => op.slug === slug)!
  return resolveOperation(document, operation)
}

describe("resolveOperation", () => {
  test("keeps the operation fields and the spec fields", () => {
    expect(details("getPetById")).toMatchObject({
      method: "get",
      path: "/pet/{petId}",
      slug: "getPetById",
    })
  })

  test("prepends path-level parameters, with refs inlined", () => {
    expect(details("getPetById").parameters).toEqual([
      {in: "path", name: "petId", required: true},
      {in: "query", name: "expand"},
    ])
  })

  test("lets an operation parameter override the path-level one", () => {
    expect(details("updatePet").parameters).toEqual([
      {description: expect.anything(), in: "path", name: "petId"},
    ])
  })

  test("uses the closest servers declaration", () => {
    expect(details("getPetById").servers).toEqual([
      {url: "https://api.example.com"},
    ])
    expect(details("updatePet").servers).toEqual([
      {url: "https://write.example.com"},
    ])
  })

  test("resolves the security requirements against the schemes", () => {
    const secured = {
      components: {
        securitySchemes: {
          ApiKey: {$ref: "#/components/securitySchemes/Key"},
          Key: {in: "header", name: "X-Key", type: "apiKey"},
          OAuth: {type: "oauth2"},
        },
      },
      paths: {
        "/a": {get: {operationId: "inherits"}},
        "/b": {get: {operationId: "public", security: []}},
        "/c": {
          get: {
            operationId: "own",
            security: [{ApiKey: [], OAuth: ["read"]}, {}, {Missing: []}],
          },
        },
      },
      security: [{OAuth: ["write"]}],
    }
    const resolve = (slug: string) =>
      resolveOperation(
        secured,
        getOperations(secured).find((op) => op.slug === slug)!,
      ).security

    expect(resolve("inherits")).toEqual([
      [{name: "OAuth", scheme: {type: "oauth2"}, scopes: ["write"]}],
    ])
    expect(resolve("public")).toEqual([])
    expect(resolve("own")).toEqual([
      [
        {
          name: "ApiKey",
          scheme: {in: "header", name: "X-Key", type: "apiKey"},
          scopes: [],
        },
        {name: "OAuth", scheme: {type: "oauth2"}, scopes: ["read"]},
      ],
      [],
      [{name: "Missing", scheme: null, scopes: []}],
    ])
  })

  test("keeps the servers as declared, with a remote spec's URL as their base", () => {
    const operation = getOperations(document).find(
      (op) => op.slug === "getPetById",
    )!
    const resolved = resolveOperation(
      document,
      operation,
      "https://pets.example.com/api/openapi.json",
    )
    expect(resolved.servers).toEqual([{url: "https://api.example.com"}])
    expect(resolved.serverBase).toBe(
      "https://pets.example.com/api/openapi.json",
    )
    expect(resolveOperation(document, operation).serverBase).toBeUndefined()
  })
})
