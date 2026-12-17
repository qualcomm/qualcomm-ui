# @qualcomm-ui/codemod

Codemod utilities for automatic QUI package migrations

## How to

Run a migration from your project root (the directory containing `package.json`):

```shell
npx @qualcomm-ui/codemod@latest migrate qui-docs
```

The CLI detects the major version of each package in the migration and runs every codemod for those versions, including on projects that are already upgraded. It then updates `package.json` to the new versions.

With `--force`, every codemod runs regardless of detected versions, including in packages that use migrated code without listing the migrated packages as dependencies. It skips safety checks that cancel the migration. Updates to dependencies in `package.json` remain limited to packages detected at or past a codemod's starting version; `--force` never adds dependencies or bypasses run-record checks for already-migrated files.

| Option            | Description                                                                                        |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| `-d, --dir <dir>` | Project root containing `package.json` (default: `.`)                                              |
| `--dry-run`       | Preview changes without writing files                                                              |
| `--force`         | Run every codemod regardless of detected versions and skip safety checks that cancel the migration |

Run the following command to see the available migrations and options:

```shell
npx @qualcomm-ui/codemod@latest migrate --help
```

## Migrations

### qui-docs

Packages: `@qualcomm-ui/mdx-vite`, `@qualcomm-ui/react-mdx`, `@qualcomm-ui/react-router-utils`

