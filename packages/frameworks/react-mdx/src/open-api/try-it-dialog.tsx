// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactNode, useEffect, useMemo, useRef, useState} from "react"

import {selectCollection} from "@qualcomm-ui/core/select"
import {CodeHighlight} from "@qualcomm-ui/react-mdx/code-highlight"
import {HttpMethod} from "@qualcomm-ui/react-mdx/docs-layout"
import {Button} from "@qualcomm-ui/react/button"
import {Dialog} from "@qualcomm-ui/react/dialog"
import {Select} from "@qualcomm-ui/react/select"
import {TextArea} from "@qualcomm-ui/react/text-area"
import {TextInput} from "@qualcomm-ui/react/text-input"

import {
  buildRequest,
  getParameterKey,
  isIgnoredParameter,
} from "./build-request.js"
import {
  findJsonMediaType,
  getDeclaredExample,
  getExample,
  getMediaExample,
  isJsonMediaType,
  type MediaType,
} from "./get-example.js"
import {type OpenApiParameter, parameterLocations} from "./parameters.js"
import {
  getServerUrl,
  type OpenApiServer,
  toParameterValue,
} from "./request-url.js"
import {sendRequest, type TryItResult} from "./send-request.js"

export interface OpenApiProxyData {
  allowedServers: string[]
  url: string
}

export interface TryItDialogProps {
  method: string
  parameters: OpenApiParameter[]
  path: string
  proxy: OpenApiProxyData
  requestBody?: {content?: Record<string, MediaType>; required?: boolean}
  servers: OpenApiServer[]
}

/**
 * Required fields start with an example so the request can be sent right
 * away. Optional ones start empty, which leaves them out of the request.
 */
function getInitialValues(
  parameters: OpenApiParameter[],
): Record<string, string> {
  return Object.fromEntries(
    parameters
      .filter((parameter) => parameter.required)
      .map((parameter) => {
        const declared = getDeclaredExample(parameter)
        return [
          getParameterKey(parameter),
          toParameterValue(
            declared !== undefined ? declared : getExample(parameter.schema),
          ),
        ]
      }),
  )
}

function getBodyText(
  contentType: string | undefined,
  media: MediaType | undefined,
): string {
  if (!contentType || !media) {
    return ""
  }
  if (isJsonMediaType(contentType)) {
    const example = getMediaExample(media)
    return example === undefined ? "" : JSON.stringify(example, null, 2)
  }
  const declared = getDeclaredExample(media)
  return typeof declared === "string" ? declared : ""
}

function getServer(
  servers: OpenApiServer[],
  allowedServers: string[],
): string | undefined {
  return servers
    .filter((server) => server.url)
    .map(getServerUrl)
    .find(
      (url) =>
        URL.canParse(url) && allowedServers.includes(new URL(url).origin),
    )
}

function formatBody(body: string, contentType: string | null): string {
  if (isJsonMediaType(contentType ?? undefined)) {
    try {
      return JSON.stringify(JSON.parse(body), null, 2)
    } catch {
      return body
    }
  }
  return body
}

function ParameterField({
  error,
  onChange,
  parameter,
  value,
}: {
  error?: string
  onChange: (value: string) => void
  parameter: OpenApiParameter
  value: string
}): ReactNode {
  const options = parameter.schema?.enum
  const collection = useMemo(
    () =>
      options &&
      selectCollection({
        items: options.map((option) => ({
          label: toParameterValue(option),
          value: toParameterValue(option),
        })),
      }),
    [options],
  )
  if (collection) {
    return (
      <Select
        clearable={!parameter.required}
        collection={collection}
        errorText={error}
        invalid={!!error}
        label={parameter.name}
        onValueChange={(next) => onChange(next[0] ?? "")}
        portalProps={{disabled: true}}
        required={parameter.required}
        size="sm"
        value={value ? [value] : []}
      />
    )
  }
  const declared = getDeclaredExample(parameter)
  const placeholder =
    declared !== undefined ? declared : parameter.schema?.example
  return (
    <TextInput
      errorText={error}
      invalid={!!error}
      label={parameter.name}
      onValueChange={onChange}
      placeholder={
        placeholder === undefined
          ? undefined
          : `e.g., ${toParameterValue(placeholder)}`
      }
      required={parameter.required}
      size="sm"
      value={value}
    />
  )
}

function Result({result}: {result: TryItResult}): ReactNode {
  if (result.kind === "error") {
    return <p className="qui-docs-openapi__try-it-error">{result.message}</p>
  }
  const headers = new Map(result.headers)
  const contentType = headers.get("content-type") ?? null
  const location = headers.get("x-openapi-proxy-location")
  return (
    <div className="qui-docs-openapi__try-it-result">
      <div className="qui-docs-openapi__try-it-status">
        {result.status} {result.statusText}
        {location ? ` → ${location}` : null}
      </div>
      {result.body ? (
        <CodeHighlight
          code={formatBody(result.body, contentType)}
          disableCopy
          language={isJsonMediaType(contentType ?? undefined) ? "json" : "text"}
          preProps={{className: "qui-docs__mdx-scrollbar"}}
        />
      ) : null}
    </div>
  )
}

/**
 * The "Try it" button and dialog of an operation page. Requests go through
 * the OpenAPI proxy.
 */
