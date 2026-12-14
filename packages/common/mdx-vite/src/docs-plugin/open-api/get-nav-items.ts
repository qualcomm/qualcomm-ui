// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {NavItem} from "@qualcomm-ui/mdx-common"

import {
  getOperationTitle,
  type OpenApiOperation,
  type TagObject,
} from "./get-operations.js"

interface ApiIntroPage {
  pathname: string
  title: string
}

interface OpenApiNavOptions {
  /**
   * Whether tag sections start expanded.
   */
  expanded?: boolean
}

function getTagTitle(name: string, tags: TagObject[]): string {
  const tag = tags.find((tag) => tag.name === name)
  return tag?.["x-displayName"] ?? tag?.summary ?? name
}

function toNavItem(
  intro: ApiIntroPage,
  operation: OpenApiOperation,
  idPrefix: string,
  depth: number,
): NavItem {
  const pathname = `${intro.pathname}/${operation.slug}`
  return {
    depth,
    id: `${idPrefix}${operation.slug}`,
    method: operation.method,
    pathname,
    pathSegments: pathname.split("/").filter(Boolean),
    title: getOperationTitle(operation),
  }
}

/**
 * Maps each tag to its `parent`. A parent that isn't a declared tag, or a cycle,
 * leaves the tag at the top level.
 */
function getParents(tags: TagObject[]): Map<string, string> {
  const names = new Set(tags.map((tag) => tag.name))
  const parents = new Map<string, string>()
  for (const tag of tags) {
    if (tag.parent && tag.parent !== tag.name && names.has(tag.parent)) {
      parents.set(tag.name, tag.parent)
    }
  }
  const cyclic = [...parents.keys()].filter((name) => {
    const seen = new Set<string>()
    for (
      let current = parents.get(name);
      current;
      current = parents.get(current)
    ) {
      if (current === name) {
        return true
      }
      if (seen.has(current)) {
        return false
      }
      seen.add(current)
    }
    return false
  })
  for (const name of cyclic) {
    parents.delete(name)
  }
  return parents
}

/**
 * Builds the sidebar of an API: the intro page, untagged operations, then one
 * collapsible section per tag. Declared tags come first, in spec order. A tag
 * with a `parent` is nested in its parent's section, after the parent's own
 * operations. Tags of the `badge` and `audience` kinds get no section. An
 * operation with several tags is listed under each one.
 */
export function getOpenApiNavItems(
  intro: ApiIntroPage,
  operations: OpenApiOperation[],
  tags: TagObject[] = [],
  {expanded = false}: OpenApiNavOptions = {},
): NavItem[] {
  const navTags = tags.filter(
    (tag) => tag.kind !== "badge" && tag.kind !== "audience",
  )
  const hidden = new Set(
    tags.filter((tag) => !navTags.includes(tag)).map((tag) => tag.name),
  )
  const tagNames = [
    ...new Set([
      ...navTags.map((tag) => tag.name),
      ...operations.flatMap((operation) => operation.tags),
    ]),
  ].filter((name) => !hidden.has(name))

  const parents = getParents(navTags)
  const children = new Map<string | undefined, string[]>()
  for (const name of tagNames) {
    const parent = parents.get(name)
    children.set(parent, [...(children.get(parent) ?? []), name])
  }

  function toSection(
    name: string,
    depth: number,
    parentTitle?: string,
  ): NavItem | undefined {
    const title = getTagTitle(name, tags)
    const items = [
      ...operations
        .filter((operation) => operation.tags.includes(name))
        .map((operation) => ({
          ...toNavItem(intro, operation, `${name}/`, depth + 1),
          group: title,
        })),
      ...(children.get(name) ?? []).flatMap(
        (child) => toSection(child, depth + 1, title) ?? [],
      ),
    ]
    if (!items.length) {
      return undefined
    }
    // Tag-prefixed ids keep multi-tag operations unique. The sidebar filter
    // matches an operation by its own or an ancestor's `group`.
    return {
      depth,
      expanded,
      group: parentTitle,
      id: `tag:${name}`,
      items,
      pathSegments: [],
      title,
    }
  }

  return [
    {
      depth: 1,
      id: intro.pathname,
      pathname: intro.pathname,
      pathSegments: intro.pathname.split("/").filter(Boolean),
      title: intro.title,
    },
    ...operations
      .filter(
        (operation) => !operation.tags.some((name) => tagNames.includes(name)),
      )
      .map((operation) => toNavItem(intro, operation, "", 1)),
    ...(children.get(undefined) ?? []).flatMap(
      (name) => toSection(name, 1) ?? [],
    ),
  ]
}
