/**
 * @public
 */
export interface SearchItemsOptions<T> {
  /**
   * The items to search.
   */
  items: T[]
}

/**
 * Searches the items.
 *
 * @public
 *
 * @template T the item type
 * @param options the search options
 * @returns {Array} - the matched items
 */
export function searchItems<
  T extends Record<string, unknown> = Record<string, string>,
>(options: SearchItemsOptions<T>, limit?: number): T[] {
  return options.items.slice(0, limit)
}

/**
 * Counts the items.
 *
 * @public
 * @returns {@link SearchItemsOptions.items} length
 */
export function countItems({items}: SearchItemsOptions<string>): number {
  return items.length
}

/**
 * @public
 */
export type ItemValue = any

/**
 * @public
 */
export type ValueOrFn<T> = T | ((prev: T) => T)

/**
 * Updates the item.
 *
 * @public
 */
export function updateItem(
  value: ItemValue,
  updater: ValueOrFn<unknown>,
): ItemValue {
  return typeof updater === "function" ? updater(value) : updater
}

/**
 * @public
 */
export interface SearchResult<T> {
  /**
   * The matched items.
   */
  items: T[]

  /**
   * The number of matches.
   */
  total: number
}

/**
 * Searches the items and counts the matches.
 *
 * @public
 * @returns the matches and their count
 */
export function searchWithTotal<T>(items: T[]): SearchResult<T> {
  return {items, total: items.length}
}
