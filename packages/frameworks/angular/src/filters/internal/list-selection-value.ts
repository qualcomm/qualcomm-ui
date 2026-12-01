// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {ListCollection} from "@qualcomm-ui/utils/collection"

/**
 * Returns the filter value for the items selected in a select or combobox.
 * Their form value is items, so it omits the filter's values that have no item
 * in the collection, such as a restored value that no longer exists. In
 * `multiple` mode, those values are kept in place and newly selected values
 * are appended, as React's list selection does. Emptying the selection, such
 * as with the clear button, drops them.
 */
export function getListSelectionValue<T>(
  collection: ListCollection<T>,
  value: readonly string[],
  items: T[],
  multiple: boolean,
): string[] {
  const selected = collection.getValues(items)
  if (!multiple || !selected.length) {
    return selected
  }
  return [
    ...value.filter((item) => !collection.has(item) || selected.includes(item)),
    ...selected.filter((item) => !value.includes(item)),
  ]
}
