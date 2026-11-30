// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {QdsButtonApiProps} from "@qualcomm-ui/qds-core/button"
import type {QdsInputContextProps} from "@qualcomm-ui/qds-core/input"
import type {QdsPaginationApiProps} from "@qualcomm-ui/qds-core/pagination"
import type {QdsTagApiProps} from "@qualcomm-ui/qds-core/tag"
import {booleanDataAttr} from "@qualcomm-ui/utils/attributes"
import type {PropNormalizer} from "@qualcomm-ui/utils/machine"

import {tableClasses} from "./table.classes.js"
import type {
  QdsTableActionBarBindings,
  QdsTableFilterBarClearTriggerBindings,
  QdsTableFilterBarExpandTriggerBindings,
  QdsTableFilterBarExpandTriggerProps,
  QdsTableFilterBarFilterListBindings,
  QdsTableFilterBarFilterListProps,
  QdsTableFilterBarRootBindings,
  QdsTableApi,
  QdsTableApiProps,
  QdsTableBodyBindings,
  QdsTableCellActionBindings,
  QdsTableCellBindings,
  QdsTableCellProps,
  QdsTableColumnDragPreviewBindings,
  QdsTableColumnDropIndicatorBindings,
  QdsTableColumnDropIndicatorProps,
  QdsTableColumnFilterActionBindings,
  QdsTableColumnFilterProps,
  QdsTableColumnHeaderActionBindings,
  QdsTableColumnResizerBindings,
  QdsTableColumnResizerProps,
  QdsTableColumnSortActionBindings,
  QdsTableColumnSortActionProps,
  QdsTableDragHandleBindings,
  QdsTableRootApi,
  QdsTableFooterBindings,
  QdsTableHeaderBindings,
  QdsTableHeaderCellBindings,
  QdsTableHeaderCellProps,
  QdsTablePaginationBindings,
  QdsTableRootBindings,
  QdsTableRowBindings,
  QdsTableRowDragPreviewBindings,
  QdsTableRowDropIndicatorBindings,
  QdsTableRowDropIndicatorProps,
  QdsTableRowExpandButtonBindings,
  QdsTableRowExpandButtonProps,
  QdsTableRowProps,
  QdsTableScrollContainerBindings,
  QdsTableTableBindings,
  QdsTableTitleBarBindings,
  QdsTableTitleBarDescriptionBindings,
  QdsTableTitleBarHeadingBindings,
  QdsTableTitleBarRootBindings,
  QdsTableToolbarRootBindings,
  QdsTableToolbarEndBindings,
  QdsTableToolbarStartBindings,
  QdsTablePlaceholderActionBindings,
  QdsTablePlaceholderDescriptionBindings,
  QdsTablePlaceholderRootBindings,
  QdsTablePlaceholderHeadingBindings,
} from "./table.types.js"

