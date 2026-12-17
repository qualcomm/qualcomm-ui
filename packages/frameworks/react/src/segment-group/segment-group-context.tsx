// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactNode} from "react"

import type {RadioApi} from "@qualcomm-ui/core/radio"
import {useRadioContext} from "@qualcomm-ui/react-core/radio"
import {type RenderProp, renderProp} from "@qualcomm-ui/react-core/system"

export interface SegmentGroupContextProps {
  /**
   * {@link https://react.qui.qualcomm.com/render-props Render Prop}
   * that provides the current segment group API context.
   */
  children: RenderProp<RadioApi>
}

/**
 * Render prop that provides the current segment group API context.
 */
export function SegmentGroupContext({
  children,
}: SegmentGroupContextProps): ReactNode {
  return renderProp(children, useRadioContext())
}
