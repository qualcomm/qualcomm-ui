// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {Cell, Header, Row, SortDirection} from "@qualcomm-ui/core/table"
import type {QdsButtonApiProps} from "@qualcomm-ui/qds-core/button"
import type {QdsInputContextProps} from "@qualcomm-ui/qds-core/input"
import type {QdsPaginationApiProps} from "@qualcomm-ui/qds-core/pagination"
import type {QdsTagApiProps} from "@qualcomm-ui/qds-core/tag"
import type {BooleanDataAttr} from "@qualcomm-ui/utils/attributes"
import type {JSX} from "@qualcomm-ui/utils/machine"

import type {tableClasses} from "./table.classes.js"

export type QdsTableSize = "sm" | "md" | "lg"

export type QdsTableSortDirection = "asc" | "desc" | "none"

export interface QdsTableApiProps {
  /**
   * If `true`, the table will render a vertical divider between columns.
   */
  showColumnDivider?: boolean

  /**
   * Governs the size and padding of table elements and text.
   *
   * @default 'md'
   */
  size?: QdsTableSize
}

export interface QdsTableCellProps {
  /**
   * The data model for this cell.
   */
  cell?: Cell<any>
}

export interface QdsTableHeaderCellProps {
  /**
   * The order of this column header in the table.
   */
  columnIndex?: number | undefined

  /**
   * If `true`, the column header is currently being dragged.
   */
  isDragging?: boolean

  /**
   * If `true`, another column header is being dragged over this header.
   */
  isDraggingOver?: boolean

  /**
   * If `true`, the header is currently being resized.
   */
  isResizing?: boolean
}

export interface QdsTableRowProps {
  /**
   * If `true`, the row is currently being dragged.
   */
  isDragging?: boolean

  /**
   * If `true`, another row is being dragged over this row.
   */
  isDraggingOver?: boolean

  /**
   * If `true`, the row is currently selected.
   *
   * @remarks
   *
   * This will not enable selection on the row. Its impact is merely
   * presentational. To enable row selection, you will need to pass in the
   * corresponding options to the table component. Refer to the
   * {@link https://react-table.qui.qualcomm.com/features/row-selection row selection}
   * documentation for an example.
   */
  isSelected?: boolean
}

export interface QdsTableRowDropIndicatorProps {
  /**
   * The closest edge of the row that the indicator is being dragged over.
   */
  closestEdge?: "top" | "bottom" | "left" | "right" | undefined
  /**
   * The index of the row that the indicator belongs to.
   */
  rowIndex?: number | undefined
  /**
   * The index of the row being dragged.
   */
  sourceIndex?: number | undefined
}

export interface QdsTableColumnDropIndicatorProps {
  /**
   * The closest edge of the column that the indicator is being dragged over.
   */
  closestEdge?: "top" | "bottom" | "left" | "right" | undefined
  /**
   * The index of the column that the indicator belongs to.
   */
  columnIndex?: number | undefined
  /**
   * The index of the column being dragged.
   */
  sourceColumnIndex?: number | undefined
}

export interface QdsTableColumnSortActionProps {
  /**
   * The column header associated with the sort action.
   */
  header: Header<any>
  isSorted?: false | SortDirection
}

export interface QdsTableColumnFilterProps {
  canFilter?: boolean | undefined
  /**
   * The column header associated with the filter.
   */
  header?: Header<any>
  isFiltered?: boolean | undefined
}

type TableClasses = typeof tableClasses

export interface QdsTableRootBindings {
  className: TableClasses["root"]
  "data-show-column-divider": BooleanDataAttr
  "data-size": QdsTableSize
}

export interface QdsTableTableBindings {
  className: TableClasses["table"]
}

export interface QdsTableHeaderBindings {
  className: TableClasses["header"]
}

export interface QdsTableRowBindings {
  className: TableClasses["row"]
  "data-dragging": BooleanDataAttr
  "data-dragging-over": BooleanDataAttr
  "data-selected": BooleanDataAttr
}

export interface QdsTableHeaderCellBindings {
  className: TableClasses["headerCell"]
  "data-dragging": BooleanDataAttr
  "data-dragging-over": BooleanDataAttr
  "data-resizing": BooleanDataAttr
}

export interface QdsTableCellBindings {
  className: TableClasses["cell"]
  "data-aggregated": BooleanDataAttr
  "data-grouped": BooleanDataAttr
}

export interface QdsTableBodyBindings {
  className: TableClasses["body"]
}

export interface QdsTableFooterBindings {
  className: TableClasses["footer"]
}

export interface QdsTableScrollContainerBindings {
  className: TableClasses["scrollContainer"]
}

/**
 * @deprecated in 2.2.0, replaced by {@link QdsTableToolbarRootBindings}.
 * Will be removed in the next major version.
 */