export function createQdsTableApi(normalize: PropNormalizer): QdsTableApi {
  return {
    getActionBarBindings(): QdsTableActionBarBindings {
      return normalize.element({className: tableClasses.actionBar})
    },
    getBodyBindings(): QdsTableBodyBindings {
      return normalize.element({className: tableClasses.body})
    },
    getCellActionBindings(): QdsTableCellActionBindings {
      return normalize.element({className: tableClasses.cellAction})
    },
    getCellBindings(props: QdsTableCellProps): QdsTableCellBindings {
      return normalize.element({
        className: tableClasses.cell,
        "data-aggregated": booleanDataAttr(props.cell?.getIsAggregated?.()),
        "data-grouped": booleanDataAttr(props.cell?.getIsGrouped?.()),
      })
    },
    getColumnDragPreviewBindings(): QdsTableColumnDragPreviewBindings {
      return normalize.element({className: tableClasses.dragPreview})
    },
    getColumnDropIndicatorBindings(
      props: QdsTableColumnDropIndicatorProps,
    ): QdsTableColumnDropIndicatorBindings {
      const index = props.columnIndex ?? -1
      const sourceIndex = props.sourceColumnIndex ?? -1

      return normalize.element({
        className: tableClasses.columnDropIndicator,
        "data-closest-edge": props.closestEdge,
        "data-drag-direction":
          index > -1 && sourceIndex > -1 && index > sourceIndex
            ? "right"
            : "left",
        "data-is-over-source": booleanDataAttr(sourceIndex === index),
      })
    },
    getColumnFilterActionBindings(
      props: QdsTableColumnFilterProps,
    ): QdsTableColumnFilterActionBindings {
      return normalize.button({
        "aria-label": props.header
          ? `Filter ${props.header.column.getFilterLabel()}`
          : "Filter",
        className: tableClasses.columnFilterAction,
        "data-is-filtered": booleanDataAttr(
          props?.isFiltered || props.header?.column.getIsFiltered(),
        ),
      })
    },
    getColumnHeaderActionBindings(): QdsTableColumnHeaderActionBindings {
      return normalize.button({className: tableClasses.columnHeaderAction})
    },
    getColumnResizerBindings(
      props: QdsTableColumnResizerProps,
    ): QdsTableColumnResizerBindings {
      const header = props.header
      const isResizing = header.column.getIsResizing()
      return normalize.button({
        className: tableClasses.columnResizer,
        "data-resizing": booleanDataAttr(isResizing),
        onDoubleClick: () => header.column.resetSize(),
        onMouseDown: (event) => header.getResizeHandler()(event),
        onTouchStart: (event) => header.getResizeHandler()(event),
      })
    },
    getColumnSortActionBindings(
      props: QdsTableColumnSortActionProps,
    ): QdsTableColumnSortActionBindings {
      const sortDirection = props.header.column.getIsSorted()
      const nextOrder = props.header.column.getNextSortingOrder()
      // TODO: validate with regression test
      return normalize.element({
        "aria-label":
          nextOrder === "asc"
            ? "Sort ascending"
            : nextOrder === "desc"
              ? "Sort descending"
              : "Remove sort",
        className: tableClasses.columnSortAction,
        "data-sort-direction": sortDirection || undefined,
        onClick: (event) => {
          if (!event.defaultPrevented) {
            return props.header.column.getToggleSortingHandler()?.(event)
          }
        },
      })
    },
    getDragHandleBindings(): QdsTableDragHandleBindings {
      return normalize.element({className: tableClasses.dragHandle})
    },
    getFooterBindings(): QdsTableFooterBindings {
      return normalize.element({className: tableClasses.footer})
    },
    getHeaderBindings(): QdsTableHeaderBindings {
      return normalize.element({className: tableClasses.header})
    },
    getHeaderCellBindings(
      props: QdsTableHeaderCellProps,
    ): QdsTableHeaderCellBindings {
      return normalize.element({
        className: tableClasses.headerCell,
        "data-dragging": booleanDataAttr(props.isDragging),
        "data-dragging-over": booleanDataAttr(props.isDraggingOver),
        "data-resizing": booleanDataAttr(props.isResizing),
      })
    },
    getPaginationBindings(): QdsTablePaginationBindings {
      return normalize.element({className: tableClasses.pagination})
    },
    getRootBindings(props: QdsTableApiProps): QdsTableRootBindings {
      const size = props.size || "md"
      return normalize.element({
        className: tableClasses.root,
        "data-show-column-divider": booleanDataAttr(props.showColumnDivider),
        "data-size": size,
      })
    },
    getRowBindings(props: QdsTableRowProps): QdsTableRowBindings {
      return normalize.element({
        className: tableClasses.row,
        "data-dragging": booleanDataAttr(props.isDragging),
        "data-dragging-over": booleanDataAttr(props.isDraggingOver),
        "data-selected": booleanDataAttr(props.isSelected),
      })
    },
    getRowDragPreviewBindings(): QdsTableRowDragPreviewBindings {
      return normalize.element({className: tableClasses.dragPreview})
    },
    getRowDropIndicatorBindings(
      props: QdsTableRowDropIndicatorProps,
    ): QdsTableRowDropIndicatorBindings {
      const rowIndex = props.rowIndex ?? -1
      const sourceIndex = props.sourceIndex ?? -1

      return normalize.element({
        className: tableClasses.rowDropIndicator,
        "data-closest-edge": props.closestEdge,
        "data-drag-direction":
          rowIndex > -1 && sourceIndex > -1 && rowIndex > sourceIndex
            ? "down"
            : "up",
        "data-is-over-source": booleanDataAttr(sourceIndex === rowIndex),
      })
    },
    getRowExpandButtonBindings(
      props: QdsTableRowExpandButtonProps,
    ): QdsTableRowExpandButtonBindings {
      return normalize.button({
        "aria-label":
          (props.isExpanded ?? props.row.getIsExpanded())
            ? "Collapse row"
            : "Expand row",
        className: tableClasses.rowExpandButton,
        "data-expanded": booleanDataAttr(props.row.getIsExpanded()),
        disabled: !props.row.getCanExpand(),
        onClick: props.row.getToggleExpandedHandler(),
      })
    },
    getScrollContainerBindings(): QdsTableScrollContainerBindings {
      return normalize.element({className: tableClasses.scrollContainer})
    },
    getTableBindings(): QdsTableTableBindings {
      return normalize.element({className: tableClasses.table})
    },
    getTitleBarBindings(): QdsTableTitleBarBindings {
      return normalize.element({className: tableClasses.titleBar})
    },
  }
}

