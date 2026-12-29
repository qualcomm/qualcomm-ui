// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactNode, useMemo, useState} from "react"

import {
  OPEN_API_PROXY_HEADER_PREFIX,
  OPEN_API_PROXY_RENAMED_HEADERS,
} from "@qualcomm-ui/mdx-common"
import {JsonViewer} from "@qualcomm-ui/react/json-viewer"
import {Switch} from "@qualcomm-ui/react/switch"
import {Tab, Tabs} from "@qualcomm-ui/react/tabs"
import {formatBytes} from "@qualcomm-ui/utils/i18n"

import type {TryItRequest} from "./build-request.js"
import {isJsonMediaType} from "./get-example.js"
import {
  parseJson,
  type TryItResponse,
  type TryItResult,
} from "./send-request.js"

/**
 * JsonViewer builds its whole tree up front, so larger bodies are shown raw.
 */
const maxTreeSize = 1024 * 1024

/**
 * Set by the docs server for its own connection to the browser.
 */
const connectionHeaders = new Set([
  "connection",
  "keep-alive",
  "transfer-encoding",
])

const renamedHeaders = new Set(OPEN_API_PROXY_RENAMED_HEADERS)

function formatSize(bytes: number): string {
  return bytes < 1024
    ? `${bytes} B`
    : formatBytes(bytes, "en-US", {unitSystem: "binary"})
}

function HeaderList({headers}: {headers: [string, string][]}): ReactNode {
  if (!headers.length) {
    return <p className="qui-docs-openapi__try-it-note">No headers.</p>
  }
  return (
    <dl className="qui-docs-openapi__try-it-headers">
      {headers.map(([name, value], index) => (
        <div key={index}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function Raw({children}: {children: string}): ReactNode {
  return (
    <pre className="qui-docs-openapi__try-it-raw qui-docs__mdx-scrollbar">
      {children}
    </pre>
  )
}

function ResponseBody({response}: {response: TryItResponse}): ReactNode {
  const [raw, setRaw] = useState(false)
  const contentType =
    response.headers.find(([name]) => name === "content-type")?.[1] ?? ""
  const json = useMemo(
    () =>
      response.body !== null &&
      isJsonMediaType(contentType) &&
      response.size <= maxTreeSize
        ? parseJson(response.body)
        : undefined,
    [contentType, response],
  )

  if (response.image) {
    // An `<img>` doesn't run scripts, so SVG responses are safe to show.
    return (
      <img
        alt=""
        className="qui-docs-openapi__try-it-image"
        src={response.image}
      />
    )
  }
  if (response.body === null) {
    return (
      <p className="qui-docs-openapi__try-it-note">
        {formatSize(response.size)} of {contentType} not shown.
      </p>
    )
  }
  if (!response.body) {
    return <p className="qui-docs-openapi__try-it-note">No body.</p>
  }
  if (json === undefined) {
    return <Raw>{response.body}</Raw>
  }
  return (
    <div className="qui-docs-openapi__try-it-body-view">
      <Switch checked={raw} label="Raw" onCheckedChange={setRaw} size="sm" />
      {raw ? (
        <Raw>{response.body}</Raw>
      ) : (
        <JsonViewer
          className="qui-docs-openapi__try-it-json"
          data={json}
          defaultExpandedDepth={2}
          showNonenumerable={false}
        />
      )}
    </div>
  )
}

/**
 * The outcome of a "Try it" request, with the request that produced it.
 */
export function TryItResultView({
  request,
  result,
}: {
  request: TryItRequest
  result: TryItResult
}): ReactNode {
  if (result.kind === "error") {
    return <p className="qui-docs-openapi__try-it-error">{result.message}</p>
  }
  const headers = result.headers.flatMap(
    ([name, value]): [string, string][] => {
      if (name.startsWith(OPEN_API_PROXY_HEADER_PREFIX)) {
        const original = name.slice(OPEN_API_PROXY_HEADER_PREFIX.length)
        return renamedHeaders.has(original) ? [[original, value]] : []
      }
      return renamedHeaders.has(name) || connectionHeaders.has(name)
        ? []
        : [[name, value]]
    },
  )
  const location = headers.find(([name]) => name === "location")?.[1]
  const requestHeaders = Object.entries(request.headers)

  return (
    <div className="qui-docs-openapi__try-it-result">
      <div className="qui-docs-openapi__try-it-status">
        <span data-status={String(result.status)[0]}>
          {result.status} {result.statusText}
        </span>
        <span className="qui-docs-openapi__try-it-meta">
          {result.elapsed} ms · {formatSize(result.size)}
        </span>
      </div>
      {location ? (
        <p className="qui-docs-openapi__try-it-note">Redirects to {location}</p>
      ) : null}
      <Tabs.Root defaultValue="body" size="sm">
        <Tabs.List>
          <Tabs.Indicator />
          <Tab.Root value="body">
            <Tab.Button>Body</Tab.Button>
          </Tab.Root>
          <Tab.Root value="headers">
            <Tab.Button>Headers</Tab.Button>
          </Tab.Root>
          <Tab.Root value="request">
            <Tab.Button>Request</Tab.Button>
          </Tab.Root>
        </Tabs.List>
        <Tabs.Panel className="qui-docs-openapi__try-it-panel" value="body">
          <ResponseBody response={result} />
        </Tabs.Panel>
        <Tabs.Panel className="qui-docs-openapi__try-it-panel" value="headers">
          <HeaderList headers={headers} />
        </Tabs.Panel>
        <Tabs.Panel className="qui-docs-openapi__try-it-panel" value="request">
          <code className="qui-docs-openapi__try-it-server">
            {request.method} {request.url}
          </code>
          <HeaderList headers={requestHeaders} />
          {request.body ? <Raw>{request.body}</Raw> : null}
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  )
}
