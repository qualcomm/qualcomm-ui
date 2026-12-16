// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactNode, useMemo, useState} from "react"

import type {Nodes} from "hast"

import {selectCollection} from "@qualcomm-ui/core/select"
import {Select} from "@qualcomm-ui/react/select"
import {TextInput} from "@qualcomm-ui/react/text-input"

import {type PickedOption, usePickedOption} from "./option-picker.js"
import {getServerUrl, type OpenApiServer} from "./request-url.js"

export interface ServerChoice {
  /**
   * Unique per server: its URL, with a counter for repeated URLs.
   */
  labels: string[]
  picked: PickedOption
  server: OpenApiServer | undefined
  setVariable: (name: string, value: string) => void
  /**
   * The picked server's URL with its variables filled in. Empty when the spec
   * has no server.
   */
  url: string
  values: Record<string, string>
}

function getServerLabels(servers: OpenApiServer[]): string[] {
  const counts = new Map<string, number>()
  return servers.map((server, index) => {
    const url = server.url ?? String(index)
    const count = (counts.get(url) ?? 0) + 1
    counts.set(url, count)
    return count > 1 ? `${url} (${count})` : url
  })
}

/**
 * The server the code samples and the "Try it" dialog use. The pick is kept
 * across operations that offer the same server.
 *
 * @param base the URL relative server URLs are relative to.
 */
export function useServerChoice(
  servers: OpenApiServer[],
  base?: string,
): ServerChoice {
  const labels = useMemo(() => getServerLabels(servers), [servers])
  const picked = usePickedOption(labels, {remember: true})
  const [variables, setVariables] = useState<{
    label: string | undefined
    values: Record<string, string>
  }>({label: undefined, values: {}})
  const server = servers[picked.index]
  const values = {
    ...Object.fromEntries(
      Object.entries(server?.variables ?? {}).map(([name, variable]) => [
        name,
        variable.default ?? "",
      ]),
    ),
    ...(variables.label === picked.label ? variables.values : {}),
  }
  return {
    labels,
    picked,
    server,
    setVariable: (name, value) =>
      setVariables({label: picked.label, values: {...values, [name]: value}}),
    url: server?.url ? getServerUrl(server, values, base) : "",
    values,
  }
}

function getText(node: Nodes): string {
  if ("value" in node) {
    return node.value
  }
  return "children" in node ? node.children.map(getText).join("") : ""
}

function VariableField({
  name,
  onChange,
  portal,
  value,
  variable,
}: {
  name: string
  onChange: (value: string) => void
  portal: boolean
  value: string
  variable: {default?: string; enum?: string[]}
}): ReactNode {
  const options = variable.enum
  const collection = useMemo(
    () =>
      options &&
      selectCollection({
        items: options.map((option) => ({label: option, value: option})),
      }),
    [options],
  )
  if (collection) {
    return (
      <Select
        clearable={false}
        collection={collection}
        label={name}
        onValueChange={(next) => next[0] && onChange(next[0])}
        portalProps={{disabled: !portal}}
        size="sm"
        value={value ? [value] : []}
      />
    )
  }
  return (
    <TextInput label={name} onValueChange={onChange} size="sm" value={value} />
  )
}

/**
 * Picks the server and fills in its variables. Renders nothing when there's
 * nothing to pick.
 *
 * @param portal whether the Selects render their menus in a portal, which
 * they must not inside a dialog.
 */
export function ServerPicker({
  choice,
  portal = true,
  servers,
}: {
  choice: ServerChoice
  portal?: boolean
  servers: OpenApiServer[]
}): ReactNode {
  const collection = useMemo(
    () =>
      selectCollection({
        items: servers.map((server, index) => ({
          label:
            (server.description && getText(server.description).trim()) ||
            choice.labels[index],
          value: choice.labels[index],
        })),
      }),
    [choice.labels, servers],
  )
  const variables = Object.entries(choice.server?.variables ?? {})
  if (servers.length < 2 && !variables.length) {
    return null
  }
  return (
    <div className="qui-docs-openapi__server-picker">
      {servers.length > 1 ? (
        <Select
          clearable={false}
          collection={collection}
          label="Server"
          onValueChange={(next) => next[0] && choice.picked.setLabel(next[0])}
          portalProps={{disabled: !portal}}
          size="sm"
          value={choice.picked.label === undefined ? [] : [choice.picked.label]}
        />
      ) : null}
      {variables.map(([name, variable]) => (
        <VariableField
          key={name}
          name={name}
          onChange={(value) => choice.setVariable(name, value)}
          portal={portal}
          value={choice.values[name] ?? ""}
          variable={variable}
        />
      ))}
    </div>
  )
}