| Codemod                     | Versions                                  | Description                                                                                                                                                                            |
| --------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fallback-route`            | `@qualcomm-ui/react-router-utils` v1 → v3 | Creates the fallback route (`$.tsx`) or adds its missing `createFallbackRouteLoader` export                                                                                            |
| `not-found-route`           | `@qualcomm-ui/react-router-utils` v2 → v3 | Adds the `NotFound` component to the fallback route (`$.tsx`) that uses `createFallbackRouteLoader`                                                                                    |
| `fallback-route-middleware` | `@qualcomm-ui/react-router-utils` v3      | Adds `createFallbackRouteMiddleware` to the fallback route (`$.tsx`) with the loader's arguments and extracts inline arguments into a shared `fallbackRouteArgs` constant              |
| `docs-context-names`        | `@qualcomm-ui/react-mdx` v3               | Renames the deprecated docs context exports to their replacements and moves the page context imports from `@qualcomm-ui/react-mdx/docs-layout` to `@qualcomm-ui/react-mdx/context`     |
| `remove-open-web-ui`        | `@qualcomm-ui/mdx-vite` v4                | Removes the `knowledge.integrations` field from `qui-docs.config.*`                                                                                                                    |
| `validate-page-links`       | `@qualcomm-ui/mdx-vite` v4 → v5           | Replaces the removed `validatePageLinks` option with the `lint.brokenLinks` rule: `false` becomes `brokenLinks: "off"` unless `lint.brokenLinks` is already set, and `true` is removed |

`fallback-route` runs first and reads `appDirectory` (default: `app`) and `pageDirectory` (default: `routes`) from each `qui-docs.config.{ts,mts,cts,js,mjs,cjs}` in the project. It targets `<appDirectory>/<pageDirectory>/$.tsx`, resolving `appDirectory` from the project root. Config objects are followed through `satisfies`/`as`, wrapper calls, and same-file variables. The loader reuses the identifier passed to `createFallbackRouteMiddleware` or an existing `fallbackRouteArgs` constant. Otherwise it uses `{exports: siteData.exports, getPages, getSections}`, adding required imports and reusing aliases. The loader goes after the middleware export or, without middleware, after the imports. Manual updates are reported for a different exported loader, such as the legacy loader that throws a 404 response, an unexported `loader` binding, inline middleware arguments, conflicting `getPages`/`getSections`/`siteData` bindings, or config directories that cannot be read statically. Subsequent codemods add the `NotFound` default export and middleware in the same run. In `--dry-run`, a missing file is not created, so those codemods report no matching route and their changes to the new file are not shown. For an existing file, they read the original file without the proposed loader.

`fallback-route-middleware` requires `createFallbackRouteMiddleware` and `FallbackRouteArgs`, added to `@qualcomm-ui/react-router-utils` in the minor release after 3.0.2. The migration does not update `@qualcomm-ui/react-router-utils` in `package.json` for 3.x projects, so projects on 3.0.x must upgrade it before running the codemod, or the new imports will not resolve. This codemod is required for sites with a `NotFound` default export. Without the middleware, React Router renders the loader's `*.md`, `pages.json`, and `sections.json` responses as HTML.

`docs-context-names` targets names added in a later 3.x release of `@qualcomm-ui/react-mdx`. The migration does not update `@qualcomm-ui/react-mdx` in `package.json`, so projects on an earlier 3.x release (such as 3.0.0) must upgrade it before running the codemod, or the new imports will not resolve. The old names remain as deprecated aliases, so this codemod is optional.

| Deprecated                     | Replacement                |
| ------------------------------ | -------------------------- |
| `SiteContextProvider`          | `DocsManifestProvider`     |
| `useSiteContext`               | `useDocsManifestContext`   |
| `SiteDataContextValue`         | `DocsManifestContextValue` |
| `MdxDocsProvider`              | `DocsRuntimeProvider`      |
| `useMdxDocsContext`            | `useDocsRuntimeContext`    |
| `MdxDocsContextValue`          | `DocsRuntimeContextValue`  |
| `MdxDocsLayoutContextProvider` | `DocsPageProvider`         |
| `useMdxDocsLayoutContext`      | `useDocsPageContext`       |
| `MdxDocsLayoutContextState`    | `DocsPageContextValue`     |

The codemod rewrites TS and JS files only, not MDX. It does not reformat edited imports, so run your formatter afterward. It reports the following for manual update instead of rewriting them:

- Namespace imports of the docs-layout entry (`ns.useMdxDocsLayoutContext`)
- Re-exports of the page context from the docs-layout entry

### qds-v2-tokens

Packages: `@qualcomm-ui/qds-core`, `@qualcomm-ui/tailwind-plugin`

> [!WARNING]
> Only run this one-time migration if you know both conditions apply:
>
> - You upgraded from `@qualcomm-ui/qds-core` v1 to v2.
> - You used QDS spacing, sizing, or border radius tokens directly as Tailwind utilities (such as `p-qds-40`) or CSS variables (such as `var(--spacing-40)`, `--border-radius-*`, or `--sizing-*`).
>
> Do not run it on projects that started on v2 or never referenced these tokens directly. Some legacy and new steps share names with different pixel values: legacy `--spacing-100` is 16px, while new `--spacing-100` is 4px. Without a migration record, files using only shared steps are treated as legacy. The codemod can rename tokens that are already correct.

The CLI displays this warning before running. Future QDS codemods will use a separate migration.

| Codemod         | Versions                                                                       | Description                                                                                                                                                                            |
| --------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `qds-v2-tokens` | `@qualcomm-ui/qds-core` v1 → v2 and `@qualcomm-ui/tailwind-plugin` v1 → v2 | Renames legacy `--spacing-*`, `--sizing-*`, and `--border-radius-*` CSS variables, Tailwind spacing utilities, and `--spacing-qds-*` theme variables to steps with the same pixel value |

The codemod runs when either package is detected at v1 or later. Detected v1 dependencies are updated to v2. Tailwind spacing utilities are renamed even when `@qualcomm-ui/tailwind-plugin` isn't listed in `package.json`.

Run the migration:

```shell
npx @qualcomm-ui/codemod@latest migrate qds-v2-tokens
```

Running before or after upgrading the packages produces the same token replacements. Use `--dry-run` to preview changes.

`qds-v2-tokens` renames `p-qds-40` to `p-qds-100`. It preserves variants and negative values (`md:-mt-qds-40` → `md:-mt-qds-100`).

Tailwind border radius utilities and `--radius-*` variables are not changed. The plugin keeps the same names and pixel values, backed by the renamed tokens (`rounded-md` is still 4px). It adds `rounded-2xl` (14px), `rounded-3xl` (16px), `rounded-4xl` (20px), and `rounded-5xl` (24px). This applies to every side and corner variant, including `rounded-t-md`, `rounded-s-md`, and `rounded-ee-md`.

The Tailwind plugin has no sizing utilities. Sizing tokens in arbitrary values (`w-[var(--sizing-70)]` → `w-[var(--sizing-400)]`) are handled by `qds-v2-tokens`.

The codemod scans css, scss, sass, less, pcss, html, ts, tsx, mts, cts, js, jsx, mjs, cjs, vue, svelte, md, and mdx files. It ignores `node_modules`, `dist`, `build`, `coverage`, `.angular`, `.react-router`, and `CHANGELOG.md`. Source-file replacements preserve formatting.

Some legacy steps are valid new steps with different pixel values. The legacy `--spacing-100` is 16px and becomes `--spacing-400`. The new `--spacing-100` is 4px. Each scale is renamed in a single pass, so a token is never renamed twice in one run.

Before writing anything, `qds-v2-tokens` checks every scanned file. If any contains steps found only in v2 (new-only steps), such as `--spacing-25`, `--sizing-900`, or `p-qds-1000`, the entire migration is cancelled, including dry runs. No files are changed. Dependencies and the record in `package.json` are not updated. The CLI exits with code 1. The error lists up to 10 files with their v2-only tokens. It explains the pixel-value differences between shared legacy and v2 steps and suggests `--force`. Files covered by a `qui.completedMigrations` record are checked too. Reruns on migrated projects and monorepo-root runs after a package migration are cancelled when scanned files contain v2-only steps. `--force` skips this check.

After the check passes or is skipped with `--force`, migration detection is per file and scale. Steps found only in the legacy scale are renamed, including in recorded files. Shared steps are renamed in legacy files. A file with new-only steps and no legacy-only steps is treated as migrated, so its shared steps are preserved.

A file that mixes legacy-only, new-only, and shared steps within the same scale is reported for a manual update with suggested replacements. That scale is not rewritten.

With `--force`, a project without a record is treated as migrated by hand when a scale uses new-only steps and no legacy-only steps. Shared steps in that scale are left unchanged. Without a record or new-only steps, files containing only shared steps are treated as legacy.

After renaming tokens, `qds-v2-tokens` adds its name to `qui.completedMigrations`, an array of codemod names in the `package.json` of the directory passed to `-d` (default: the current directory). No record is added if that directory or an ancestor already records the codemod. Entries that aren't strings, and a `completedMigrations` value that isn't an array, are ignored. The `note` field marks the record as managed:

```json
"qui": {
  "note": "Managed by @qualcomm-ui/codemod to track applied migrations. Do not edit or remove.",
  "completedMigrations": ["qds-v2-tokens"]
}
```

On later runs, a file counts as recorded when the `package.json` of its directory or any ancestor directory up to the filesystem root records the codemod. Recorded files keep their shared steps unless they contain legacy-only steps. Running in a monorepo package (`-d packages/app`) and then from the root, or in the reverse order, does not rename the package's migrated tokens again. Such runs require `--force` when scanned files contain v2-only steps.

Commit the `qui` field and do not edit or remove it. Removing it from a project whose files contain only shared steps causes a later run to rename those tokens again.

Token names built at runtime, such as `` `--spacing-${step}` ``, are not rewritten. Bare names without the `--` prefix, such as `"spacing-40"`, are not rewritten.

Spacing step replacements apply to `--spacing-*`, Tailwind spacing utilities, and `--spacing-qds-*`:

| Legacy | New    |
| ------ | ------ |
| `0`    | `0`    |
| `10`   | `25`   |
| `20`   | `50`   |
| `30`   | `75`   |
| `40`   | `100`  |
| `50`   | `150`  |
| `60`   | `175`  |
| `70`   | `200`  |
| `80`   | `250`  |
| `90`   | `300`  |
| `100`  | `400`  |
| `110`  | `500`  |
| `120`  | `600`  |
| `130`  | `700`  |
| `140`  | `800`  |
| `150`  | `900`  |
| `160`  | `1000` |
| `170`  | `1100` |
| `180`  | `1200` |
| `190`  | `1300` |
| `200`  | `1400` |
| `210`  | `1500` |
| `220`  | `1600` |
| `230`  | `1700` |
| `240`  | `1800` |
| `250`  | `1900` |
| `260`  | `2000` |
| `270`  | `2100` |
| `280`  | `2200` |
| `290`  | `2300` |
| `300`  | `2400` |
| `310`  | `2500` |
| `320`  | `3000` |
| `330`  | `3300` |

Sizing step replacements apply to `--sizing-*`:

| Legacy | New    |
| ------ | ------ |
| `10`   | `25`   |
| `20`   | `50`   |
| `30`   | `100`  |
| `40`   | `150`  |
| `50`   | `200`  |
| `60`   | `300`  |
| `70`   | `400`  |
| `80`   | `500`  |
| `90`   | `600`  |
| `100`  | `700`  |
| `110`  | `750`  |
| `120`  | `800`  |
| `125`  | `850`  |
| `130`  | `950`  |
| `140`  | `1000` |
| `150`  | `1150` |
| `160`  | `1200` |
| `170`  | `1400` |
| `180`  | `2000` |
| `190`  | `3000` |
| `200`  | `4000` |

Border radius replacements apply only to `--border-radius-*`:

| Legacy    | New   |
| --------- | ----- |
| `lg`      | `150` |
| `md`      | `100` |
| `none`    | `0`   |
| `rounded` | `max` |
| `sm`      | `75`  |
| `xl`      | `200` |
| `xs`      | `50`  |
| `xxl`     | `300` |

### react

Packages: `@qualcomm-ui/react`

| Codemod              | Versions                     | Description                                                                                                                                                                                                                        |
| -------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `emphasis-props`     | `@qualcomm-ui/react` v1 → v2 | Replaces the deprecated `variant` prop of Slider and SegmentedControl with `emphasis`, deprecated `emphasis` values, and deprecated variant type names                                                                             |
| `inline-icon-button` | `@qualcomm-ui/react` v1 → v2 | Replaces the deprecated InlineIconButton with the compact ghost IconButton (`<IconButton density="compact" variant="ghost">`)                                                                                                      |
| `table-toolbar`      | `@qualcomm-ui/react` v2      | Replaces the deprecated `Table.ActionBar` with `TableToolbar.Root` and wraps its children in `TableToolbar.Start`                                                                                                                  |
| `table-pagination`   | `@qualcomm-ui/react` v2      | Replaces the deprecated `Table.Pagination` with `TablePagination` and moves `TablePaginationProps`, `useTablePagination`, and `UseTablePaginationOptions` from `@qualcomm-ui/react/table` to `@qualcomm-ui/react/table-pagination` |
| `table-title-bar`    | `@qualcomm-ui/react` v2      | Replaces the deprecated `Table.TitleBar` with `TableTitleBar.Root` and moves `TableTitleBarProps` to `TableTitleBarRootProps` from `@qualcomm-ui/react/table-title-bar`                                                            |
| `segmented-control`  | `@qualcomm-ui/react` v2      | Replaces the deprecated SegmentedControl with SegmentGroup and moves its types and context from `@qualcomm-ui/react/segmented-control` to `@qualcomm-ui/react/segment-group`                                                       |

Run the migration:

```shell
npx @qualcomm-ui/codemod@latest migrate react
```

The deprecated props, values, types, InlineIconButton, `Table.ActionBar`, `Table.Pagination`, `Table.TitleBar`, SegmentedControl, and the pagination exports of `@qualcomm-ui/react/table` remain supported in v2. Run all six codemods before or after upgrading. Detected v1 dependencies are updated to v2 in `package.json`. Running them again makes no changes.

`table-toolbar` requires `TableToolbar`, added to `@qualcomm-ui/react` in 2.3.0. `table-pagination` and `table-title-bar` require `@qualcomm-ui/react/table-pagination` and `@qualcomm-ui/react/table-title-bar`, added in the minor release after 2.3.0. `segmented-control` requires `@qualcomm-ui/react/segment-group`, added in 2.6.0. The migration does not update 2.x ranges, and it bumps a v1 `~` range to `~2.0.0`, which stays on 2.0.x. Projects on an earlier release, or with a `~2.0.0` range after the bump, must update the `@qualcomm-ui/react` range in `package.json` to allow these releases, or the new imports will not resolve.

All six codemods scan ts, tsx, mts, cts, js, jsx, mjs, and cjs files. They ignore `node_modules`, `dist`, `build`, `coverage`, and `.react-router`. Edits preserve formatting. New attributes go on their own lines when the element's attributes are already on separate lines. Edited props are not re-sorted, and edited code is not reformatted, so run your formatter afterward.

#### emphasis-props

`emphasis-props` matches `Slider`, `Slider.Root`, `SegmentedControl.Root`, `Tag`, `Breadcrumbs.Root`, `Progress`, `Progress.Root`, `ProgressRing`, and `ProgressRing.Root` imported from their `@qualcomm-ui/react/<component>` entry points. Aliased and namespace imports are supported. Same-name components from other libraries are ignored.

Prop replacements:

| Components               | Deprecated | Replacement |
| ------------------------ | ---------- | ----------- |
| Slider, SegmentedControl | `variant`  | `emphasis`  |

Value replacements apply to `emphasis` and the deprecated `variant` prop:

| Components                                                    | Deprecated        | Replacement       |
| ------------------------------------------------------------- | ----------------- | ----------------- |
| Slider, SegmentedControl, Breadcrumbs, Progress, ProgressRing | `primary`         | `brand`           |
| Tag                                                           | `outline-brand`   | `brand-outline`   |
| Tag                                                           | `outline-neutral` | `neutral-outline` |
| Tag                                                           | `kiwi`            | `lime`            |

Tag's own `variant` values (`selectable`, `link`, `dismissable`) are unrelated and unchanged.

Type replacements apply to `@qualcomm-ui/qds-core/slider` and `@qualcomm-ui/qds-core/segmented-control`:

| Deprecated                   | Replacement                   |
| ---------------------------- | ----------------------------- |
| `QdsSliderVariant`           | `QdsSliderEmphasis`           |
| `QdsSegmentedControlVariant` | `QdsSegmentedControlEmphasis` |

Type imports, re-exports, and their references are renamed. Aliased imports and re-exports keep their local or exported name. If the replacement name is already imported, the old import keeps its local name (`QdsSliderEmphasis as QdsSliderVariant`).

Values are replaced in string literals, conditional branches (`a ? "primary" : "neutral"`), operands of `??` or `||`, and the right operand of `&&`. Other expressions, such as `variant={value}`, only have the prop renamed. `emphasis` accepts deprecated values, so behavior does not change.

Slider or SegmentedControl elements with both `variant` and `emphasis` are left unchanged and reported for manual update. Remove `variant`; `emphasis` takes precedence at runtime.

Spread props, prop objects or arrays built elsewhere, direct qds-core API usage (`createQdsSliderApi`, `api.variant`), and CSS are not rewritten. Slider and SegmentedControl render `data-emphasis` instead of `data-variant`. Update custom CSS targeting `[data-variant]` on those components manually.

#### inline-icon-button

`inline-icon-button` renames `InlineIconButton` to `IconButton` and `InlineIconButtonProps` to `IconButtonProps`, including their references. It moves the imports from `@qualcomm-ui/react/inline-icon-button` to `@qualcomm-ui/react/button`, merging into an existing import. Aliased imports keep their local name. An existing `IconButton` import, aliased or not, is reused. If another declaration uses `IconButton`, the import keeps the old local name (`IconButton as InlineIconButton`).

JSX elements get `density="compact"` after the tag name. Any `variant` value or expression is replaced with `variant="ghost"`, or the attribute is added if missing. InlineIconButton is ghost-styled, but IconButton defaults to `variant="fill"`. The old `variant` (`fixed` or `scale`) controls icon size and has no equivalent. A compact IconButton's icon size follows `size`. `emphasis`, `size`, and `icon` are kept as is. Their values are valid on IconButton.

References outside JSX, such as passing the component as a value or `export {InlineIconButton}`, are renamed and reported for manual update. Add the density and variant at their render sites.

It reports the following for manual update instead of rewriting them:

- Namespace imports of `@qualcomm-ui/react/inline-icon-button`
- Re-exports from `@qualcomm-ui/react/inline-icon-button`

`Menu.InlineIconButton` is not deprecated and is not rewritten. Spread props are not rewritten. A spread containing InlineIconButton's `variant` fails type checking against IconButton. CSS targeting InlineIconButton classes or data attributes is not rewritten. Update it manually.

#### table-toolbar

`table-toolbar` matches `Table` imported from `@qualcomm-ui/react/table`, including aliased imports. A `Table` from another library and shadowed local bindings are ignored.

`<Table.ActionBar>` becomes `<TableToolbar.Root>`, and its props stay on Root. Its children are wrapped in `<TableToolbar.Start>`. TableToolbar.Root lays out its children with `justify-content: space-between`, so unwrapped children would spread across the toolbar. Start keeps them start-aligned, matching the old action bar. Multiline children are indented one level, unless they contain a string or template literal that spans lines. Self-closing and empty elements are not wrapped.

Layout utilities on the old action bar that spaced its children, such as `gap-*`, stay on Root and now space Start and End. Move them to `TableToolbar.Start` manually.

It imports `TableToolbar` from `@qualcomm-ui/react/table-toolbar` after the Table import, merging into an existing import. An existing `TableToolbar` import, aliased or not, is reused. If another declaration uses `TableToolbar`, the import is aliased to `QuiTableToolbar`. `typeof Table.ActionBar` becomes `typeof TableToolbar.Root`. When `Table.ActionBar` only appears in type queries, `TableToolbar` is imported type-only.

`TableActionBarProps` is renamed to `TableToolbarRootProps`, including its references, and its import moves to `@qualcomm-ui/react/table-toolbar`. Aliased imports keep their local name. An existing `TableToolbarRootProps` import, aliased or not, is reused. If another declaration uses `TableToolbarRootProps`, the import keeps the old local name (`TableToolbarRootProps as TableActionBarProps`).

It reports the following for manual update:

- `Table.ActionBar` used outside JSX, such as passing it as a value. It is renamed, but its children can't be wrapped. Wrap them in `TableToolbar.Start` where it's rendered.
- A `Table.ActionBar` element with no `Table.Root` ancestor in the same file. It is renamed. `TableToolbar.Root` reads the table root context and throws outside `Table.Root`, which `Table.ActionBar` didn't. Check that it's rendered within one.
- Namespace imports of `@qualcomm-ui/react/table` (`ns.Table.ActionBar`, `ns.TableActionBarProps`). They are left unchanged.
- Re-exports of `TableActionBarProps` from `@qualcomm-ui/react/table`. They are left unchanged.

Button and IconButton default to `size="md"`, including inside `Table.ActionBar`. Inside `TableToolbar.Root`, they default to `size="sm"` in `sm` and `md` tables and to `size="md"` in `lg` tables. Tables default to `md`. An explicit `size` takes precedence, so buttons without one render smaller in `sm` and `md` tables. The codemod does not add `size`. Set `size="md"` on buttons that should keep their previous size.

CSS targeting `.qui-table__action-bar` is not rewritten. Update it to target `.qui-table__toolbar-root` manually.

#### table-pagination

`table-pagination` matches `Table` the same way as `table-toolbar`. `<Table.Pagination>` becomes `<TablePagination>`. Props and children are kept as is, with no wrapping. `typeof Table.Pagination` becomes `typeof TablePagination`.

`TablePaginationProps`, `useTablePagination`, and `UseTablePaginationOptions` keep their names and local aliases. They move with `TablePagination` into one `@qualcomm-ui/react/table-pagination` import, added the same way as the `table-toolbar` import. This includes reusing an existing `TablePagination` import and importing it type-only when `Table.Pagination` only appears in type queries. If another declaration uses `TablePagination`, such as a wrapper component, the import is aliased to `QuiTablePagination`.

It reports the following for manual update:

- A `Table.Pagination` element with no `Table.Root` ancestor in the same file. It is renamed. Like `TableToolbar.Root`, `TablePagination` throws outside `Table.Root`, which `Table.Pagination` didn't. Check that it's rendered within one.
- `Table.Pagination` used outside JSX, such as passing it as a value. It is renamed, but the codemod can't check whether it's rendered within `Table.Root`.
- Namespace imports of `@qualcomm-ui/react/table` (`ns.Table.Pagination`, `ns.useTablePagination`). They are left unchanged.
- Re-exports of the moved names from `@qualcomm-ui/react/table`. They are left unchanged.

`TablePagination` sets the Pagination `size` from the table size, `md` in `lg` tables and `sm` otherwise. Pagination defaults to `sm`, so only `lg` tables change. An explicit `size` takes precedence. The codemod does not add `size`. Set `size="sm"` on `TablePagination` in `lg` tables to keep the previous size.

The `.qui-table__pagination` class is unchanged.

#### table-title-bar

`table-title-bar` matches `Table` and adds its import the same way as `table-toolbar`. `<Table.TitleBar>` becomes `<TableTitleBar.Root>`, and `typeof Table.TitleBar` becomes `typeof TableTitleBar.Root`. If another declaration uses `TableTitleBar`, the import is aliased to `QuiTableTitleBar`. `TableTitleBarProps` is renamed to `TableTitleBarRootProps` and moved to `@qualcomm-ui/react/table-title-bar` the same way as `TableActionBarProps`.

Props and children are kept as is. Children are not wrapped in `TableTitleBar.Heading`. Add `TableTitleBar.Heading` and `TableTitleBar.Description` manually to get typography that follows the table size.

`TableTitleBar.Root` lays out its children in a column, where `Table.TitleBar` was a plain block. Inline siblings, such as text next to a badge, now stack. Wrap them in one element or in `TableTitleBar.Heading`.

`TableTitleBar.Root` has padding and a bottom border. Padding and borders added to the old title bar or its content can duplicate them. Remove them manually.

It reports the following for manual update:

- A `Table.TitleBar` element with no `Table.Root` ancestor in the same file. It is renamed. Like `TableToolbar.Root`, `TableTitleBar.Root` throws outside `Table.Root`, which `Table.TitleBar` didn't. Check that it's rendered within one.
- `Table.TitleBar` used outside JSX, such as passing it as a value. It is renamed, but the codemod can't check whether it's rendered within `Table.Root`.
- Namespace imports of `@qualcomm-ui/react/table` (`ns.Table.TitleBar`, `ns.TableTitleBarProps`). They are left unchanged.
- Re-exports of `TableTitleBarProps` from `@qualcomm-ui/react/table`. They are left unchanged.

CSS targeting `.qui-table__title-bar` is not rewritten. Update it to target `.qui-table__title-bar-root` manually.

#### segmented-control

`segmented-control` renames `SegmentedControl` to `SegmentGroup`, including its references. It moves the import from `@qualcomm-ui/react/segmented-control` to `@qualcomm-ui/react/segment-group`, merging into an existing import. Aliased imports keep their local name. An existing `SegmentGroup` import, aliased or not, is reused. If another declaration uses `SegmentGroup`, the import keeps the old local name (`SegmentGroup as SegmentedControl`). Same-name components from other libraries are ignored.

Item's `text` prop moves to its children, before any existing children. Self-closing items get a closing tag. Strings become JSX text unless they contain braces, angle brackets, or line breaks, or start or end with whitespace. Those are wrapped in an expression (`{" Padded "}`). Expressions such as `text={label}` become `{label}`.

SegmentGroup's `defaultValue` and `value` are a `string` instead of a `string[]`. An array literal with one string literal becomes that string (`defaultValue={["chart"]}` → `defaultValue="chart"`). Strings containing `"`, `&`, or a line break stay in an expression (`defaultValue={"a&b"}`). Empty arrays are removed. `null` and `undefined` are kept. `multiple={false}` is removed.

