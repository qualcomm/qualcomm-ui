// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {useMemo} from "react"

import {
  createFilter,
  type FilterOptions,
  type FilterReturn,
} from "@qualcomm-ui/utils/i18n"

import {useLocaleContext} from "./locale-context.js"

export interface UseFilterProps extends FilterOptions {}

export interface UseFilterReturn extends FilterReturn {}

export function useFilter({
  caseFirst,
  collation,
  fuzzyThreshold,
  ignorePunctuation,
  locale: localeProp,
  localeMatcher,
  numeric,
  sensitivity,
  usage,
}: UseFilterProps = {}): UseFilterReturn {
  const env = useLocaleContext()
  const locale = localeProp ?? env.locale
  return useMemo(
    () =>
      createFilter({
        caseFirst,
        collation,
        fuzzyThreshold,
        ignorePunctuation,
        locale,
        localeMatcher,
        numeric,
        sensitivity,
        usage,
      }),
    [
      caseFirst,
      collation,
      fuzzyThreshold,
      ignorePunctuation,
      locale,
      localeMatcher,
      numeric,
      sensitivity,
      usage,
    ],
  )
}
