export type {SkeletonBlockProps} from "./skeleton-block.js"
export type {SkeletonCircleProps} from "./skeleton-circle.js"
export type {SkeletonOverlayProviderProps} from "./skeleton-overlay-provider.js"
export type {SkeletonOverlayProps} from "./skeleton-overlay.js"
export type {SkeletonTextProps} from "./skeleton-text.js"

export * from "./qds-skeleton-context.js"
export * from "./skeleton-overlay-context.js"

/**
 * Skeleton placeholders. Each part is a separate ES module export, so apps only
 * bundle the parts they render.
 */
export * as Skeleton from "./skeleton-parts.js"