A Root that SegmentGroup can't represent is left unchanged with its nested elements and reported. This applies to Roots with:

- `multiple` set to anything other than `{false}`
- `onValueChange`, which receives a `string` or `null` in SegmentGroup instead of a `string[]`
- A `defaultValue` or `value` other than `null`, `undefined`, or an array literal of zero or one string literals
- Spread props

A file that keeps a Root also keeps the SegmentedControl import. Only the migrated elements are renamed, and `SegmentGroup` gets its own import. If another declaration uses `SegmentGroup`, that import is aliased to `QuiSegmentGroup`.

The prop types, `QdsSegmentedControlContextProvider`, and `useQdsSegmentedControlContext` are renamed with `SegmentGroup` in place of `SegmentedControl` (`SegmentedControlRootProps` → `SegmentGroupRootProps`), including their references. They move to `@qualcomm-ui/react/segment-group`. Aliased imports keep their local name. If another declaration uses the replacement name, the import keeps the old local name (`SegmentGroupRootProps as SegmentedControlRootProps`).

Types from `@qualcomm-ui/qds-core/segmented-control` are renamed the same way and move to `@qualcomm-ui/qds-core/segment-group`. `QdsSegmentedControlGroupBindings` becomes `QdsSegmentGroupRootBindings`, and `QdsSegmentedControlVariant` becomes `QdsSegmentGroupEmphasis`.

