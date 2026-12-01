// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactNode} from "react"

import {ChevronRight} from "lucide-react"

import {IconButton} from "@qualcomm-ui/react/button"
import {booleanDataAttr} from "@qualcomm-ui/utils/attributes"

export interface FunctionParamExpandButtonProps {
  expanded: boolean
  /**
   * The display name of the parameter, used in the accessible label.
   */
  name: string
  onExpandedChange: (expanded: boolean) => void
}

/**
 * Toggles the nested property rows of an object parameter.
 */
export function FunctionParamExpandButton({
  expanded,
  name,
  onExpandedChange,
}: FunctionParamExpandButtonProps): ReactNode {
  return (
    <IconButton
      aria-expanded={expanded}
      aria-label={`${name} properties`}
      className="doc-function__expand-button"
      data-expanded={booleanDataAttr(expanded)}
      density="compact"
      icon={ChevronRight}
      onClick={() => onExpandedChange(!expanded)}
      size="sm"
      variant="ghost"
    />
  )
}
