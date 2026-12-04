import type {FunctionComponent} from "react"

import {SkeletonBar, type SkeletonBarProps} from "./skeleton-bar.js"
import {SkeletonCircle, type SkeletonCircleProps} from "./skeleton-circle.js"
import {SkeletonRow, type SkeletonRowProps} from "./skeleton-row.js"
import {SkeletonText, type SkeletonTextProps} from "./skeleton-text.js"

export * from "./qds-skeleton-context.js"
export type {
  SkeletonBarProps,
  SkeletonCircleProps,
  SkeletonRowProps,
  SkeletonTextProps,
}

interface SkeletonComponent {
  /**
   * A rectangular placeholder. Fills the width of its container and matches the
   * current font size by default. Renders a `<div>` element by default.
   */
  Bar: FunctionComponent<SkeletonBarProps>
  /**
   * A circular placeholder, typically for avatars or icons. The height follows
   * the width. Renders a `<div>` element by default.
   */
  Circle: FunctionComponent<SkeletonCircleProps>
  /**
   * A horizontal row of equal-width bars, typically a placeholder for table or
   * list rows. Renders a `<div>` element by default.
   */
  Row: FunctionComponent<SkeletonRowProps>
  /**
   * A stack of bars that stands in for a paragraph of text. Renders a `<div>`
   * element by default.
   */
  Text: FunctionComponent<SkeletonTextProps>
}

export const Skeleton: SkeletonComponent = {
  Bar: SkeletonBar,
  Circle: SkeletonCircle,
  Row: SkeletonRow,
  Text: SkeletonText,
}