Re-exports from either module point to the new module when every re-exported name has a replacement. They keep their exported name (`QdsSegmentGroupLayout as QdsSegmentedControlLayout`).

It reports the following for manual update:

- A `variant` left on a migrated Root. `emphasis-props` keeps it when `emphasis` is also set. SegmentGroup only supports `emphasis`, so remove `variant`.
- An Item or ItemRoot with no `SegmentedControl.Root` ancestor in the same file, or an ItemText or HiddenInput with no Root or ItemRoot ancestor. It is renamed. Check that it's rendered within a `SegmentGroup.Root`.
- `SegmentedControl` used outside JSX, such as `const Item = SegmentedControl.Item`. It is renamed, but Item's `text` and `string[]` values can't be converted where it's rendered.
- Namespace imports of `@qualcomm-ui/react/segmented-control` and `@qualcomm-ui/qds-core/segmented-control`. They are left unchanged.
- Re-exports that include `SegmentedControl` or another name without a replacement, and `export *` re-exports. They are left unchanged.
- qds-core names without a SegmentGroup equivalent, such as `createQdsSegmentedControlApi` and `segmentedControlClasses`. They are left unchanged.
- Imports and re-exports of `@qualcomm-ui/react-core/segmented-control` and `@qualcomm-ui/core/segmented-control`. Replace them with the radio equivalents from `@qualcomm-ui/react-core/radio` and `@qualcomm-ui/core/radio`.
- Files that keep a Root and already declare both `SegmentGroup` and `QuiSegmentGroup`. Their SegmentedControl elements are left unchanged.

