// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ComponentPropsWithRef, ReactElement} from "react"

import {useRadioItemHiddenInput} from "@qualcomm-ui/react-core/radio"
import type {IdProp} from "@qualcomm-ui/react-core/system"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {useQdsSegmentGroupContext} from "./qds-segment-group-context.js"

export interface SegmentGroupHiddenInputProps
  extends IdProp, ComponentPropsWithRef<"input"> {}

/**
 * A segment group item's hidden input. Renders an `<input type="radio">`
 * element.
 */
export function SegmentGroupHiddenInput({
  id,
  ...props
}: SegmentGroupHiddenInputProps): ReactElement {
  const qdsContext = useQdsSegmentGroupContext()
  const mergedProps = mergeProps(
    useRadioItemHiddenInput({id}),
    qdsContext.getItemHiddenInputBindings(),
    props,
  )

  return <input {...mergedProps} />
}
