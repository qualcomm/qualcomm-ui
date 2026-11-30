// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ReactElement} from "react"

import {Pagination} from "@qualcomm-ui/react/pagination"
import type {TablePaginationProps} from "@qualcomm-ui/react/table-pagination"
import {mergeProps} from "@qualcomm-ui/utils/merge-props"

import {qdsTableApi} from "./qds-table-context.js"

/**
 * The props type lives in `table-pagination`. A type-only import is erased at
 * runtime, so it doesn't create an import cycle between the two modules.
 */
export type {TablePaginationProps}

/**
 * Wrapper for pagination controls. This is a convenience component that wraps
 * `Pagination.Root` with table-specific styling and bindings.
 *
 * @deprecated in next-release, replaced by `TablePagination` from
 * `@qualcomm-ui/react/table-pagination`. Will be removed in the next major
 * version.
 */
export function TablePagination({
  ...props
}: TablePaginationProps): ReactElement {
  const mergedProps = mergeProps(qdsTableApi.getPaginationBindings(), props)
  return <Pagination.Root {...mergedProps} />
}
