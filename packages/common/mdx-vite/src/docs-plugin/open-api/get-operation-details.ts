// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {dereference} from "./dereference.js"
import type {OpenApiDocument, OpenApiOperation} from "./get-operations.js"

interface ParameterObject {
  in: string
  name: string
}

/**
 * A security scheme an operation requires, with its Security Scheme Object.
 * `scheme` is `null` when the spec doesn't define a scheme by that name.
 */
export interface OpenApiSecuritySchemeUse {
  name: string
  scheme: Record<string, unknown> | null
  scopes: string[]
}

/**
 * The full operation for its page: spec fields with refs inlined, path-level
 * parameters merged in, and the spec's servers attached.
 */
export interface OpenApiOperationDetails extends OpenApiOperation {
  [key: string]: unknown
  parameters: ParameterObject[]
  /**
   * The alternative ways to authenticate. A request must satisfy every scheme
   * of one of them; an empty alternative means no authentication.
   */
  security: OpenApiSecuritySchemeUse[][]
  /**
   * The URL relative server URLs are relative to. Set for remote specs; the
   * loader uses the docs site's origin for local ones.
   */
  serverBase?: string
  servers: unknown[]
}

function resolveSecurity(
  document: OpenApiDocument,
  requirements: unknown,
): OpenApiSecuritySchemeUse[][] {
  if (!Array.isArray(requirements)) {
    return []
  }
  const schemes = ((document as {components?: {securitySchemes?: unknown}})
    .components?.securitySchemes ?? {}) as Record<string, unknown>
  return requirements.map((requirement) =>
    Object.entries((requirement ?? {}) as Record<string, unknown>).map(
      ([name, scopes]) => ({
        name,
        scheme: Object.hasOwn(schemes, name)
          ? (dereference(schemes[name], document) as Record<string, unknown>)
          : null,
        scopes: Array.isArray(scopes) ? scopes : [],
      }),
    ),
  )
}

/**
 * The operation with its descriptions still in CommonMark, as
 * `parseDescriptions` expects them.
 *
 * @param specUrl the URL of a remote spec, which relative server URLs are
 * relative to.
 */
export function resolveOperation(
  document: OpenApiDocument,
  operation: OpenApiOperation,
  specUrl?: string,
): OpenApiOperationDetails {
  const pathItem = dereference(
    document.paths?.[operation.path] ?? {},
    document,
  ) as Record<string, unknown> & {parameters?: ParameterObject[]}
  const spec = (pathItem[operation.method] ?? {}) as Record<string, unknown> & {
    parameters?: ParameterObject[]
  }

  // Operation parameters override path parameters with the same name and location.
  const own = spec.parameters ?? []
  const inherited = (pathItem.parameters ?? []).filter(
    (parameter) =>
      !own.some((p) => p.name === parameter.name && p.in === parameter.in),
  )

  return {
    ...spec,
    ...operation,
    parameters: [...inherited, ...own],
    security: resolveSecurity(
      document,
      spec.security ?? (document as {security?: unknown}).security,
    ),
    serverBase: specUrl,
    servers: (spec.servers ??
      pathItem.servers ??
      (document as {servers?: unknown[]}).servers ??
      []) as unknown[],
  }
}