Item spread props and prop objects built elsewhere are not rewritten. Move their `text` to the item's children manually.

SegmentGroup items are radio inputs. The group is a single Tab stop, and arrow keys move focus and check the next or previous item. SegmentedControl items were checkboxes, each with its own Tab stop.

CSS targeting `.qui-segmented-control__*` classes is not rewritten. Update it to target the matching `.qui-segment-group__*` classes manually.

### angular

Packages: `@qualcomm-ui/angular`

| Codemod              | Versions                       | Description                                                                                                                                            |
| -------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `emphasis-props`     | `@qualcomm-ui/angular` v3 → v4 | Replaces the deprecated `variant` prop of Slider and SegmentedControl with `emphasis`, deprecated `emphasis` values, and deprecated variant type names |
| `inline-icon-button` | `@qualcomm-ui/angular` v3 → v4 | Replaces the deprecated InlineIconButton with the compact ghost IconButton (`q-icon-button`)                                                           |
| `segmented-control`  | `@qualcomm-ui/angular` v4      | Replaces the deprecated SegmentedControl with SegmentGroup (`q-segment-group`) and `SegmentedControlModule` with `SegmentGroupModule`                  |

Run the migration:

```shell
npx @qualcomm-ui/codemod@latest migrate angular
```

The deprecated props, values, types, InlineIconButton, and SegmentedControl remain supported in v4. Run all three codemods before or after upgrading. Detected v3 dependencies are updated to v4 in `package.json`. Running them again makes no changes.