export function TryItDialog({
  method,
  parameters,
  path,
  proxy,
  requestBody,
  servers,
}: TryItDialogProps): ReactNode {
  const content = useMemo(() => requestBody?.content ?? {}, [requestBody])
  const contentTypes = useMemo(() => Object.keys(content), [content])
  const server = getServer(servers, proxy.allowedServers)
  const sendsBody = !["GET", "HEAD"].includes(method.toUpperCase())

  const [values, setValues] = useState(() => getInitialValues(parameters))
  const [contentType, setContentType] = useState(
    () => findJsonMediaType(content) ?? contentTypes[0],
  )
  const [bodyText, setBodyText] = useState(() =>
    getBodyText(contentType, contentType ? content[contentType] : undefined),
  )
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [result, setResult] = useState<TryItResult | null>(null)
  const [pending, setPending] = useState(false)
  const controller = useRef<AbortController | null>(null)

  useEffect(() => () => controller.current?.abort(), [])

  const contentTypeCollection = useMemo(
    () =>
      selectCollection({
        items: contentTypes.map((type) => ({label: type, value: type})),
      }),
    [contentTypes],
  )

  function setValue(key: string, value: string) {
    setValues((previous) => ({...previous, [key]: value}))
    setErrors(({[key]: _, ...rest}) => rest)
  }

  async function send() {
    const built = buildRequest({
      body:
        sendsBody && contentType
          ? {contentType, required: requestBody?.required, text: bodyText}
          : undefined,
      method,
      parameters,
      path,
      serverUrl: server ?? "",
      values,
    })
    if (built.errors) {
      setErrors(
        Object.fromEntries(
          built.errors.map(({key, message}) => [key, message]),
        ),
      )
      return
    }
    setErrors({})
    controller.current?.abort()
    const current = new AbortController()
    controller.current = current
    setPending(true)
    try {
      const next = await sendRequest(proxy.url, built.request, current.signal)
      setResult(next)
    } catch (error) {
      if (!current.signal.aborted) {
        setResult({kind: "error", message: String(error)})
      }
    } finally {
      if (controller.current === current) {
        setPending(false)
      }
    }
  }

  return (
    <Dialog.Root lazyMount scrollBehavior="inside" size="md">
      <Dialog.Trigger>
        <Button
          className="qui-docs-openapi__try-it-trigger"
          emphasis="primary"
          size="sm"
          variant="fill"
        >
          Try it
        </Button>
      </Dialog.Trigger>
      <Dialog.FloatingPortal>
        <Dialog.Body>
          <Dialog.Heading className="qui-docs-openapi__try-it-endpoint">
            <HttpMethod method={method} />
            <code className="qui-docs-openapi__path">{path}</code>
          </Dialog.Heading>
          <Dialog.CloseButton />
          <div className="qui-docs-openapi__try-it-form">
            {server ? (
              <code className="qui-docs-openapi__try-it-server">{server}</code>
            ) : (
              <p className="qui-docs-openapi__try-it-error">
                None of the servers of this API is allowed by the proxy.
              </p>
            )}
            {parameterLocations.map(({in: location, title}) => {
              const group = parameters.filter(
                (parameter) =>
                  parameter.in === location && !isIgnoredParameter(parameter),
              )
              if (!group.length) {
                return null
              }
              return (
                <div key={location} className="qui-docs-openapi__try-it-group">
                  <div className="qui-docs-openapi__try-it-group-title">
                    {title}
                  </div>
                  {group.map((parameter) => {
                    const key = getParameterKey(parameter)
                    return (
                      <ParameterField
                        key={key}
                        error={errors[key]}
                        onChange={(value) => setValue(key, value)}
                        parameter={parameter}
                        value={values[key] ?? ""}
                      />
                    )
                  })}
                </div>
              )
            })}
            {contentType && sendsBody ? (
              <div className="qui-docs-openapi__try-it-group">
                <div className="qui-docs-openapi__try-it-group-title">Body</div>
                {contentTypes.length > 1 ? (
                  <Select
                    clearable={false}
                    collection={contentTypeCollection}
                    label="Content type"
                    onValueChange={(next) => {
                      const type = next[0]
                      if (type) {
                        setContentType(type)
                        setBodyText(getBodyText(type, content[type]))
                      }
                    }}
                    portalProps={{disabled: true}}
                    size="sm"
                    value={[contentType]}
                  />
                ) : null}
                <TextArea
                  aria-label="Body"
                  errorText={errors.body}
                  inputProps={{
                    className: "qui-docs-openapi__try-it-body",
                    rows: 10,
                  }}
                  invalid={!!errors.body}
                  onValueChange={(value) => {
                    setBodyText(value)
                    setErrors(({body: _, ...rest}) => rest)
                  }}
                  required={requestBody?.required}
                  size="sm"
                  value={bodyText}
                />
              </div>
            ) : null}
            {result ? <Result result={result} /> : null}
          </div>
        </Dialog.Body>
        <Dialog.Footer>
          <Button
            disabled={!server || pending}
            emphasis="primary"
            onClick={() => void send()}
            size="sm"
            variant="fill"
          >
            {pending ? "Sending…" : "Send"}
          </Button>
        </Dialog.Footer>
      </Dialog.FloatingPortal>
    </Dialog.Root>
  )
}
