// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {describe, expect, test} from "vitest"

import {parseSpec} from "../open-api/parse-spec.js"

const spec = {info: {title: "Pets", version: "1.0.0"}, openapi: "3.1.0"}

describe("parseSpec", () => {
  test("parses a JSON spec", () => {
    expect(parseSpec("pets.json", JSON.stringify(spec))).toEqual(spec)
  })

  test("parses a YAML spec", () => {
    const yaml = "openapi: 3.1.0\ninfo:\n  title: Pets\n  version: 1.0.0\n"
    expect(parseSpec("pets.yaml", yaml)).toEqual(spec)
  })

  test("parses a YAML spec that starts with a document marker and a comment", () => {
    const yaml =
      "---\n# Pets API\nopenapi: 3.1.0\ninfo:\n  title: Pets\n  version: 1.0.0\n"
    expect(parseSpec("pets.yaml", yaml)).toEqual(spec)
  })

  test("parses a YAML spec whose root mapping is indented", () => {
    const yaml =
      "\n  openapi: 3.1.0\n  info:\n    title: Pets\n    version: 1.0.0\n"
    expect(parseSpec("pets.yaml", yaml)).toEqual(spec)
  })

  test("reads content after a BOM and whitespace as JSON", () => {
    expect(() =>
      parseSpec("pets.json", '\uFEFF\n  {"openapi": "3.1.0",}'),
    ).toThrow(/^pets\.json is not valid JSON: /)
  })

  test("reports a JSON error for broken JSON", () => {
    expect(() => parseSpec("pets.json", '{"openapi": "3.1.0",}')).toThrow(
      /^pets\.json is not valid JSON: .*line 1 column 21/,
    )
  })

  test("reports a YAML error for broken YAML", () => {
    expect(() =>
      parseSpec("pets.yaml", "openapi: 3.1.0\ninfo:\n  title: [unclosed\n"),
    ).toThrow(/^pets\.yaml is not valid YAML: .*at line 4, column 1/)
  })
})
