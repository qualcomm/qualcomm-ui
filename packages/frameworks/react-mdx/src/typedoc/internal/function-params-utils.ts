// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {
  QuiCommentTag,
  QuiPropDeclaration,
  SerializedType,
} from "@qualcomm-ui/typedoc-common"

export function getDisplayName(param: QuiPropDeclaration): string {
  if (param.name === "__namedParameters") {
    return "options"
  }
  return param.name
}

/**
 * The return value of a function as a row of its parameter table, with the
 * `@returns` comment as its description. Data from before `functionReturn`
 * falls back to the printed return type.
 */
export function getFunctionReturn(
  resolvedType: SerializedType,
  returnsTag: QuiCommentTag | undefined,
): QuiPropDeclaration | undefined {
  const functionReturn: QuiPropDeclaration | undefined =
    resolvedType.functionReturn ??
    (resolvedType.returnType
      ? {
          name: "returns",
          resolvedType: {
            name: "returns",
            prettyType: resolvedType.returnType,
            type: resolvedType.returnType,
          },
        }
      : undefined)
  const description = returnsTag?.content
  if (!functionReturn) {
    return undefined
  }
  // an undocumented `void` return only repeats the signature.
  if (functionReturn.resolvedType.type === "void" && !description?.length) {
    return undefined
  }
  return {
    ...functionReturn,
    // returned members are outputs, so they have no required indicator.
    args: functionReturn.args?.map((arg) => ({
      ...arg,
      resolvedType: {...arg.resolvedType, required: false},
    })),
    comment: description?.length
      ? {summary: description}
      : functionReturn.comment,
  }
}
