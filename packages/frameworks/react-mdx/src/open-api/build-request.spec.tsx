// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {describe, expect, test} from "vitest"

import {buildRequest, type TryItInput} from "./build-request.js"

const input: TryItInput = {
  method: "post",
  parameters: [
    {in: "path", name: "storeId", required: true},
    {in: "query", name: "tags", schema: {items: {}, type: "array"}},
    {in: "query", name: "dryRun"},
    {in: "header", name: "X-Trace"},
    {in: "cookie", name: "region"},
  ],
  path: "/stores/{storeId}/pets",
  serverUrl: "https://api.example.com/v1/",
  values: {},
}

describe("buildRequest", () => {
  test("substitutes path parameters and leaves out empty optional ones", () => {
    expect(buildRequest({...input, values: {"path:storeId": "a b"}})).toEqual({
      request: {
        body: undefined,
        headers: {},
        method: "POST",
        url: "https://api.example.com/v1/stores/a%20b/pets",
      },
    })
  })

  test("serializes each location with its default style", () => {
    const {request} = buildRequest({
      ...input,
      parameters: [
        ...input.parameters,
        {in: "path", name: "ids", schema: {type: "array"}},
        {in: "header", name: "X-Ids", schema: {type: "array"}},
      ],
      path: "/stores/{storeId}/pets/{ids}",
      values: {
        "cookie:region": "eu",
        "header:X-Ids": "[1,2]",
        "header:X-Trace": "abc",
        "path:ids": '["a","b/c"]',
        "path:storeId": "1",
        "query:dryRun": "true",
        "query:tags": '["x","y"]',
      },
    })
    expect(request).toEqual({
      body: undefined,
      headers: {Cookie: "region=eu", "X-Ids": "1,2", "X-Trace": "abc"},
      method: "POST",
      url: "https://api.example.com/v1/stores/1/pets/a,b%2Fc?tags=x&tags=y&dryRun=true",
    })
  })

  test("sends parameters with a non-default style as typed", () => {
    const {request} = buildRequest({
      ...input,
      parameters: [
        {in: "path", name: "storeId", required: true, style: "matrix"},
        {
          in: "query",
          name: "tags",
          schema: {type: "array"},
          style: "pipeDelimited",
        },
      ],
      path: "/stores/{storeId}",
      values: {"path:storeId": ";id=5", "query:tags": "x|y"},
    })
    expect(request?.url).toBe(
      "https://api.example.com/v1/stores/;id=5?tags=x%7Cy",
    )
  })

  test("encodes what a path can't contain in values sent as typed", () => {
    const {request} = buildRequest({
      ...input,
      parameters: [
        {
          content: {"application/json": {}},
          in: "path",
          name: "storeId",
          required: true,
        },
      ],
      path: "/stores/{storeId}",
      values: {"path:storeId": '{"q":"a#b/c?"}'},
    })
    expect(request?.url).toBe(
      "https://api.example.com/v1/stores/%7B%22q%22:%22a%23b%2Fc%3F%22%7D",
    )
  })

  test("encodes what a cookie value can't contain", () => {
    const {request} = buildRequest({
      ...input,
      credentials: [{in: "cookie", name: "session", value: "a;b"}],
      path: "/",
      values: {"cookie:region": "eu west", "path:storeId": "1"},
    })
    expect(request?.headers.Cookie).toBe("region=eu%20west; session=a%3Bb")
  })

  test("adds the extra headers last, overriding the others", () => {
    const {request} = buildRequest({
      ...input,
      credentials: [{in: "header", name: "Authorization", value: "Bearer a"}],
      extraHeaders: "\nauthorization: Bearer b\nX-Api-Version:  2 \n",
      values: {"header:X-Trace": "abc", "path:storeId": "1"},
    })
    expect(request?.headers).toEqual({
      authorization: "Bearer b",
      "X-Api-Version": "2",
      "X-Trace": "abc",
    })
  })

  test("reports the first malformed extra header line", () => {
    expect(
      buildRequest({
        ...input,
        extraHeaders: "X-Ok: 1\nnot a header",
        values: {"path:storeId": "1"},
      }).errors,
    ).toEqual([{key: "headers", message: 'Line 2: expected "Name: value".'}])
  })

  test("ignores reserved header parameters, even required ones", () => {
    const {request} = buildRequest({
      ...input,
      parameters: [{in: "header", name: "Authorization", required: true}],
      path: "/",
      values: {},
    })
    expect(request?.headers).toEqual({})
  })

  test("adds the body with its content type", () => {
    const {request} = buildRequest({
      ...input,
      body: {contentType: "application/json", text: '{"name": "Rex"}'},
      values: {"path:storeId": "1"},
    })
    expect(request).toMatchObject({
      body: '{"name": "Rex"}',
      headers: {"Content-Type": "application/json"},
    })
  })

  test("leaves out an empty optional body", () => {
    const {request} = buildRequest({
      ...input,
      body: {contentType: "application/json", text: ""},
      values: {"path:storeId": "1"},
    })
    expect(request).toMatchObject({body: undefined, headers: {}})
  })

  test("adds credentials, overriding parameters with the same name", () => {
    const {request} = buildRequest({
      ...input,
      credentials: [
        {in: "header", name: "x-trace", value: "from-auth"},
        {in: "query", name: "key", value: "k"},
        {in: "cookie", name: "session", value: "s"},
      ],
      parameters: [...input.parameters, {in: "cookie", name: "session"}],
      values: {
        "cookie:region": "eu",
        "cookie:session": "old",
        "header:X-Trace": "abc",
        "path:storeId": "1",
      },
    })
    expect(request).toMatchObject({
      headers: {Cookie: "region=eu; session=s", "x-trace": "from-auth"},
      url: "https://api.example.com/v1/stores/1/pets?key=k",
    })
  })

  test("reports every invalid field", () => {
    expect(
      buildRequest({
        ...input,
        body: {contentType: "application/json", required: true, text: ""},
        serverUrl: "/v1",
        values: {"query:tags": "x,y"},
      }),
    ).toEqual({
      errors: [
        {key: "server", message: expect.any(String)},
        {key: "path:storeId", message: "Required."},
        {key: "query:tags", message: "Enter a JSON array or object."},
        {key: "body", message: "Required."},
      ],
    })
  })

  test("reports invalid JSON in a JSON body", () => {
    const result = buildRequest({
      ...input,
      body: {contentType: "application/json", text: "{"},
      values: {"path:storeId": "1"},
    })
    expect(result.errors).toEqual([{key: "body", message: expect.any(String)}])
  })

  test("doesn't parse a non-JSON body", () => {
    const {request} = buildRequest({
      ...input,
      body: {contentType: "text/plain", text: "{"},
      values: {"path:storeId": "1"},
    })
    expect(request?.body).toBe("{")
  })
})
