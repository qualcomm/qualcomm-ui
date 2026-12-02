// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  TableTitleBarDescription,
  type TableTitleBarDescriptionProps,
} from "./table-title-bar-description.js"
import {
  TableTitleBarHeading,
  type TableTitleBarHeadingProps,
} from "./table-title-bar-heading.js"
import {
  TableTitleBarRoot,
  type TableTitleBarRootProps,
} from "./table-title-bar-root.js"

export type {
  TableTitleBarDescriptionProps,
  TableTitleBarHeadingProps,
  TableTitleBarRootProps,
}

type TableTitleBarComponent = {
  /**
   * Supporting text displayed below the heading. Renders a `<div>` element by
   * default.
   */
  Description: typeof TableTitleBarDescription
  /**
   * The title of the table. Renders a `<div>` element by default.
   */
  Heading: typeof TableTitleBarHeading
  /**
   * The root element of the title bar. Must be rendered within a `Table.Root`.
   * The heading and description sizes are derived from the table size.
   * Renders a `<div>` element by default.
   *
   * @example
   * ```tsx
   * <Table.Root>
   *   <TableTitleBar.Root>
   *     <TableTitleBar.Heading>Devices</TableTitleBar.Heading>
   *     <TableTitleBar.Description>
   *       Devices registered to your organization.
   *     </TableTitleBar.Description>
   *   </TableTitleBar.Root>
   *   <Table.ScrollContainer>
   *     <Table.Table>...</Table.Table>
   *   </Table.ScrollContainer>
   * </Table.Root>
   * ```
   */
  Root: typeof TableTitleBarRoot
}

export const TableTitleBar: TableTitleBarComponent = {
  Description: TableTitleBarDescription,
  Heading: TableTitleBarHeading,
  Root: TableTitleBarRoot,
}
