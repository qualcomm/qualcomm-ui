// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {Fragment, type ReactNode, useState} from "react"

import type {QuiPropDeclaration} from "@qualcomm-ui/typedoc-common"

import {
  getHasExtraDetails,
  PropDescription,
  PropDescriptionExtraDetails,
} from "../prop-description/index.js"
import {PropName} from "../prop-name.js"
import {PropType} from "../prop-types/index.js"

import {FunctionParamExpandButton} from "./function-param-expand-button.js"
import {getDisplayName} from "./function-params-utils.js"

interface ParamListItemProps {
  expanded?: boolean
  /**
   * Shown in place of the parameter name, such as the label of the return item.
   */
  label?: ReactNode
  nested?: boolean
  onExpandedChange?: (expanded: boolean) => void
  param: QuiPropDeclaration
}

function ParamListItem({
  expanded,
  label,
  nested,
  onExpandedChange,
  param,
}: ParamListItemProps): ReactNode {
  const displayParam = {...param, name: getDisplayName(param)}
  return (
    <div
      className={
        nested
          ? "doc-props-list-item__root doc-function__nested-list-item"
          : "doc-props-list-item__root"
      }
    >
      <div className="doc-props-list-item__name-wrapper doc-function__param-name-row">
        {onExpandedChange ? (
          <FunctionParamExpandButton
            expanded={!!expanded}
            name={displayParam.name}
            onExpandedChange={onExpandedChange}
          />
        ) : null}
        {label ?? <PropName prop={displayParam} />}
      </div>
      <div className="doc-props-columns">
        <div className="doc-props__content">
          <div className="doc-props__title">Type</div>
          <PropType disableReferenceExpansion={!nested} prop={displayParam} />
        </div>
        {displayParam.comment ? (
          <div className="doc-props__content">
            <div className="doc-props__title">Description</div>
            <PropDescription prop={displayParam}>
              {getHasExtraDetails(displayParam) ? (
                <PropDescriptionExtraDetails prop={displayParam} />
              ) : null}
            </PropDescription>
          </div>
        ) : null}
      </div>
    </div>
  )
}

function ExpandableParamListItem(
  props: Omit<ParamListItemProps, "expanded" | "nested" | "onExpandedChange">,
): ReactNode {
  const [expanded, setExpanded] = useState(true)
  return (
    <>
      <ParamListItem
        {...props}
        expanded={expanded}
        onExpandedChange={setExpanded}
      />
      {expanded
        ? props.param.args?.map((arg) => (
            <ParamListItem key={arg.name} nested param={arg} />
          ))
        : null}
    </>
  )
}

export interface FunctionParamsListProps {
  /**
   * Render the members of object parameters as collapsible nested items.
   */
  expandObjectParams: boolean
  /**
   * Render the members of an object return type as collapsible nested items.
   */
  expandObjectReturn: boolean
  /**
   * Rendered as the last item.
   */
  functionReturn?: QuiPropDeclaration | undefined
  params: QuiPropDeclaration[]
}

export function FunctionParamsList({
  expandObjectParams,
  expandObjectReturn,
  functionReturn,
  params,
}: FunctionParamsListProps): ReactNode {
  const renderItems = (
    param: QuiPropDeclaration,
    expand: boolean,
    label?: ReactNode,
  ) =>
    expand && param.args?.length ? (
      <ExpandableParamListItem label={label} param={param} />
    ) : (
      <ParamListItem label={label} param={param} />
    )

  return (
    <div className="doc-props-list__root">
      {params.map((param) => (
        <Fragment key={param.name}>
          {renderItems(param, expandObjectParams)}
        </Fragment>
      ))}
      {functionReturn
        ? renderItems(
            functionReturn,
            expandObjectReturn,
            <span className="doc-function__returns-label">Returns</span>,
          )
        : null}
    </div>
  )
}
