// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
  useMemo,
} from "react"

import {ExternalLink} from "lucide-react"

import {CodeHighlight} from "@qualcomm-ui/react-mdx/code-highlight"
import {Github} from "@qualcomm-ui/react-mdx/icons"
import {dummyTypePrefix} from "@qualcomm-ui/react-mdx/shiki"
import {Link} from "@qualcomm-ui/react/link"
import type {
  QuiComment,
  SerializedParameters,
  SerializedType,
} from "@qualcomm-ui/typedoc-common"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {
  PropDescriptionBlockTags,
  PropDescriptionFunctionArgs,
  PropDescriptionSummary,
} from "../prop-description/index.js"
import {usePropsLayoutContext} from "../use-props-layout-context.js"

import {FunctionParamsList} from "./function-params-list.js"
import {FunctionParamsTable} from "./function-params-table.js"
import {getFunctionReturn} from "./function-params-utils.js"
import {displayedType} from "./prop-types.utils.js"

export interface TypeDocFunctionContentProps extends Omit<
  ComponentPropsWithRef<"div">,
  "children"
> {
  comment?: QuiComment

  /**
   * The formatted declaration of the function, such as
   * `function useList<T>(props: ListProps<T>): List<T>`. Falls back to the
   * arrow form of {@link resolvedType} when absent.
   */
  declaration?: string

  /**
   * Render the members of object parameters as collapsible nested rows.
   *
   * @default false
   */
  expandObjectParams?: boolean

  /**
   * Render the members of an object return type as collapsible nested rows.
   *
   * @default true
   */
  expandObjectReturn?: boolean

  resolvedType: SerializedType

  typeParameters?: SerializedParameters[]
}

export function TypeDocFunctionContent({
  comment,
  declaration,
  expandObjectParams = false,
  expandObjectReturn = true,
  resolvedType,
  typeParameters,
  ...props
}: TypeDocFunctionContentProps): ReactNode {
  const parameters = resolvedType.functionParameters ?? []
  const {propsLayout} = usePropsLayoutContext()
  // refs keep their names, matching how the signature is written in source.
  const arrowSignature = displayedType(resolvedType, true).prettyType
  // the arrow form only highlights as a type, so it needs the dummy prefix.
  const signature = declaration
    ? declaration
    : arrowSignature
      ? `${dummyTypePrefix}${arrowSignature}`
      : undefined

  const {descriptionComment, exampleTags, returnsTag} = useMemo(() => {
    const blockTags = comment?.blockTags ?? []
    const returns = blockTags.find((tag) => tag.tag === "@returns")
    const examples = blockTags.filter(
      (tag) => tag.tag === "@example" || tag.tag === "@remarks",
    )
    const filtered = blockTags.filter(
      (tag) =>
        tag.tag !== "@returns" &&
        tag.tag !== "@example" &&
        tag.tag !== "@remarks",
    )

    return {
      descriptionComment: comment
        ? {...comment, blockTags: filtered}
        : undefined,
      exampleTags: examples,
      returnsTag: returns,
    }
  }, [comment])

  const functionReturn = useMemo(
    () => getFunctionReturn(resolvedType, returnsTag),
    [resolvedType, returnsTag],
  )

  return (
    <div {...mergeProps({className: "doc-function__root"}, props)}>
      {descriptionComment?.summary?.length ? (
        <div className="doc-function__description doc-props-description__root doc-props__top-level-jsdoc-comment">
          <PropDescriptionSummary summary={descriptionComment.summary} />
          {descriptionComment.blockTags?.length ? (
            <PropDescriptionBlockTags tags={descriptionComment.blockTags} />
          ) : null}
        </div>
      ) : null}

      {resolvedType.url ? (
        <Link
          className="doc-function__source-link"
          endIcon={ExternalLink}
          href={resolvedType.url}
          onClick={(e: MouseEvent) => e.stopPropagation()}
          rel="noreferrer"
          size="sm"
          startIcon={Github}
          target="_blank"
        >
          Source
        </Link>
      ) : null}

      {signature ? (
        <div className="doc-function__signature">
          <CodeHighlight code={signature} disableCopy language="tsx" />
          {typeParameters?.some((parameter) => parameter.summary?.length) ? (
            <PropDescriptionFunctionArgs functionArgs={typeParameters} />
          ) : null}
        </div>
      ) : null}

      {parameters.length || functionReturn ? (
        propsLayout === "table" ? (
          <>
            <div className="docs-table__wrapper">
              <FunctionParamsTable
                expandObjectParams={expandObjectParams}
                expandObjectReturn={expandObjectReturn}
                functionReturn={functionReturn}
                params={parameters}
              />
            </div>
            <div className="docs-list-wrapper">
              <FunctionParamsList
                expandObjectParams={expandObjectParams}
                expandObjectReturn={expandObjectReturn}
                functionReturn={functionReturn}
                params={parameters}
              />
            </div>
          </>
        ) : (
          <FunctionParamsList
            expandObjectParams={expandObjectParams}
            expandObjectReturn={expandObjectReturn}
            functionReturn={functionReturn}
            params={parameters}
          />
        )
      ) : null}

      {exampleTags.length ? (
        <div className="doc-function__examples doc-props__top-level-jsdoc-comment">
          <PropDescriptionBlockTags tags={exampleTags} />
        </div>
      ) : null}
    </div>
  )
}
