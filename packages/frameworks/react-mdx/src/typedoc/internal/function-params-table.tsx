// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type ReactNode, useState} from "react"

import {Table} from "@qualcomm-ui/react/table"
import type {QuiPropDeclaration} from "@qualcomm-ui/typedoc-common"
import {booleanDataAttr} from "@qualcomm-ui/utils/attributes"

import {PropDescription} from "../prop-description/index.js"
import {PropName} from "../prop-name.js"
import {PropType} from "../prop-types/index.js"

import {FunctionParamExpandButton} from "./function-param-expand-button.js"
import {getDisplayName} from "./function-params-utils.js"

interface ParamRowProps {
  expanded?: boolean
  /**
   * Shown in place of the parameter name, such as the label of the return row.
   */
  label?: ReactNode
  nested?: boolean
  onExpandedChange?: (expanded: boolean) => void
  param: QuiPropDeclaration
}

function ParamRow({
  expanded,
  label,
  nested,
  onExpandedChange,
  param,
}: ParamRowProps): ReactNode {
  const id = (param as QuiPropDeclaration & {id?: string}).id
  const displayParam = {...param, name: getDisplayName(param)}
  const subRow = booleanDataAttr(nested)

  return (
    <Table.Row data-sub-row={subRow}>
      <Table.Cell>
        {id ? <span className="doc-props-table__row-anchor" id={id} /> : null}
        <div
          className="doc-props-table__name-cell"
          style={{paddingLeft: nested ? "24px" : undefined}}
        >
          <div className="doc-props-item__description">
            <div
              className="doc-props-item__border doc-function__param-name-row"
              data-sub-row={subRow}
            >
              {onExpandedChange ? (
                <FunctionParamExpandButton
                  expanded={!!expanded}
                  name={displayParam.name}
                  onExpandedChange={onExpandedChange}
                />
              ) : null}
              {label ?? <PropName id={id} prop={displayParam} />}
            </div>
            <PropDescription
              className="doc-props-table__description"
              prop={displayParam}
            />
          </div>
        </div>
      </Table.Cell>
      <Table.Cell>
        <PropType disableReferenceExpansion={!nested} prop={param} />
      </Table.Cell>
    </Table.Row>
  )
}

function ExpandableParamRows(
  props: Omit<ParamRowProps, "expanded" | "nested" | "onExpandedChange">,
): ReactNode {
  const [expanded, setExpanded] = useState(true)
  return (
    <>
      <ParamRow {...props} expanded={expanded} onExpandedChange={setExpanded} />
      {expanded
        ? props.param.args?.map((arg) => (
            <ParamRow key={arg.name} nested param={arg} />
          ))
        : null}
    </>
  )
}

interface ParamRowsProps {
  expand: boolean
  label?: ReactNode
  param: QuiPropDeclaration
}

function ParamRows({expand, label, param}: ParamRowsProps): ReactNode {
  return expand && param.args?.length ? (
    <ExpandableParamRows label={label} param={param} />
  ) : (
    <ParamRow label={label} param={param} />
  )
}

export interface FunctionParamsTableProps {
  /**
   * Render the members of object parameters as collapsible nested rows.
   */
  expandObjectParams: boolean
  /**
   * Render the members of an object return type as collapsible nested rows.
   */
  expandObjectReturn: boolean
  /**
   * Rendered as the last row.
   */
  functionReturn?: QuiPropDeclaration | undefined
  params: QuiPropDeclaration[]
}

export function FunctionParamsTable({
  expandObjectParams,
  expandObjectReturn,
  functionReturn,
  params,
}: FunctionParamsTableProps): ReactNode {
  return (
    <div className="typedoc-props__table-wrapper" data-function-table>
      <Table.Root size="sm">
        <Table.ScrollContainer className="qui-docs__mdx-scrollbar">
          <Table.Table>
            <Table.Header>
              <Table.Row>
                <Table.HeaderCell>Param</Table.HeaderCell>
                <Table.HeaderCell>Type</Table.HeaderCell>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {params.map((param) => (
                <ParamRows
                  key={param.name}
                  expand={expandObjectParams}
                  param={param}
                />
              ))}
              {functionReturn ? (
                <ParamRows
                  expand={expandObjectReturn}
                  label={
                    <span className="doc-function__returns-label">
                      Returns
                    </span>
                  }
                  param={functionReturn}
                />
              ) : null}
            </Table.Body>
          </Table.Table>
        </Table.ScrollContainer>
      </Table.Root>
    </div>
  )
}