`segmented-control` requires `@qualcomm-ui/angular/segment-group`, added in 4.5.0. The migration does not update 4.x ranges, and it bumps a v3 `~` range to `~4.0.0`, which stays on 4.0.x. Projects on an earlier release, or with a `~4.0.0` range after the bump, must update the `@qualcomm-ui/angular` range in `package.json` to allow 4.5.0, or the new imports will not resolve.

All three codemods rewrite external `.html` templates and inline `template` strings in `@Component` decorators. This includes elements inside `@if` and `@for` blocks, `ng-template`, and structural directives. `[attr.variant]` is unchanged.

#### emphasis-props

`emphasis-props` matches `<q-slider>`, `[q-slider-root]`, `[q-segmented-control]`, `[q-tag]`, `[q-breadcrumbs-root]`, `[q-progress]`, `[q-progress-root]`, `[q-progress-ring]`, and `[q-progress-ring-root]` selectors.

It handles static attributes (`variant="primary"`), property bindings (`[variant]="'primary'"`, `bind-variant`), and interpolations (`variant="{{ 'primary' }}"`).

Prop replacements:

| Components               | Deprecated | Replacement |
| ------------------------ | ---------- | ----------- |
| Slider, SegmentedControl | `variant`  | `emphasis`  |

Value replacements apply to `emphasis` and the deprecated `variant` prop:

