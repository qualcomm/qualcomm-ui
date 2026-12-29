// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {upgrade} from "@scalar/openapi-upgrader"
import {upgradeFromThreeOneToThreeTwo} from "@scalar/openapi-upgrader/3.1-to-3.2"
import chalk from "chalk"
import {readFileSync} from "node:fs"
import {dirname, resolve} from "node:path"

import {fixPath} from "../path-utils.js"

import {getOperations, type OpenApiDocument} from "./get-operations.js"
import {parseSpec} from "./parse-spec.js"
import {getRemoteSpec, isRemoteSpec} from "./remote-specs.js"

/**
 * The spec's URL, or its absolute path when it's a local file.
 */
export function getSpecSource(mdxFilePath: string, specPath: string): string {
  return isRemoteSpec(specPath)
    ? specPath
    : fixPath(resolve(dirname(mdxFilePath), specPath))
}

function readLocalSpec(source: string): unknown {
  let contents: string
  try {
    contents = readFileSync(source, "utf-8")
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      throw new Error(`File not found: ${source}`)
    }
    throw error
  }
  return parseSpec(source, contents)
}

/**
 * The upgrader converts `x-tagGroups` into `parent` tags only from 3.1.
 * Upgrading a stub of the tags does it for 3.2 specs too, without migrating the
 * rest of the spec. A no-op once converted.
 */
function applyTagGroups(spec: OpenApiDocument): OpenApiDocument {
  const tagGroups = (spec as Record<string, unknown>)["x-tagGroups"]
  if (!Array.isArray(tagGroups)) {
    return spec
  }
  const operationTags = getOperations(spec).flatMap(
    (operation) => operation.tags,
  )
  const {tags} = upgradeFromThreeOneToThreeTwo({
    openapi: "3.1.0",
    paths: {"/": {get: {tags: [...new Set(operationTags)]}}},
    tags: spec.tags,
    "x-tagGroups": tagGroups,
  }) as OpenApiDocument
  return {...spec, tags}
}

/**
 * Reads a spec and upgrades it to OpenAPI 3.2. Synchronous because the search
 * indexer that calls it is, so remote specs must be downloaded beforehand with
 * `prefetchRemoteSpecs`.
 *
 * @param source as returned by {@link getSpecSource}.
 */
export function loadOpenApiSpec(source: string): OpenApiDocument {
  const raw = isRemoteSpec(source)
    ? getRemoteSpec(source)
    : readLocalSpec(source)
  if (
    !raw ||
    typeof raw !== "object" ||
    !("openapi" in raw || "swagger" in raw)
  ) {
    throw new Error(
      `${source} is not an OpenAPI document: it has no "openapi" or "swagger" field.`,
    )
  }

  const {diagnostics, document} = upgrade(raw, "3.2", {
    onIncompatible: "collect",
  })
  if (!diagnostics.length) {
    return applyTagGroups(document as OpenApiDocument)
  }

  console.warn(
    `${chalk.yellow.bold("OpenAPI spec could not be upgraded losslessly:")} ${source}`,
  )
  for (const diagnostic of diagnostics) {
    console.warn(`- ${diagnostic.message}`)
  }
  // With diagnostics, "collect" falls back to 3.1; "ignore" still yields 3.2.
  return applyTagGroups(
    upgrade(raw, "3.2", {onIncompatible: "ignore"}) as OpenApiDocument,
  )
}
