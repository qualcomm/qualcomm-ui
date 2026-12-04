// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {MigrationGroup} from "../types.js"

import {reactEmphasisProps} from "./emphasis-props/emphasis-props.js"
import {reactInlineIconButton} from "./inline-icon-button/inline-icon-button.js"
import {reactSegmentedControl} from "./segmented-control/segmented-control.js"
import {reactTablePagination} from "./table-pagination/table-pagination.js"
import {reactTableTitleBar} from "./table-title-bar/table-title-bar.js"
import {reactTableToolbar} from "./table-toolbar/table-toolbar.js"

export const react: MigrationGroup<"@qualcomm-ui/react"> = {
  codemods: [
    reactEmphasisProps,
    reactInlineIconButton,
    reactTableToolbar,
    reactTablePagination,
    reactTableTitleBar,
    reactSegmentedControl,
  ],
  description:
    "Upgrades @qualcomm-ui/react from v1 to v2. Replaces the deprecated emphasis props and values, InlineIconButton, Table.ActionBar, Table.Pagination, Table.TitleBar, and SegmentedControl.",
  name: "react",
  packages: ["@qualcomm-ui/react"],
}