| Components                                                    | Deprecated        | Replacement       |
| ------------------------------------------------------------- | ----------------- | ----------------- |
| Slider, SegmentedControl, Breadcrumbs, Progress, ProgressRing | `primary`         | `brand`           |
| Tag                                                           | `outline-brand`   | `brand-outline`   |
| Tag                                                           | `outline-neutral` | `neutral-outline` |
| Tag                                                           | `kiwi`            | `lime`            |

Tag's own `variant` values (`selectable`, `link`, `dismissable`) are unrelated and unchanged.

Type replacements apply to `@qualcomm-ui/qds-core/slider` and `@qualcomm-ui/qds-core/segmented-control`:

| Deprecated                   | Replacement                   |
| ---------------------------- | ----------------------------- |
| `QdsSliderVariant`           | `QdsSliderEmphasis`           |
| `QdsSegmentedControlVariant` | `QdsSegmentedControlEmphasis` |

Type imports, re-exports, and their references are renamed. Aliased imports and re-exports keep their local or exported name. If the replacement name is already imported, the old import keeps its local name (`QdsSliderEmphasis as QdsSliderVariant`).

Values are replaced in string literals, conditional branches (`a ? 'primary' : 'neutral'`), operands of `??` or `||`, and the right operand of `&&`. Other expressions, such as `[variant]="value"`, only have the prop renamed. `emphasis` accepts deprecated values, so behavior does not change.

It reports the following for manual update instead of rewriting them:

- Inline templates that aren't plain strings, including template literals with `${}` substitutions
- Inline templates containing escape sequences
- Templates that fail to parse
- Slider or SegmentedControl elements with both `variant` and `emphasis`

For elements with both props, remove `variant`; `emphasis` takes precedence at runtime.

Spread props, prop objects or arrays built elsewhere, direct qds-core API usage (`createQdsSliderApi`, `api.variant`), and CSS are not rewritten. Slider and SegmentedControl render `data-emphasis` instead of `data-variant`. Update custom CSS targeting `[data-variant]` on those components manually.

#### inline-icon-button

`inline-icon-button` replaces the `q-inline-icon-button` attribute with `q-icon-button`, followed by `density="compact"` and `variant="ghost"`. Static `variant`, `[variant]`, `bind-variant`, and interpolated `variant` are replaced with `variant="ghost"`, regardless of the value or expression.

InlineIconButton is ghost-styled, but IconButton defaults to `variant="fill"`. The old `variant` (`fixed` or `scale`) controls icon size and has no equivalent. A compact IconButton's icon size follows `size`. `emphasis`, `size`, and `icon` are kept as is. Their values are valid on IconButton.

`q-inline-icon-button` renders an X icon when no icon is set. `q-icon-button` has no default icon, and string icons throw unless registered with `provideIcons`. Elements without `icon` or `[icon]` get `icon="X"`. The component that owns the template gets `provideIcons({LucideX})` in `providers`:

- `LucideX` is added to an existing `provideIcons` call, or a call is appended to the `providers` array. A missing `providers` property is added.
- `LucideX` is imported from `@lucide/angular`. `provideIcons` is imported from `@qualcomm-ui/angular-core/lucide`.
- An existing provider that registers the icon under `LucideX`, `X`, or `XIcon` is left unchanged.
- For `.html` templates, the owning component is the one whose `templateUrl` points to the file. Templates with no owner among scanned components are reported so the provider can be added manually.

If `LucideX` is registered app-wide, remove the redundant provider added by the codemod.

`InlineIconButtonComponent` in `imports` and `exports` arrays is replaced with `ButtonModule`. This applies to `@Component`, `@NgModule`, and object literals such as `TestBed.configureTestingModule`. An existing `ButtonModule` is not duplicated. The import moves from `@qualcomm-ui/angular/inline-icon-button` to `@qualcomm-ui/angular/button`.

It reports the following for manual update instead of rewriting them:

- Other references to `InlineIconButtonComponent`, such as `viewChild(InlineIconButtonComponent)`. Replace them with `IconButtonDirective`. The import is kept.
- `useInlineIconButtonApi`. Replace it with `useIconButtonApi` and pass density `"compact"` and variant `"ghost"`.
- Namespace imports of `@qualcomm-ui/angular/inline-icon-button` and re-exports from it
- Inline templates that aren't plain strings (including template literals with `${}`), templates containing escape sequences, and templates that fail to parse. The component keeps `InlineIconButtonComponent` in its imports.
- Components whose `templateUrl` can't be read, such as a template outside the scanned files. Their imports are left unchanged.
- `providers` values that aren't array literals
- Files that already declare `ButtonModule`, `LucideX`, or `provideIcons` from another module, such as PrimeNG's `ButtonModule`. These files are left unchanged.

CSS targeting InlineIconButton classes or data attributes is not rewritten. Update it manually.

