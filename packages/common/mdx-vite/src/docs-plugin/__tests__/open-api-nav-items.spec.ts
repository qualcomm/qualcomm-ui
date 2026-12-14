// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {describe, expect, test} from "vitest"

import type {NavItem} from "@qualcomm-ui/mdx-common"

import {getOpenApiNavItems} from "../open-api/get-nav-items.js"
import type {OpenApiOperation} from "../open-api/get-operations.js"

const intro = {pathname: "/api", title: "Pet Store API"}

function operation(
  slug: string,
  tags: string[],
  summary?: string,
): OpenApiOperation {
  return {method: "get", path: `/${slug}`, slug, summary, tags}
}

function outline(items: NavItem[]): unknown[] {
  return items.map((item) =>
    item.items ? {[item.title]: outline(item.items)} : item.title,
  )
}

describe("getOpenApiNavItems", () => {
  test("starts with the intro page, then untagged operations", () => {
    const items = getOpenApiNavItems(intro, [operation("getMe", [], "Me")])
    expect(items.map((item) => [item.title, item.pathname])).toEqual([
      ["Pet Store API", "/api"],
      ["Me", "/api/getMe"],
    ])
  })

  test("adds a collapsible section per tag, declared tags first", () => {
    const items = getOpenApiNavItems(
      intro,
      [operation("getUser", ["user"]), operation("getPet", ["pet"])],
      [{name: "pet", "x-displayName": "Pets"}],
    )
    expect(
      items.map((item) => [
        item.title,
        item.pathname,
        item.items?.map((child) => child.pathname),
      ]),
    ).toEqual([
      ["Pet Store API", "/api", undefined],
      ["Pets", undefined, ["/api/getPet"]],
      ["user", undefined, ["/api/getUser"]],
    ])
  })

  test("nests tagged operations one level down", () => {
    const [, section] = getOpenApiNavItems(intro, [
      operation("getPet", ["pet"]),
    ])
    expect(section.depth).toBe(1)
    expect(section.items?.map((item) => item.depth)).toEqual([2])
  })

  test("collapses the sections unless expanded is set", () => {
    const operations = [operation("getPet", ["pet"])]
    expect(getOpenApiNavItems(intro, operations)[1].expanded).toBe(false)
    expect(
      getOpenApiNavItems(intro, operations, [], {expanded: true})[1].expanded,
    ).toBe(true)
  })

  test("lists a multi-tag operation under each tag with unique ids", () => {
    const items = getOpenApiNavItems(intro, [operation("getPet", ["a", "b"])])
    const leaves = items.flatMap((item) => item.items ?? [])
    expect(leaves.map((item) => [item.id, item.pathname])).toEqual([
      ["a/getPet", "/api/getPet"],
      ["b/getPet", "/api/getPet"],
    ])
  })

  test("falls back to the path without a summary", () => {
    const [, item] = getOpenApiNavItems(intro, [operation("pets", [])])
    expect(item.title).toBe("/pets")
  })

  test("carries the HTTP method", () => {
    const [, item] = getOpenApiNavItems(intro, [operation("pets", [])])
    expect(item.method).toBe("get")
  })

  test("nests a tag in its parent's section, after the parent's operations", () => {
    const items = getOpenApiNavItems(
      intro,
      [
        operation("listPets", ["pets"], "List pets"),
        operation("listCats", ["cats"], "List cats"),
        operation("listStores", ["stores"], "List stores"),
      ],
      [{name: "cats", parent: "pets"}, {name: "pets"}, {name: "stores"}],
    )
    expect(outline(items)).toEqual([
      "Pet Store API",
      {pets: ["List pets", {cats: ["List cats"]}]},
      {stores: ["List stores"]},
    ])
  })

  test("sets depth and ids by nesting level", () => {
    const [, section] = getOpenApiNavItems(
      intro,
      [operation("listCats", ["cats"])],
      [
        {name: "animals", parent: "zoo"},
        {name: "cats", parent: "animals"},
        {name: "zoo"},
      ],
    )
    const animals = section.items![0]
    const cats = animals.items![0]
    expect([section.depth, animals.depth, cats.depth]).toEqual([1, 2, 3])
    expect(cats.items!.map((item) => [item.id, item.depth])).toEqual([
      ["cats/listCats", 4],
    ])
  })

  test("shows a parent without operations of its own, and hides empty sections", () => {
    const items = getOpenApiNavItems(
      intro,
      [operation("listCats", ["cats"], "List cats")],
      [
        {kind: "nav", name: "Animals"},
        {name: "cats", parent: "Animals"},
        {name: "dogs", parent: "Animals"},
        {name: "empty"},
      ],
    )
    expect(outline(items)).toEqual([
      "Pet Store API",
      {Animals: [{cats: ["List cats"]}]},
    ])
  })

  test("leaves a tag at the top level when its parent is missing or in a cycle", () => {
    const items = getOpenApiNavItems(
      intro,
      [
        operation("a", ["a"], "A"),
        operation("b", ["b"], "B"),
        operation("c", ["c"], "C"),
        operation("d", ["d"], "D"),
      ],
      [
        {name: "a", parent: "missing"},
        {name: "b", parent: "c"},
        {name: "c", parent: "b"},
        {name: "d", parent: "b"},
      ],
    )
    expect(outline(items)).toEqual([
      "Pet Store API",
      {a: ["A"]},
      {b: ["B", {d: ["D"]}]},
      {c: ["C"]},
    ])
  })

  test("gives badge and audience tags no section", () => {
    const items = getOpenApiNavItems(
      intro,
      [
        operation("listPets", ["pets", "beta"], "List pets"),
        operation("getStatus", ["internal"], "Get status"),
      ],
      [
        {name: "pets"},
        {kind: "badge", name: "beta"},
        {kind: "audience", name: "internal"},
      ],
    )
    expect(outline(items)).toEqual([
      "Pet Store API",
      "Get status",
      {pets: ["List pets"]},
    ])
  })

  test("lets the filter find an operation by any enclosing tag's title", () => {
    const [, section] = getOpenApiNavItems(
      intro,
      [operation("listCats", ["cats"])],
      [
        {name: "cats", parent: "pets"},
        {name: "pets", "x-displayName": "Pets"},
      ],
    )
    const cats = section.items![0]
    expect([section.group, cats.group, cats.items![0].group]).toEqual([
      undefined,
      "Pets",
      "cats",
    ])
  })
})