export interface QdsTableActionBarBindings {
  className: TableClasses["actionBar"]
}

/**
 * @deprecated in next-release, replaced by
 * {@link QdsTableTitleBarRootBindings}. Will be removed in the next major
 * version.
 */
export interface QdsTableTitleBarBindings {
  className: TableClasses["titleBar"]
}

export interface QdsTableColumnHeaderActionBindings {
  className: TableClasses["columnHeaderAction"]
}

export interface QdsTableColumnSortActionBindings {
  "aria-label": "Sort descending" | "Sort ascending" | "Remove sort"
  className: TableClasses["columnSortAction"]
  "data-sort-direction": SortDirection | undefined
  onClick: JSX.MouseEventHandler
}

export interface QdsTableColumnFilterActionBindings {
  "aria-label": string
  className: TableClasses["columnFilterAction"]
  "data-is-filtered": BooleanDataAttr
}

export interface QdsTableRowDragPreviewBindings {
  className: TableClasses["dragPreview"]
}

export interface QdsTableRowDropIndicatorBindings {
  className: TableClasses["rowDropIndicator"]
  "data-closest-edge": "top" | "bottom" | "left" | "right" | undefined
  "data-drag-direction": "down" | "up"
  "data-is-over-source": BooleanDataAttr
}

export interface QdsTableColumnDropIndicatorBindings {
  className: TableClasses["columnDropIndicator"]
  "data-closest-edge": "top" | "bottom" | "left" | "right" | undefined
  "data-drag-direction": "left" | "right"
  "data-is-over-source": BooleanDataAttr
}

export interface QdsTableColumnDragPreviewBindings {
  className: TableClasses["dragPreview"]
}

export interface QdsTableDragHandleBindings {
  className: TableClasses["dragHandle"]
}

export interface QdsTablePaginationBindings {
  className: TableClasses["pagination"]
}

export interface QdsTableColumnResizerBindings {
  className: TableClasses["columnResizer"]
  "data-resizing": BooleanDataAttr
  onDoubleClick: JSX.MouseEventHandler<any>
  onMouseDown: JSX.MouseEventHandler<any>
  onTouchStart: JSX.TouchEventHandler<any>
}

export interface QdsTableColumnResizerProps {
  header: Header<any>
}

export interface QdsTableCellActionBindings {
  className: TableClasses["cellAction"]
}

export interface QdsTableRowExpandButtonBindings {
  "aria-label": "Expand row" | "Collapse row"
  className: TableClasses["rowExpandButton"]
  "data-expanded": BooleanDataAttr
  disabled: boolean | undefined
  onClick: JSX.MouseEventHandler
}

export interface QdsTableRowExpandButtonProps {
  isExpanded?: boolean
  row: Row<any>
}

export interface QdsTableApi {
  /**
   * @deprecated in 2.2.0, replaced by
   * {@link QdsTableRootApi.getToolbarBindings}. Will be removed in the next major
   * version.
   */
  getActionBarBindings(): QdsTableActionBarBindings
  getBodyBindings(): QdsTableBodyBindings
  getCellActionBindings(): QdsTableCellActionBindings
  getCellBindings(props: QdsTableCellProps): QdsTableCellBindings
  getColumnDragPreviewBindings(): QdsTableColumnDragPreviewBindings
  getColumnDropIndicatorBindings(
    props: QdsTableColumnDropIndicatorProps,
  ): QdsTableColumnDropIndicatorBindings
  getColumnFilterActionBindings(
    props: QdsTableColumnFilterProps,
  ): QdsTableColumnFilterActionBindings
  getColumnHeaderActionBindings(): QdsTableColumnHeaderActionBindings
  getColumnResizerBindings(
    props: QdsTableColumnResizerProps,
  ): QdsTableColumnResizerBindings
  getColumnSortActionBindings(
    props: QdsTableColumnSortActionProps,
  ): QdsTableColumnSortActionBindings
  getDragHandleBindings(): QdsTableDragHandleBindings
  getFooterBindings(): QdsTableFooterBindings
  getHeaderBindings(): QdsTableHeaderBindings
  getHeaderCellBindings(
    props: QdsTableHeaderCellProps,
  ): QdsTableHeaderCellBindings
  getPaginationBindings(): QdsTablePaginationBindings
  /** @deprecated since 2.2.0. No longer used, migrate to {@link QdsTableRootApi} */
  getRootBindings(props: QdsTableApiProps): QdsTableRootBindings
  getRowBindings(props: QdsTableRowProps): QdsTableRowBindings
  getRowDragPreviewBindings(): QdsTableRowDragPreviewBindings
  getRowDropIndicatorBindings(
    props: QdsTableRowDropIndicatorProps,
  ): QdsTableRowDropIndicatorBindings
  getRowExpandButtonBindings(
    props: QdsTableRowExpandButtonProps,
  ): QdsTableRowExpandButtonBindings
  getScrollContainerBindings(): QdsTableScrollContainerBindings
  getTableBindings(): QdsTableTableBindings
  /**
   * @deprecated in next-release, replaced by
   * {@link QdsTableRootApi.getTitleBarBindings}. Will be removed in the next
   * major version.
   */
  getTitleBarBindings(): QdsTableTitleBarBindings
}