#### segmented-control

`segmented-control` replaces each `q-segmented-control` selector with its `q-segment-group` equivalent, such as `q-segmented-control-item` with `q-segment-group-item`. This covers the root, item, item root, item text, item icon, and hidden input selectors.

The `text` input of `q-segmented-control-item` moves to the item's content, after any existing content. In static text, `<`, `@`, `{`, and `}` are escaped as `&lt;`, `&#64;`, `&#123;`, and `&#125;`. Existing entities are kept. `[text]="label"` becomes `{{ label }}`. Interpolated text (`text="Hello {{ name }}"`) moves as is.

SegmentGroup's `defaultValue` is a `string` instead of a `string[]`. A `[defaultValue]` array literal with one string literal becomes a static attribute (`[defaultValue]="['chart']"` → `defaultValue="chart"`). Strings containing `"`, `&`, `{`, or `}` stay bound (`[defaultValue]="'{a}'"`). Empty arrays are removed. `null` and `undefined` are kept. `multiple="false"` and `[multiple]="false"` are removed.

A root that SegmentGroup can't represent is left unchanged with its nested elements and reported. This applies to roots that:

- Set `multiple` to anything other than `false`
- Listen to `(valueChanged)` or `(valueChange)`, which emit a `string` or `null` in SegmentGroup instead of a `string[]`
- Set or bind `value`. SegmentGroup has no `value` input. Use `ngModel` or a form control for controlled state.
- Bind `defaultValue` to anything other than `null`, `undefined`, or an array literal of zero or one string literals

`SegmentedControlModule` in `imports` and `exports` arrays is replaced with `SegmentGroupModule`, or removed if the array already has it. This applies to `@Component`, `@NgModule`, and object literals such as `TestBed.configureTestingModule`. The import moves from `@qualcomm-ui/angular/segmented-control` to `@qualcomm-ui/angular/segment-group`. An existing `SegmentGroupModule` import, aliased or not, is reused.

A component whose template keeps a root also keeps `SegmentedControlModule`. `SegmentGroupModule` is added beside it if the template also uses SegmentGroup. For `.html` templates, the owning component is the one whose `templateUrl` points to the file. Arrays outside `@Component`, such as `@NgModule` and `TestBed` imports, keep `SegmentedControlModule` and get `SegmentGroupModule` beside it while any scanned template still uses SegmentedControl. This includes templates the codemod couldn't rewrite.

Types from `@qualcomm-ui/qds-core/segmented-control` are renamed with `SegmentGroup` in place of `SegmentedControl` (`QdsSegmentedControlSize` → `QdsSegmentGroupSize`), including their references. They move to `@qualcomm-ui/qds-core/segment-group`. `QdsSegmentedControlGroupBindings` becomes `QdsSegmentGroupRootBindings`, and `QdsSegmentedControlVariant` becomes `QdsSegmentGroupEmphasis`. Aliased imports keep their local name. If another declaration uses the replacement name, the import keeps the old local name. Re-exports point to `@qualcomm-ui/qds-core/segment-group` when every re-exported name has a replacement. They keep their exported name.

It reports the following for manual update:

- A `variant` left on a migrated root. `emphasis-props` keeps it when `emphasis` is also set. SegmentGroup only supports `emphasis`, so remove `variant`.
- `q-segmented-control-item` and `q-segmented-control-item-root` elements with no `q-segmented-control` ancestor in the same template. They are replaced. Check that they're rendered within a `q-segment-group`.
- `q-segmented-control-item-text` inside a `q-segmented-control-item`. It is replaced. `q-segment-group-item` already wraps its content in a `q-segment-group-item-text`, so move the text into the item and remove the element.
- Other references to `SegmentedControlModule`, such as `const modules = [SegmentedControlModule]`. Replace them with `SegmentGroupModule`. The import is kept.
- Other imports from `@qualcomm-ui/angular/segmented-control`, such as `SegmentedControlDirective` and `QdsSegmentedControlContextService`. Their APIs differ, so they are left unchanged. The report names each replacement, such as `SegmentGroupDirective`.
- Namespace imports of `@qualcomm-ui/angular/segmented-control` and re-exports from it
- Namespace imports of `@qualcomm-ui/qds-core/segmented-control`, re-exports from it that include a name without a replacement, and names without a SegmentGroup equivalent, such as `createQdsSegmentedControlApi` and `segmentedControlClasses`
- Imports and re-exports of `@qualcomm-ui/angular-core/segmented-control` and `@qualcomm-ui/core/segmented-control`. Replace them with the radio equivalents from `@qualcomm-ui/angular-core/radio` and `@qualcomm-ui/core/radio`.
- Inline templates that aren't plain strings (including template literals with `${}`), templates containing escape sequences, and templates that fail to parse. The component keeps `SegmentedControlModule` in its imports.
- Components whose `templateUrl` can't be read, such as a template outside the scanned files. Their imports are left unchanged.
- Files that already declare `SegmentGroupModule` from another module. These files are left unchanged.

SegmentGroup items are radio inputs. The group is a single Tab stop, and arrow keys move focus and check the next or previous item. SegmentedControl items were checkboxes, each with its own Tab stop.

CSS targeting `.qui-segmented-control__*` classes is not rewritten. Update it to target the matching `.qui-segment-group__*` classes manually.

All three codemods scan ts, mts, cts, and html files. They ignore `node_modules`, `dist`, `build`, `coverage`, and `.angular`. Edits preserve formatting. New attributes go on their own lines when the element's attributes are already on separate lines. Edited props are not re-sorted, so run your formatter afterward.
