// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {type Anatomy, createAnatomy} from "@qualcomm-ui/utils/anatomy"

const parts = ["block", "circle", "overlay", "text"] as const

export const skeletonAnatomy: Anatomy<"skeleton", (typeof parts)[number]> =
  createAnatomy("skeleton").parts(...parts)
