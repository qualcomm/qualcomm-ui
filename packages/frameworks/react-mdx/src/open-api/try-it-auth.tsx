// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactNode, useMemo} from "react"

import {selectCollection} from "@qualcomm-ui/core/select"
import {Button} from "@qualcomm-ui/react/button"
import {PasswordInput} from "@qualcomm-ui/react/password-input"
import {Select} from "@qualcomm-ui/react/select"
import {TextInput} from "@qualcomm-ui/react/text-input"

import {
  type AuthValue,
  getAlternativeLabel,
  getAuthInputKind,
  type OpenApiSecuritySchemeUse,
} from "./auth.js"

function SchemeFields({
  onChange,
  use,
  value,
}: {
  onChange: (value: AuthValue) => void
  use: OpenApiSecuritySchemeUse
  value: AuthValue
}): ReactNode {
  const {name, scheme} = use
  switch (getAuthInputKind(scheme)) {
    case "apiKey":
      return (
        <PasswordInput
          hint={`API key, sent in the ${String(scheme?.in)} "${String(scheme?.name)}"`}
          label={name}
          onValueChange={(next) => onChange({value: next})}
          size="sm"
          value={value.value ?? ""}
        />
      )
    case "bearer":
      return (
        <PasswordInput
          hint={
            scheme?.type === "http"
              ? "Bearer token"
              : "Access token, sent as a bearer token"
          }
          label={name}
          onValueChange={(next) => onChange({value: next})}
          size="sm"
          value={value.value ?? ""}
        />
      )
    case "basic":
      return (
        <div className="qui-docs-openapi__try-it-basic">
          <TextInput
            label={`${name} username`}
            onValueChange={(next) => onChange({...value, username: next})}
            size="sm"
            value={value.username ?? ""}
          />
          <PasswordInput
            label={`${name} password`}
            onValueChange={(next) => onChange({...value, password: next})}
            size="sm"
            value={value.password ?? ""}
          />
        </div>
      )
    default:
      return (
        <p className="qui-docs-openapi__try-it-note">
          {name}: {scheme ? String(scheme.type) : "undefined scheme"}{" "}
          authentication can&apos;t be sent from here.
        </p>
      )
  }
}

export interface TryItAuthProps {
  alternative: number
  onAlternativeChange: (alternative: number) => void
  onChange: (name: string, value: AuthValue) => void
  onClear: () => void
  security: OpenApiSecuritySchemeUse[][]
  values: Record<string, AuthValue>
}

/**
 * The authentication fields of the "Try it" dialog, for one of the
 * operation's security alternatives.
 */
export function TryItAuth({
  alternative,
  onAlternativeChange,
  onChange,
  onClear,
  security,
  values,
}: TryItAuthProps): ReactNode {
  const collection = useMemo(
    () =>
      selectCollection({
        items: security.map((uses, index) => ({
          label: getAlternativeLabel(uses),
          value: String(index),
        })),
      }),
    [security],
  )
  const uses = security[alternative] ?? []

  return (
    <div className="qui-docs-openapi__try-it-group">
      <div className="qui-docs-openapi__try-it-group-title">Authentication</div>
      {security.length > 1 ? (
        <Select
          clearable={false}
          collection={collection}
          label="Authentication method"
          onValueChange={(next) =>
            next[0] && onAlternativeChange(Number(next[0]))
          }
          portalProps={{disabled: true}}
          size="sm"
          value={[String(alternative)]}
        />
      ) : null}
      {uses.map((use) => (
        <SchemeFields
          key={use.name}
          onChange={(value) => onChange(use.name, value)}
          use={use}
          value={values[use.name] ?? {}}
        />
      ))}
      {Object.keys(values).length ? (
        <Button
          className="qui-docs-openapi__try-it-clear"
          onClick={onClear}
          size="sm"
          variant="ghost"
        >
          Clear credentials
        </Button>
      ) : null}
    </div>
  )
}