export function createQdsTableRootApi(
  props: QdsTableApiProps,
  normalize: PropNormalizer,
): QdsTableRootApi {
  const size = props.size || "md"

  return {
    getFilterBarBindings(): QdsTableFilterBarRootBindings {
      return normalize.element({
        className: tableClasses.filterBarRoot,
        "data-size": size,
      })
    },
    getFilterBarButtonProps(): QdsButtonApiProps {
      return {
        density: "compact",
        size: "md",
        variant: "ghost",
      }
    },
    getFilterBarClearTriggerBindings(): QdsTableFilterBarClearTriggerBindings {
      return normalize.button({
        className: tableClasses.filterBarClearTrigger,
      })
    },
    getFilterBarExpandTriggerBindings(
      expandTriggerProps: QdsTableFilterBarExpandTriggerProps,
    ): QdsTableFilterBarExpandTriggerBindings {
      return normalize.button({
        className: tableClasses.filterBarExpandTrigger,
        "data-expanded": booleanDataAttr(expandTriggerProps.expanded),
      })
    },
    getFilterBarExpandTriggerProps(): QdsButtonApiProps {
      return {
        size: "md",
      }
    },
    getFilterBarFilterListBindings(
      filterListProps: QdsTableFilterBarFilterListProps,
    ): QdsTableFilterBarFilterListBindings {
      return normalize.element({
        className: tableClasses.filterBarFilterList,
        "data-expanded": booleanDataAttr(filterListProps.expanded),
      })
    },
    getFilterBarTagProps(): QdsTagApiProps {
      return {
        emphasis: "neutral-outline",
        shape: "rounded",
        size: "md",
        variant: "dismissable",
      }
    },
    getPaginationProps(): QdsPaginationApiProps {
      return {
        size: size === "lg" ? "md" : "sm",
      }
    },
    getPlaceholderActionBindings(): QdsTablePlaceholderActionBindings {
      return normalize.element({className: tableClasses.placeholderAction})
    },
    getPlaceholderBindings(): QdsTablePlaceholderRootBindings {
      return normalize.element({
        className: tableClasses.placeholderRoot,
        "data-size": size,
      })
    },
    getPlaceholderButtonProps(): QdsButtonApiProps {
      return {
        size: size === "lg" ? "md" : "sm",
      }
    },
    getPlaceholderDescriptionBindings(): QdsTablePlaceholderDescriptionBindings {
      return normalize.element({className: tableClasses.placeholderDescription})
    },
    getPlaceholderHeadingBindings(): QdsTablePlaceholderHeadingBindings {
      return normalize.element({className: tableClasses.placeholderHeading})
    },
    getRootBindings(): QdsTableRootBindings {
      return normalize.element({
        className: tableClasses.root,
        "data-show-column-divider": booleanDataAttr(props.showColumnDivider),
        "data-size": size,
      })
    },
    getTitleBarBindings(): QdsTableTitleBarRootBindings {
      return normalize.element({
        className: tableClasses.titleBarRoot,
        "data-size": size,
      })
    },
    getTitleBarDescriptionBindings(): QdsTableTitleBarDescriptionBindings {
      return normalize.element({className: tableClasses.titleBarDescription})
    },
    getTitleBarHeadingBindings(): QdsTableTitleBarHeadingBindings {
      return normalize.element({className: tableClasses.titleBarHeading})
    },
    getToolbarBindings(): QdsTableToolbarRootBindings {
      return normalize.element({
        className: tableClasses.toolbarRoot,
        "data-size": size,
      })
    },
    getToolbarButtonProps(): QdsButtonApiProps {
      return {
        size: size === "lg" ? "md" : "sm",
      }
    },
    getToolbarEndBindings(): QdsTableToolbarEndBindings {
      return normalize.element({className: tableClasses.toolbarEnd})
    },
    getToolbarInputProps(): QdsInputContextProps {
      return {
        size: size === "lg" ? "md" : "sm",
      }
    },
    getToolbarStartBindings(): QdsTableToolbarStartBindings {
      return normalize.element({className: tableClasses.toolbarStart})
    },
  }
}
