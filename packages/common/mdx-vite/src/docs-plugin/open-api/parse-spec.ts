// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {parse as parseYaml} from "yaml"

/**
 * Parses a JSON or YAML spec. A JSON spec is an object, so it starts with `{`.
 *
 * @param source the spec's path or URL, for error messages.
 */
export function parseSpec(source: string, contents: string): unknown {
  // Also strips the BOM, which `JSON.parse` rejects.
  const text = contents.trimStart()
  if (text.startsWith("{")) {
    try {
      return JSON.parse(text)
    } catch (error) {
      throw new Error(
        `${source} is not valid JSON: ${(error as Error).message}`,
      )
    }
  }
  try {
    return parseYaml(contents)
  } catch (error) {
    throw new Error(`${source} is not valid YAML: ${(error as Error).message}`)
  }
}
