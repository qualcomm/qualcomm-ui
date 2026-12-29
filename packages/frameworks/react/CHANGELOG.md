# @qualcomm-ui/react Changelog

## 2.6.2

Dec 29th, 2026

### Dependency Updates

* [@qualcomm-ui/qds-core 2.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#250)
* [@qualcomm-ui/utils 1.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#181)
* [@qualcomm-ui/core 1.16.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1164)
* [@qualcomm-ui/react-core 1.13.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1132)

## 2.6.1

Dec 15th, 2026

### Dependency Updates

* [@qualcomm-ui/qds-core 2.4.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#241)

## 2.6.0

Dec 9th, 2026

### Features

* [segment-group]: add segment group component ([ac9bc19](https://github.com/qualcomm/qualcomm-ui/commit/ac9bc19))
* [skeleton]: add skeleton component ([9407ea0](https://github.com/qualcomm/qualcomm-ui/commit/9407ea0))

### Tests

* [skeleton]: cover the angular and react components ([65e04a8](https://github.com/qualcomm/qualcomm-ui/commit/65e04a8))
* [segment-group]: cover the angular and react components ([470e215](https://github.com/qualcomm/qualcomm-ui/commit/470e215))
* [radio]: cover form integration and controlled value ([7cac3f1](https://github.com/qualcomm/qualcomm-ui/commit/7cac3f1))

### Miscellaneous Chores

* [segmented-control]: deprecate in favor of segment group ([c6ad561](https://github.com/qualcomm/qualcomm-ui/commit/c6ad561))
* keep namespace exports tree-shakable in library builds ([663cfb7](https://github.com/qualcomm/qualcomm-ui/commit/663cfb7))

### Dependency Updates

* [@qualcomm-ui/core 1.16.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1163)
* [@qualcomm-ui/qds-core 2.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#240)
* [@qualcomm-ui/react-core 1.13.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1131)

## 2.5.0

Dec 2nd, 2026

### Features

* [stepper]: add `lazyMount` and `unmountOnExit` to control when step content is rendered ([f3b46b8](https://github.com/qualcomm/qualcomm-ui/commit/f3b46b844ebfb8d070476ff61566a799d35e307a))

### Tests

* [input]: cover controlled value sync in react inputs ([3f33179](https://github.com/qualcomm/qualcomm-ui/commit/3f33179))

### Miscellaneous Chores

* [deps]: use catalog for vitest-browser-react, update vitest ([73381b9](https://github.com/qualcomm/qualcomm-ui/commit/73381b9))

### Dependency Updates

* [@qualcomm-ui/react-core 1.13.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1130)
* [@qualcomm-ui/core 1.16.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1162)
* [@qualcomm-ui/qds-core 2.3.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#231)

## 2.4.0

Dec 1st, 2026

### Features

* [table-pagination]: add TablePagination, deprecate Table.Pagination ([c8ed34b](https://github.com/qualcomm/qualcomm-ui/commit/c8ed34b))
* [table-toolbar]: size inputs in the toolbar to the table ([f83bfdd](https://github.com/qualcomm/qualcomm-ui/commit/f83bfdd))
* [table-title-bar]: add TableTitleBar and deprecate Table.TitleBar ([64ee3b2](https://github.com/qualcomm/qualcomm-ui/commit/64ee3b2))
* [input]: let surrounding components set the input size ([8c2b595](https://github.com/qualcomm/qualcomm-ui/commit/8c2b595))

### Bug Fixes

* [table-filters]: use a fixed size for filter bar controls ([76692bf](https://github.com/qualcomm/qualcomm-ui/commit/76692bf))
* [combobox]: frame the virtual list scroll container so its bottom border and scrollbar stay inside the frame ([54fd2ed](https://github.com/qualcomm/qualcomm-ui/commit/54fd2ed86e21ab0f90c31b0aff9cfba768630e9b))
* [combobox]: accept `useFlushSync` in `virtualOptions`, and `virtualOptions` in the simple Combobox `contentProps` ([0281819](https://github.com/qualcomm/qualcomm-ui/commit/0281819248ff23fe074b716ce86126be1c2b01d5))
* [combobox]: keep virtual list rows on screen while dragging the scrollbar or scrolling fast, instead of showing a blank list ([6213bb2](https://github.com/qualcomm/qualcomm-ui/commit/6213bb2158ec776eebcd6b7f78634e04a61e7123))
* [collapsible]: let a controlled closed state override defaultOpen ([ad90e93](https://github.com/qualcomm/qualcomm-ui/commit/ad90e93))

### Performance Improvements

* [combobox]: memoise virtual rows and render more rows ahead, so fast scrolling through long lists no longer shows blank frames ([0281819](https://github.com/qualcomm/qualcomm-ui/commit/0281819248ff23fe074b716ce86126be1c2b01d5))

### Tests

* [table-toolbar]: cover toolbar button and input sizes ([8823d80](https://github.com/qualcomm/qualcomm-ui/commit/8823d80))
* [input]: cover input sizes from the input props context ([8c2ab21](https://github.com/qualcomm/qualcomm-ui/commit/8c2ab21))
* [table-pagination]: cover useTablePagination from its new module ([65afdce](https://github.com/qualcomm/qualcomm-ui/commit/65afdce))

### Dependency Updates

* [@qualcomm-ui/qds-core 2.3.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#230)
* [@qualcomm-ui/core 1.16.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1161)
* [@qualcomm-ui/utils 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#180)
* [@qualcomm-ui/react-core 1.12.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1121)

## 2.3.0

Nov 24th, 2026

### Features

* [table-toolbar]: add TableToolbar and deprecate Table.ActionBar ([d8bee1e](https://github.com/qualcomm/qualcomm-ui/commit/d8bee1e))
* [table-filters]: add TableFilterBar and move TableColumnFilterAction ([425f390](https://github.com/qualcomm/qualcomm-ui/commit/425f390))
* [filters]: add filter controls ([a93202e](https://github.com/qualcomm/qualcomm-ui/commit/a93202e))
* [filter-panel]: add the filter panel ([3c67889](https://github.com/qualcomm/qualcomm-ui/commit/3c67889))

### Bug Fixes

* [slider]: render repeated marker values once ([d1f1b79](https://github.com/qualcomm/qualcomm-ui/commit/d1f1b79))
* [table]: count client-side rows in useTablePagination and warn on a missing totalCount ([04a28bb](https://github.com/qualcomm/qualcomm-ui/commit/04a28bb))

### Tests

* [table-filters]: cover the filter bar ([a9d4bce](https://github.com/qualcomm/qualcomm-ui/commit/a9d4bce))
* [tree]: cover checkable leaves and disabled descendants ([f193c91](https://github.com/qualcomm/qualcomm-ui/commit/f193c91))
* [tree]: use meta key on macos instead of control ([02b6672](https://github.com/qualcomm/qualcomm-ui/commit/02b6672))
* [filters]: cover filter controls and the filter panel ([9fd4444](https://github.com/qualcomm/qualcomm-ui/commit/9fd4444))
* [table]: cover useTablePagination counts ([75b179a](https://github.com/qualcomm/qualcomm-ui/commit/75b179a))
* [slider]: cover repeated marker values ([fd437f1](https://github.com/qualcomm/qualcomm-ui/commit/fd437f1))

### Dependency Updates

* [@qualcomm-ui/utils 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#170)
* [@qualcomm-ui/qds-core 2.2.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#220)
* [@qualcomm-ui/core 1.16.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1160)
* [@qualcomm-ui/react-core 1.12.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1120)

## 2.2.2

Nov 23rd, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#161)
* [@qualcomm-ui/react-core 1.11.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1111)
* [@qualcomm-ui/core 1.15.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1151)
* [@qualcomm-ui/qds-core 2.1.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#212)

## 2.2.1

Nov 13th, 2026

### Dependency Updates

* [@qualcomm-ui/qds-core 2.1.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#211)

## 2.2.0

Nov 12th, 2026

### Features

* [collapsible]: add lazyMount and unmountOnExit support ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* implement JSON Viewer component ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* [tree]: add renderBranchEnd prop for content rendered after a branch's children ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))

### Bug Fixes

* [tree]: honor lazyMount and unmountOnExit for branch content ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))

### Dependency Updates

* [@qualcomm-ui/core 1.15.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1150)
* [@qualcomm-ui/react-core 1.11.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1110)
* [@qualcomm-ui/utils 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#160)
* [@qualcomm-ui/qds-core 2.1.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#210)

## 2.1.0

Nov 11th, 2026

### Features

* migrate internal InlineIconButton usage ([e2ef646](https://github.com/qualcomm/qualcomm-ui/commit/e2ef646))

### Bug Fixes

* [combobox]: use correct clear trigger size for sm variant ([cdb704a](https://github.com/qualcomm/qualcomm-ui/commit/cdb704a))
* [number-input]: update trigger sizes ([ced64a1](https://github.com/qualcomm/qualcomm-ui/commit/ced64a1))
* [tabs]: update dismiss button size ([73fa784](https://github.com/qualcomm/qualcomm-ui/commit/73fa784))
* [password-input]: update trigger sizes for sm variant ([687516e](https://github.com/qualcomm/qualcomm-ui/commit/687516e))
* [select]: use correct clear trigger size size for sm variant ([e95d554](https://github.com/qualcomm/qualcomm-ui/commit/e95d554))
* update input type for icon component props ([cb68807](https://github.com/qualcomm/qualcomm-ui/commit/cb68807))

### Documentation

* [inline-icon-button]: add deprecation comment ([a43eb07](https://github.com/qualcomm/qualcomm-ui/commit/a43eb07))

### Dependency Updates

* [@qualcomm-ui/qds-core 2.0.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#202)

## 2.0.1

Nov 9th, 2026

### Miscellaneous Chores

* update documentation link in readme ([eecc3d8](https://github.com/qualcomm/qualcomm-ui/commit/eecc3d8))

### Dependency Updates

* [@qualcomm-ui/core 1.14.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1141)
* [@qualcomm-ui/qds-core 2.0.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#201)
* [@qualcomm-ui/utils 1.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#151)
* [@qualcomm-ui/react-core 1.10.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1101)

## 2.0.0

Nov 7th, 2026

Upgrade automatically with our codemod. Learn more [here](https://react.qui.qualcomm.com/migrate-v1-to-v2)

### BREAKING CHANGES

* [design-tokens]: apply new measurement scales from qds ([93310a9](https://github.com/qualcomm/qualcomm-ui/commit/93310a9))

### Features

* [design-tokens]: migrate to qds v2 ([3968a0a](https://github.com/qualcomm/qualcomm-ui/commit/3968a0a))
* [segmented-control]: add the `emphasis` prop with `brand` and `neutral` values, `variant` and the `primary` value are deprecated ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [slider]: add the `emphasis` prop with `brand` and `neutral` values, `variant` and the `primary` value are deprecated ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [slider,segmented-control]: deprecate variant in favor of emphasis ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))

### Miscellaneous Chores

* [react-compiler]: optimize components, fix warnings ([41e2d48](https://github.com/qualcomm/qualcomm-ui/commit/41e2d48))

### Dependency Updates

* [@qualcomm-ui/qds-core 2.0.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#200)

## 1.32.1

Oct 30th, 2026

### Bug Fixes

* [code-connect]: sync Pagination, Dialog and Tag with Figma ([d9cebab](https://github.com/qualcomm/qualcomm-ui/commit/d9cebab))

## 1.32.0

Oct 20th, 2026

### Features

* [button]: add badge support ([b3385cb](https://github.com/qualcomm/qualcomm-ui/commit/b3385cb06583c92c8d914ae64e0d95223d6d93bc))
* [button]: support contextual default props ([4ac73a8](https://github.com/qualcomm/qualcomm-ui/commit/4ac73a8d0731d9d5bece2353c04bbd84b4eed45a))
* add image-viewer component ([0cf432e](https://github.com/qualcomm/qualcomm-ui/commit/0cf432e))
* [menu]: add header and footer sections ([82f7153](https://github.com/qualcomm/qualcomm-ui/commit/82f7153e530462217f73152f38cc31fb58fc867a))

### Code Refactoring

* [image-viewer]: use popup approach for interactive image ([49b09e3](https://github.com/qualcomm/qualcomm-ui/commit/49b09e3))
* [menu]: deprecate `selected`/`onSelect` on trigger items, which never emitted ([2817557](https://github.com/qualcomm/qualcomm-ui/commit/2817557bb3fbfb120171d71ef28b87df498b6ab6))

### Dependency Updates

* [@qualcomm-ui/core 1.14.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1140)
* [@qualcomm-ui/qds-core 1.39.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1390)
* [@qualcomm-ui/react-core 1.10.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1100)

## 1.31.2

Sep 29th, 2026

### Bug Fixes

* [tag]: truncate long labels with an ellipsis ([55ff3ad](https://github.com/qualcomm/qualcomm-ui/commit/55ff3ad8bab7c236cfee7116bca9146c3e4bdb6e))

### Dependency Updates

* [@qualcomm-ui/core 1.13.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1131)
* [@qualcomm-ui/qds-core 1.38.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1382)
* [@qualcomm-ui/react-core 1.9.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#191)

## 1.31.1

Sep 25th, 2026

### Dependency Updates

* [@qualcomm-ui/qds-core 1.38.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1381)

## 1.31.0

Sep 2nd, 2026

### Features

* [select]: add item group components ([a8f8e5e](https://github.com/qualcomm/qualcomm-ui/commit/a8f8e5e))
* [combobox]: add item group components ([2b27b58](https://github.com/qualcomm/qualcomm-ui/commit/2b27b58))

### Dependency Updates

* [@qualcomm-ui/qds-core 1.38.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1380)
* [@qualcomm-ui/react-core 1.9.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#190)

## 1.30.0

Aug 31st, 2026

### Features

* migrate build from babel to vite react-compiler ([1b2b8f9](https://github.com/qualcomm/qualcomm-ui/commit/1b2b8f9))

### Dependency Updates

* [@qualcomm-ui/react-core 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#180)

## 1.29.0

Aug 30th, 2026

### Features

* [date-picker]: improve screen reader announcements ([c6c1185](https://github.com/qualcomm/qualcomm-ui/commit/c6c1185))
* [date-picker]: focus trap ([3a63bd1](https://github.com/qualcomm/qualcomm-ui/commit/3a63bd1))
* [date-picker]: add the React date picker ([326b218](https://github.com/qualcomm/qualcomm-ui/commit/326b218))
* [tag]: allow customizing the dismiss button label ([b86bf8e](https://github.com/qualcomm/qualcomm-ui/commit/b86bf8e))
* [select]: label remove buttons with the selected item text ([39b2c7b](https://github.com/qualcomm/qualcomm-ui/commit/39b2c7b))

### Dependency Updates

* [@qualcomm-ui/core 1.13.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1130)
* [@qualcomm-ui/utils 1.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#150)
* [@qualcomm-ui/qds-core 1.37.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1370)
* [@qualcomm-ui/react-core 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#170)

## 1.28.1

Aug 20th, 2026

### Bug Fixes

* [build]: adjust "use client" banner ([c4c648a](https://github.com/qualcomm/qualcomm-ui/commit/c4c648a))

### Dependency Updates

* [@qualcomm-ui/react-core 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#161)

## 1.28.0

Aug 18th, 2026

### Features

* [list-item]: add simple and compound components ([d60852c](https://github.com/qualcomm/qualcomm-ui/commit/d60852c))
* [radio]: add checkbox-style controls ([f87748f](https://github.com/qualcomm/qualcomm-ui/commit/f87748f))
* [listbox]: add styled react components ([03b1f06](https://github.com/qualcomm/qualcomm-ui/commit/03b1f06))
* [progress/progress-ring]: add shimmer effect ([b5ad06c](https://github.com/qualcomm/qualcomm-ui/commit/b5ad06c))

### Code Refactoring

* [progress/progress-ring]: consolidate `--percent` & `--progress` ([3d5e2e5](https://github.com/qualcomm/qualcomm-ui/commit/3d5e2e5))

### Tests

* [listbox]: cover component selection ([ca10975](https://github.com/qualcomm/qualcomm-ui/commit/ca10975))

### Dependency Updates

* [@qualcomm-ui/core 1.12.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1120)
* [@qualcomm-ui/qds-core 1.36.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1360)
* [@qualcomm-ui/utils 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#140)
* [@qualcomm-ui/react-core 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#160)

## 1.27.5

Aug 16th, 2026

### Code Refactoring

- [types]: support TS 6.0 ([4ed7651](https://github.com/qualcomm/qualcomm-ui/commit/4ed7651))

### Tests

- [checkmark]: add missing await for updated test dependency ([1541d76](https://github.com/qualcomm/qualcomm-ui/commit/1541d76))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#133)
- [@qualcomm-ui/core 1.11.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1118)
- [@qualcomm-ui/react-core 1.5.10](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#1510)
- [@qualcomm-ui/qds-core 1.35.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1351)

## 1.27.4

Aug 11th, 2026

### Bug Fixes

- [accordion]: prevent open animation from triggering on mount ([b79bab4](https://github.com/qualcomm/qualcomm-ui/commit/b79bab4))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.35.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1350)

## 1.27.3

Aug 6th, 2026

### Bug Fixes

- [dialog/drawer]: use compact icon button for close action ([45634a1](https://github.com/qualcomm/qualcomm-ui/commit/45634a1))
- [component icons]: apply icon sizes explicitly, update sizes to match latest figma designs ([ac19397](https://github.com/qualcomm/qualcomm-ui/commit/ac19397))

### Miscellaneous Chores

- deprecate inline-icon-button component ([8e39d9c](https://github.com/qualcomm/qualcomm-ui/commit/8e39d9c))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.34.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1340)

## 1.27.2

Jul 28th, 2026

### Tests

- [tabs]: improve focus state test coverage ([b388a69](https://github.com/qualcomm/qualcomm-ui/commit/b388a69))

### Dependency Updates

- [@qualcomm-ui/core 1.11.7](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1117)
- [@qualcomm-ui/qds-core 1.33.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1332)
- [@qualcomm-ui/react-core 1.5.9](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#159)

## 1.27.1

Jul 27th, 2026

### Styles

- [tabs]: reveal contained tab dismiss buttons on hover ([6a01d50](https://github.com/qualcomm/qualcomm-ui/commit/6a01d50))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.33.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1331)

## 1.27.0

Jul 23rd, 2026

### Features

- update design tokens and add dragonfly theme ([9913cf8](https://github.com/qualcomm/qualcomm-ui/commit/9913cf8))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.33.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1330)

## 1.26.1

Jul 17th, 2026

### Bug Fixes

- [docs]: use correct since tags for component interfaces that extend from another package ([1fc6c24](https://github.com/qualcomm/qualcomm-ui/commit/1fc6c24))

## 1.26.0

Jul 16th, 2026

### Features

- [side-nav]: add size variants and adjust item padding ([093ab43](https://github.com/qualcomm/qualcomm-ui/commit/093ab43))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.32.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1320)
- [@qualcomm-ui/react-core 1.5.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#158)

## 1.25.5

Jul 13th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.31.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1310)

## 1.25.4

Jul 10th, 2026

### Bug Fixes

- [combobox]: reset scroll timeout on unmount ([6ab034d](https://github.com/qualcomm/qualcomm-ui/commit/6ab034d))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1304)

## 1.25.3

Jul 7th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1303)

## 1.25.2

Jul 2nd, 2026

### Bug Fixes

- [button]: icon sizes ([e0994ba](https://github.com/qualcomm/qualcomm-ui/commit/e0994ba))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1302)

## 1.25.1

Jul 1st, 2026

### Bug Fixes

- nested overlay z-index and unit selector position ([7d800e7](https://github.com/qualcomm/qualcomm-ui/commit/7d800e7))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1301)
- [@qualcomm-ui/core 1.11.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1116)
- [@qualcomm-ui/react-core 1.5.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#158)

## 1.25.0

Jun 29th, 2026

### Features

- [tag]: support anchor navigation with active and disabled states ([841b3b6](https://github.com/qualcomm/qualcomm-ui/commit/841b3b6))

### Tests

- [tag]: cover anchor navigation and disabled states ([ac75267](https://github.com/qualcomm/qualcomm-ui/commit/ac75267))

### Miscellaneous Chores

- [code-connect]: update tag link and dismissible mappings ([700e036](https://github.com/qualcomm/qualcomm-ui/commit/700e036))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1300)

## 1.24.4

Jun 10th, 2026

### Code Refactoring

- support nodenext resolution ([a81a991](https://github.com/qualcomm/qualcomm-ui/commit/a81a991))

### Styles

- apply lint updates ([40c2768](https://github.com/qualcomm/qualcomm-ui/commit/40c2768))

### Dependency Updates

- [@qualcomm-ui/react-core 1.5.7](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#157)
- [@qualcomm-ui/utils 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#132)
- [@qualcomm-ui/qds-core 1.29.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1293)
- [@qualcomm-ui/core 1.11.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1115)

## 1.24.3

Jun 5th, 2026

### Dependency Updates

- [@qualcomm-ui/react-core 1.5.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#156)

## 1.24.2

Jun 5th, 2026

### Dependency Updates

- [@qualcomm-ui/core 1.11.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1114)
- [@qualcomm-ui/qds-core 1.29.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1292)
- [@qualcomm-ui/react-core 1.5.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/react-core/CHANGELOG.md#155)

## 1.24.1

Jun 4th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.29.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1291)

## 1.24.0

Jun 4th, 2026

### Features

- [tag]: support controlled selected state ([f2b0d0c](https://github.com/qualcomm/qualcomm-ui/commit/f2b0d0c))
- [menu]: add split button ([527d33e](https://github.com/qualcomm/qualcomm-ui/commit/527d33e))
- [tag]: add aria-pressed to selectable tag ([81a24a3](https://github.com/qualcomm/qualcomm-ui/commit/81a24a3))

### Code Refactoring

- [button]: consolidate button-group prop resolution ([3922878](https://github.com/qualcomm/qualcomm-ui/commit/3922878))

### Tests

- [button]: cover button-group prop precedence ([3d8a0ef](https://github.com/qualcomm/qualcomm-ui/commit/3d8a0ef))
- [menu]: cover split button behavior ([bca46f7](https://github.com/qualcomm/qualcomm-ui/commit/bca46f7))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.23.1

Jun 3rd, 2026

### Miscellaneous Chores

- clean up dependencies and remove legacy build scripts ([961e1bb](https://github.com/qualcomm/qualcomm-ui/commit/961e1bb))
- migrate to vite for library bundling ([2216473](https://github.com/qualcomm/qualcomm-ui/commit/2216473))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/react-core]

## 1.23.0

Jun 1st, 2026

### Features

- [menu]: inherit trigger size from the menu size ([6fc9966](https://github.com/qualcomm/qualcomm-ui/commit/6fc9966))

### Tests

- [menu]: cover trigger size inheritance ([dccdd60](https://github.com/qualcomm/qualcomm-ui/commit/dccdd60))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.22.2

May 29th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.22.1

May 22nd, 2026

### Miscellaneous Chores

- update pnpm and test dependencies ([b175d6a](https://github.com/qualcomm/qualcomm-ui/commit/b175d6a))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/react-core, @qualcomm-ui/qds-core]

## 1.22.0

May 14th, 2026

### Features

- [link]: allow links to inherit font size ([7ef35d6](https://github.com/qualcomm/qualcomm-ui/commit/7ef35d6))
- [file-input]: add angular and react components ([83900b7](https://github.com/qualcomm/qualcomm-ui/commit/83900b7))
- [file-upload]: add react component surface ([2a1b934](https://github.com/qualcomm/qualcomm-ui/commit/2a1b934))

### Tests

- [file-input]: cover file input behavior ([ae8199d](https://github.com/qualcomm/qualcomm-ui/commit/ae8199d))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/react-core]

## 1.21.3

May 7th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/react-core, @qualcomm-ui/qds-core]

## 1.21.2

May 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.21.1

May 1st, 2026

### Bug Fixes

- [react/pagination]: merge core bindings so page-size emits data-part ([8c5f45b](https://github.com/qualcomm/qualcomm-ui/commit/8c5f45b))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.21.0

Apr 29th, 2026

### Features

- [alert-banner]: add @since tag to AlertBannerButtonProps ([c6a44bf](https://github.com/qualcomm/qualcomm-ui/commit/c6a44bf))
- [alert-banner]: fix styles, add dedicated button component ([8ddea37](https://github.com/qualcomm/qualcomm-ui/commit/8ddea37))
- [breadcrumbs]: add overflow component ([603c6e5](https://github.com/qualcomm/qualcomm-ui/commit/603c6e5))

### Code Refactoring

- [breadcrumbs]: change default item trigger to anchor element ([f08b622](https://github.com/qualcomm/qualcomm-ui/commit/f08b622))
- [breadcrumbs]: default item trigger to <span> ([b36b903](https://github.com/qualcomm/qualcomm-ui/commit/b36b903))

### Documentation

- [alert-banner]: add jsdoc comment ([52c2a46](https://github.com/qualcomm/qualcomm-ui/commit/52c2a46))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.20.3

Apr 23rd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.20.2

Apr 23rd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.20.1

Apr 21st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.20.0

Apr 19th, 2026

### Features

- [menu]: menu button & icon menu button ([0508c4d](https://github.com/qualcomm/qualcomm-ui/commit/0508c4d))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.19.1

Apr 19th, 2026

### Bug Fixes

- [card]: omit dir from CardAvatarProps for Avatar compatibility ([16fb057](https://github.com/qualcomm/qualcomm-ui/commit/16fb057))

### Code Refactoring

- [checkmark]: update anatomy attributes ([ad9b1a1](https://github.com/qualcomm/qualcomm-ui/commit/ad9b1a1))
- [number-input]: update anatomy attributes ([1219ea2](https://github.com/qualcomm/qualcomm-ui/commit/1219ea2))
- [header-bar]: update anatomy attributes ([f3398c9](https://github.com/qualcomm/qualcomm-ui/commit/f3398c9))
- [combobox]: update anatomy attributes ([c429e3a](https://github.com/qualcomm/qualcomm-ui/commit/c429e3a))
- [combobox]: update positioner and control selectors ([f313e96](https://github.com/qualcomm/qualcomm-ui/commit/f313e96))

### Miscellaneous Chores

- upgrade prettier and eslint dependenies, fix resulting formatting issues ([332185a](https://github.com/qualcomm/qualcomm-ui/commit/332185a))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core, @qualcomm-ui/utils]

## 1.19.0

Apr 16th, 2026

### Features

- [card]: add react card component ([766a934](https://github.com/qualcomm/qualcomm-ui/commit/766a934))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.18.0

Apr 7th, 2026

### Features

- [stepper]: add react stepper component ([6a686b3](https://github.com/qualcomm/qualcomm-ui/commit/6a686b3))

### Tests

- [stepper]: add stepper tests ([bc6da98](https://github.com/qualcomm/qualcomm-ui/commit/bc6da98))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/react-core, @qualcomm-ui/core, @qualcomm-ui/qds-core]

## 1.17.2

Apr 6th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.17.1

Apr 2nd, 2026

### Miscellaneous Chores

- upgrade to vite v8 and bump dependencies ([18596c5](https://github.com/qualcomm/qualcomm-ui/commit/18596c5))
- **deps:** update dependencies [@qualcomm-ui/react-core, @qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core]

## 1.17.0

Mar 30th, 2026

### Features

- [icon-button]: add shape prop ([9c93d49](https://github.com/qualcomm/qualcomm-ui/commit/9c93d49))

### Bug Fixes

- [badge]: update tokens and apply text-box cap-to-baseline ([9804845](https://github.com/qualcomm/qualcomm-ui/commit/9804845))
- [alert-banner]: use compact icon button for close action ([74d1316](https://github.com/qualcomm/qualcomm-ui/commit/74d1316))
- [tag]: update tokens and apply text-box cap-to-baseline ([3f94cdf](https://github.com/qualcomm/qualcomm-ui/commit/3f94cdf))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.16.1

Mar 25th, 2026

### Bug Fixes

- [select]: make disclosure indicator inert ([012754b](https://github.com/qualcomm/qualcomm-ui/commit/012754b))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.16.0

Mar 24th, 2026

### Features

- [tag]: deprecate radius prop in favor of shape and add new colors ([b6aa6ae](https://github.com/qualcomm/qualcomm-ui/commit/b6aa6ae))
- [theme]: add arduino to theme selectors across apps ([9fa4fef](https://github.com/qualcomm/qualcomm-ui/commit/9fa4fef))
- [badge]: add amber and violet colors, rename kiwi to lime ([58c2133](https://github.com/qualcomm/qualcomm-ui/commit/58c2133))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.15.3

Mar 20th, 2026

### Bug Fixes

- [side-nav]: set filter input wrapper element role to treeitem ([e1dc160](https://github.com/qualcomm/qualcomm-ui/commit/e1dc160))
- [side-nav]: set divider role to presentation and remove aria-orientation ([2e234a8](https://github.com/qualcomm/qualcomm-ui/commit/2e234a8))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.15.2

Mar 12th, 2026

### Tests

- [combobox]: add regression tests ([c60ba2f](https://github.com/qualcomm/qualcomm-ui/commit/c60ba2f))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.15.1

Mar 10th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.15.0

Feb 27th, 2026

### Features

- [table]: add experimental useReactTableCompilerCompat_unstable hook ([94ef329](https://github.com/qualcomm/qualcomm-ui/commit/94ef329))

### Bug Fixes

- [combobox]: use useNoMemo for virtualizer calls to avoid stale memoization ([e269f8f](https://github.com/qualcomm/qualcomm-ui/commit/e269f8f))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/react-core]

## 1.14.1

Feb 26th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.14.0

Feb 24th, 2026

### Features

- checkbox/switch group

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.13.0

Feb 13th, 2026

### Features

- support Figma code connect
- feat(link): add `brand` and `white-persistent` emphasis

### Code Refactoring

- cleaned up alert banner types

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.12.0

Feb 11th, 2026

### Features

- alert banner
- [select]: add checkbox option

### Bug Fixes

- [avatar]: `variant` should be `emphasis`
- inline notification

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.11.0

Jan 30th, 2026

### Features

- [number-input]: add unit selector
- [radio]: hint at item level

### Bug Fixes

- [radio]: group hint + CSS fixes
- [switch]: hint text
- [checkbox]: hint text

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.10.1

Jan 29th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.10.0

Jan 27th, 2026

### Features

- [popover]: add brand emphasis
- [tag]: add color emphasis and update CSS

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.9.0

Jan 23rd, 2026

### Features

- [header-bar]: add padding prop

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/react-core, @qualcomm-ui/qds-core, @qualcomm-ui/utils]

## 1.8.1

Jan 19th, 2026

### Bug Fixes

- [dependencies]: bump peer of lucide-react to fix filter/funnel import

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/react-core, @qualcomm-ui/qds-core]

## 1.8.0

Jan 17th, 2026

### Features

- add lg switch size

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.7.0

Jan 15th, 2026

### Features

- add indented radio group variant

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.6.4

Dec 24th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.6.3

Dec 22nd, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.6.2

Dec 18th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.6.1

Dec 15th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.6.0

Dec 11th, 2025

### Features

- [text-area]: add component

### Bug Fixes

- [slider]: show error indicator icon when invalid
- [radio-group]: show error indicator icon when invalid

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.5.1

Dec 10th, 2025

### Bug Fixes

- [checkbox-control]: loosen data attribute prop restrictions
- [text-input-input]: loosen data attribute prop restrictions
- [core-select-control]: loosen data attribute prop restrictions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/react-core, @qualcomm-ui/utils, @qualcomm-ui/qds-core]

## 1.5.0

Dec 8th, 2025

### Features

- [switch]: forward aria-label and aria-labelledby to hidden input
- [text-input]: forward aria-label and aria-labelledby to hidden input
- [combobox]: forward aria-label and aria-labelledby to hidden input
- [password-input]: forward aria-label and aria-labelledby to hidden input
- [select]: forward aria-label and aria-labelledby to hidden input
- [radio]: forward aria-label and aria-labelledby to hidden input
- [react]: add aria labelling to simple controls
- [checkbox]: forward aria-label and aria-labelledby to hidden input

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.4.3

Dec 5th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.4.2

Dec 3rd, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.4.1

Dec 3rd, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/react-core]

## 1.4.0

Dec 1st, 2025

### Features

- [tree]: add Tree.Context component for accessing the tree api in JSX

### Bug Fixes

- [popover-trigger]: loosen className type
- [tree-node-action]: omit restricted emphasis prop

### Documentation

- [tree]: move JSDoc comment @default docs to react module

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils, @qualcomm-ui/react-core, @qualcomm-ui/qds-core, @qualcomm-ui/core]

## 1.3.3

Dec 1st, 2025

### Bug Fixes

- [input]: uncontrolled components
- imperative update

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/react-core]

## 1.3.2

Nov 30th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.3.1

Nov 30th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.3.0

Nov 25th, 2025

### Features

- [input-label]: apply label bindings for standalone labels

### Code Refactoring

- [table]: replace deprecated lucide-react filter icon with identical alternative

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.2.0

Nov 24th, 2025

### Features

- add badge component

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.1.6

Nov 21st, 2025

### Code Refactoring

- [qds-theme-context]: deprecate isQdsTheme. Replace with isQdsBrand

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/react-core]

## 1.1.5

Nov 19th, 2025

### Miscellaneous Chores

- [QuiRoot]: deprecate component
- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.1.4

Nov 18th, 2025

### Bug Fixes

- [build]: add "use client"; banner

### Build System

- do not minify identifiers

### Miscellaneous Chores

- omit unused peerDependencies
- **deps:** update dependencies [@qualcomm-ui/react-core]

## 1.1.3

Nov 18th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.1.2

Nov 17th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.1.1

Nov 17th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/react-core]

## 1.1.0

Nov 14th, 2025

### Features

- add kbd shortcut component

### Miscellaneous Chores

- remove unused dependencies
- **deps:** update dependencies [@qualcomm-ui/react-core, @qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/utils]

## 1.0.5

Nov 14th, 2025

### Bug Fixes

- exclude dependencies from bundle
- element preflight styles
- shiki inner html padding

### Performance Improvements

- use simple css transition on mobile

### Miscellaneous Chores

- add my-ua-parser dependency
- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.0.4

Nov 13th, 2025

### Bug Fixes

- add stub ts files for npm ts badge

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/react-core]

## 1.0.3

Nov 13th, 2025

### Bug Fixes

- add reset styles for elements and fix styles
- use inline icon button scale variant for select indicator
- use inline-icon-button scale variant for combobox trigger

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core]

## 1.0.2

Nov 12th, 2025

### Bug Fixes

- react readme url

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/react-core]

## 1.0.1

Nov 12th, 2025

### Miscellaneous Chores

- add missing package licenses
- add per-package readmes
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/react-core]
