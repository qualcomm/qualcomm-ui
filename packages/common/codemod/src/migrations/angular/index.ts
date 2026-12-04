// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import type {MigrationGroup} from "../types.js"

import {angularEmphasisProps} from "./emphasis-props/emphasis-props.js"
import {angularInlineIconButton} from "./inline-icon-button/inline-icon-button.js"
import {angularSegmentedControl} from "./segmented-control/segmented-control.js"

export const angular: MigrationGroup<"@qualcomm-ui/angular"> = {
  codemods: [
    angularEmphasisProps,
    angularInlineIconButton,
    angularSegmentedControl,
  ],
  description:
    "Upgrades @qualcomm-ui/angular from v3 to v4. Replaces the deprecated emphasis props and values, InlineIconButton, and SegmentedControl.",
  name: "angular",
  packages: ["@qualcomm-ui/angular"],
}
