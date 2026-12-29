// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactNode, useMemo, useSyncExternalStore} from "react"

import type {Root} from "hast"

import {OPEN_API_PROXY_METHODS} from "@qualcomm-ui/mdx-common"
import {HttpMethod, PageHeader} from "@qualcomm-ui/react-mdx/docs-layout"
import {NotFound} from "@qualcomm-ui/react-mdx/not-found"
import {Badge} from "@qualcomm-ui/react/badge"

import type {OpenApiSecuritySchemeUse} from "./auth.js"
import {CodeSamplesPanel} from "./code-samples-panel.js"
import {Description} from "./description.js"
import {omitDirectionalOperation} from "./directional-schema.js"
import {normalizeOperation} from "./normalize-schema.js"
import {type OpenApiParameter, Parameters} from "./parameters.js"
import {type OpenApiRequestBody, RequestBody} from "./request-body.js"
import type {OpenApiServer} from "./request-url.js"
import {type OpenApiResponse, Responses} from "./responses.js"
import {ServerPicker, useServerChoice} from "./server-picker.js"
import {type OpenApiProxyData, TryItDialog} from "./try-it-dialog.js"

export interface OpenApiOperationData {
  /**
   * Pathname of the API's intro page.
   */
  api?: string
  deprecated?: boolean
  description?: Root
  method: string
  parameters: OpenApiParameter[]
  path: string
  /**
   * Set when the qui-docs config enables the OpenAPI proxy.
   */
  proxy?: OpenApiProxyData | null
  requestBody?: OpenApiRequestBody
  responses?: Record<string, OpenApiResponse>
  /**
   * The alternative ways to authenticate, each a set of schemes to satisfy.
   */
  security?: OpenApiSecuritySchemeUse[][]
  /**
   * The URL of a remote spec, which its relative server URLs are relative to.
   */
  serverBase?: string
  servers: OpenApiServer[]
  /**
   * The origin of the docs site as the server saw it, which relative server
   * URLs of local specs are relative to until the page hydrates.
   */
  siteOrigin?: string
  summary?: string
}

/**
 * @since next-release
 */
export interface OperationPageProps {
  loaderData: OpenApiOperationData | null
}

function Endpoint({
  badgeSize,
  deprecated,
  method,
  path,
}: Pick<OpenApiOperationData, "deprecated" | "method" | "path"> & {
  badgeSize: "md" | "lg"
}): ReactNode {
  return (
    <>
      <HttpMethod method={method} />
      <code className="qui-docs-openapi__path">
        {path.split(/(\{[^}]+\})/).map((segment, index) =>
          index % 2 ? (
            <span key={index} className="qui-docs-openapi__path-param">
              {segment}
            </span>
          ) : (
            segment
          ),
        )}
      </code>
      {deprecated ? <Badge size={badgeSize}>Deprecated</Badge> : null}
    </>
  )
}

const noServers: OpenApiServer[] = []

/**
 * Renders an OpenAPI operation from the data of the loader exported by
 * `@qualcomm-ui/docs-plugin/openapi`.
 *
 * @since next-release
 */
export function OperationPage({loaderData}: OperationPageProps): ReactNode {
  const operation = useMemo(
    () =>
      loaderData && omitDirectionalOperation(normalizeOperation(loaderData)),
    [loaderData],
  )
  const siteOrigin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => operation?.siteOrigin,
  )
  const serverBase = operation?.serverBase ?? siteOrigin
  const serverChoice = useServerChoice(
    operation?.servers ?? noServers,
    serverBase,
  )
  const samples = useMemo(
    () => operation && {...operation, serverUrl: serverChoice.url || undefined},
    [operation, serverChoice.url],
  )
  if (!operation || !samples) {
    return <NotFound />
  }
  const {
    deprecated,
    description,
    method,
    parameters,
    path,
    proxy,
    requestBody,
    responses,
    security = [],
    servers,
    summary,
  } = operation
  const tryIt =
    proxy?.allowedServers.length &&
    OPEN_API_PROXY_METHODS.includes(method.toUpperCase()) ? (
      <TryItDialog
        key={`${operation.api}${path}${method}`}
        api={operation.api ?? ""}
        method={method}
        parameters={parameters}
        path={path}
        proxy={proxy}
        requestBody={requestBody}
        security={security}
        serverChoice={serverChoice}
        servers={servers}
      />
    ) : null

  return (
    <div className="qui-docs-openapi__operation">
      {summary ? (
        <>
          <PageHeader>{summary}</PageHeader>
          <div className="qui-docs-openapi__endpoint">
            <Endpoint
              badgeSize="md"
              deprecated={deprecated}
              method={method}
              path={path}
            />
            {tryIt}
          </div>
        </>
      ) : (
        <div className="qui-docs-openapi__title-row">
          <PageHeader className="qui-docs-openapi__endpoint-title">
            <Endpoint
              badgeSize="lg"
              deprecated={deprecated}
              method={method}
              path={path}
            />
          </PageHeader>
          {tryIt}
        </div>
      )}

      {description ? (
        <div className="qui-docs-openapi__description">
          <Description tree={description} />
        </div>
      ) : null}

      <div className="qui-docs-openapi__columns">
        <div className="qui-docs-openapi__main">
          <Parameters parameters={parameters} />
          <RequestBody body={requestBody} />
          <Responses key={path + method} responses={responses} />
        </div>
        <CodeSamplesPanel operation={samples}>
          <ServerPicker choice={serverChoice} servers={servers} />
        </CodeSamplesPanel>
      </div>
    </div>
  )
}