export interface QdsTableTitleBarRootBindings {
  className: TableClasses["titleBarRoot"]
  "data-size": QdsTableSize
}

export interface QdsTableTitleBarHeadingBindings {
  className: TableClasses["titleBarHeading"]
}

export interface QdsTableTitleBarDescriptionBindings {
  className: TableClasses["titleBarDescription"]
}

export interface QdsTableToolbarRootBindings {
  className: TableClasses["toolbarRoot"]
  "data-size": QdsTableSize
}

export interface QdsTableToolbarStartBindings {
  className: TableClasses["toolbarStart"]
}

export interface QdsTableToolbarEndBindings {
  className: TableClasses["toolbarEnd"]
}

export interface QdsTablePlaceholderRootBindings {
  className: TableClasses["placeholderRoot"]
  "data-size": QdsTableSize
}

export interface QdsTablePlaceholderActionBindings {
  className: TableClasses["placeholderAction"]
}

export interface QdsTablePlaceholderDescriptionBindings {
  className: TableClasses["placeholderDescription"]
}

export interface QdsTablePlaceholderHeadingBindings {
  className: TableClasses["placeholderHeading"]
}

export interface QdsTableFilterBarRootBindings {
  className: TableClasses["filterBarRoot"]
  "data-size": QdsTableSize
}

export interface QdsTableFilterBarFilterListProps {
  /**
   * Whether every applied filter is visible. When `false`, the list is clamped
   * to a single row.
   */
  expanded?: boolean
}

export interface QdsTableFilterBarFilterListBindings {
  className: TableClasses["filterBarFilterList"]
  "data-expanded": BooleanDataAttr
}

export interface QdsTableFilterBarClearTriggerBindings {
  className: TableClasses["filterBarClearTrigger"]
}

export interface QdsTableFilterBarExpandTriggerProps {
  /**
   * Whether every applied filter is visible. Toggles between the "+N more" and
   * "Show less" states.
   */
  expanded?: boolean
}

export interface QdsTableFilterBarExpandTriggerBindings {
  className: TableClasses["filterBarExpandTrigger"]
  "data-expanded": BooleanDataAttr
}

export interface QdsTableRootApi {
  getFilterBarBindings(): QdsTableFilterBarRootBindings
  getFilterBarButtonProps(): QdsButtonApiProps
  getFilterBarClearTriggerBindings(): QdsTableFilterBarClearTriggerBindings
  getFilterBarExpandTriggerBindings(
    props: QdsTableFilterBarExpandTriggerProps,
  ): QdsTableFilterBarExpandTriggerBindings
  /**
   * Props for the `Button` of the filter bar expand trigger. Its size doesn't
   * change with the table size.
   */
  getFilterBarExpandTriggerProps(): QdsButtonApiProps
  getFilterBarFilterListBindings(
    props: QdsTableFilterBarFilterListProps,
  ): QdsTableFilterBarFilterListBindings
  /**
   * Props for the `Tag` of each applied filter value in the filter list.
   */
  getFilterBarTagProps(): QdsTagApiProps
  /**
   * Props for the `Pagination.Root` of the table pagination, sized to the
   * table.
   */
  getPaginationProps(): QdsPaginationApiProps
  getPlaceholderActionBindings(): QdsTablePlaceholderActionBindings
  getPlaceholderBindings(): QdsTablePlaceholderRootBindings
  getPlaceholderButtonProps(): QdsButtonApiProps
  getPlaceholderDescriptionBindings(): QdsTablePlaceholderDescriptionBindings
  getPlaceholderHeadingBindings(): QdsTablePlaceholderHeadingBindings
  getRootBindings(): QdsTableRootBindings
  getTitleBarBindings(): QdsTableTitleBarRootBindings
  getTitleBarDescriptionBindings(): QdsTableTitleBarDescriptionBindings
  getTitleBarHeadingBindings(): QdsTableTitleBarHeadingBindings
  getToolbarBindings(): QdsTableToolbarRootBindings
  getToolbarButtonProps(): QdsButtonApiProps
  getToolbarEndBindings(): QdsTableToolbarEndBindings
  /**
   * Props for the inputs rendered inside the toolbar, such as `TextInput` and
   * `Select`, sized to the table.
   */
  getToolbarInputProps(): QdsInputContextProps
  getToolbarStartBindings(): QdsTableToolbarStartBindings
}
