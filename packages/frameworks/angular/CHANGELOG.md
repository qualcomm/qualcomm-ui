# @qualcomm-ui/angular Changelog

## 4.6.1

Dec 29th, 2026

### Dependency Updates

* [@qualcomm-ui/qds-core 2.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#250)
* [@qualcomm-ui/utils 1.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#181)
* [@qualcomm-ui/core 1.16.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1164)
* [@qualcomm-ui/angular-core 3.9.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#391)

## 4.6.0

Dec 15th, 2026

### Features

* [table-toolbar]: add table toolbar ([b8e11be](https://github.com/qualcomm/qualcomm-ui/commit/b8e11be))
* [input]: inherit the input size from a surrounding component ([ea90adf](https://github.com/qualcomm/qualcomm-ui/commit/ea90adf))
* [table]: derive the pagination size from the table size ([a7595a1](https://github.com/qualcomm/qualcomm-ui/commit/a7595a1))
* [table-filters]: add table filter bar ([2fb39c6](https://github.com/qualcomm/qualcomm-ui/commit/2fb39c6))
* [table-title-bar]: add table title bar ([283ff9e](https://github.com/qualcomm/qualcomm-ui/commit/283ff9e))

### Bug Fixes

* [table]: report the full row count when paginating manually ([45428b2](https://github.com/qualcomm/qualcomm-ui/commit/45428b2))
* [table]: hide the column filter action on unfilterable columns ([cd3296e](https://github.com/qualcomm/qualcomm-ui/commit/cd3296e))

### Tests

* [table-title-bar]: cover title bar sizing ([b2d8754](https://github.com/qualcomm/qualcomm-ui/commit/b2d8754))
* [table]: cover the pagination count and size ([0e9869c](https://github.com/qualcomm/qualcomm-ui/commit/0e9869c))
* [table-filters]: cover the filter bar and column filter action ([83d3cfd](https://github.com/qualcomm/qualcomm-ui/commit/83d3cfd))
* [input]: cover the contextual input size ([032c8b6](https://github.com/qualcomm/qualcomm-ui/commit/032c8b6))
* [table-toolbar]: cover control sizing ([77a5f57](https://github.com/qualcomm/qualcomm-ui/commit/77a5f57))

### Miscellaneous Chores

* [table]: deprecate the action bar and title bar directives ([64856d1](https://github.com/qualcomm/qualcomm-ui/commit/64856d1))

### Dependency Updates

* [@qualcomm-ui/angular-core 3.9.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#390)
* [@qualcomm-ui/qds-core 2.4.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#241)

## 4.5.0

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
* replace the analog vitest tsconfig with the spec tsconfig ([83c1b1d](https://github.com/qualcomm/qualcomm-ui/commit/83c1b1d))

### Dependency Updates

* [@qualcomm-ui/core 1.16.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1163)
* [@qualcomm-ui/qds-core 2.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#240)
* [@qualcomm-ui/angular-core 3.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#381)

## 4.4.0

Dec 2nd, 2026

### Features

* [stepper]: add `lazyMount` and `unmountOnExit` to control when step content is rendered ([f3b46b8](https://github.com/qualcomm/qualcomm-ui/commit/f3b46b844ebfb8d070476ff61566a799d35e307a))

### Bug Fixes

* [input]: let form control rewrites win in angular inputs ([8b85ca1](https://github.com/qualcomm/qualcomm-ui/commit/8b85ca1))

### Dependency Updates

* [@qualcomm-ui/core 1.16.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1162)
* [@qualcomm-ui/angular-core 3.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#380)
* [@qualcomm-ui/qds-core 2.3.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#231)

## 4.3.0

Dec 1st, 2026

### Features

* [filter-panel]: add the Angular filter panel ([b0566ff](https://github.com/qualcomm/qualcomm-ui/commit/b0566ff))
* [filters]: add the Angular filter controls ([3d19a11](https://github.com/qualcomm/qualcomm-ui/commit/3d19a11))
* [radio]: add aria-label inputs to the radio group ([38fdf1b](https://github.com/qualcomm/qualcomm-ui/commit/38fdf1b))
* [tree]: add aria-label inputs to the tree root ([b3c4cb4](https://github.com/qualcomm/qualcomm-ui/commit/b3c4cb4))

### Bug Fixes

* [combobox]: frame the virtual list scroll container so its bottom border and scrollbar stay inside the frame ([54fd2ed](https://github.com/qualcomm/qualcomm-ui/commit/54fd2ed86e21ab0f90c31b0aff9cfba768630e9b))
* [combobox]: keep virtual list rows on screen while dragging the scrollbar or scrolling fast, instead of showing a blank list ([6213bb2](https://github.com/qualcomm/qualcomm-ui/commit/6213bb2158ec776eebcd6b7f78634e04a61e7123))
* [collapsible]: let a controlled closed state override defaultOpen ([ad90e93](https://github.com/qualcomm/qualcomm-ui/commit/ad90e93))
* [slider]: show thumbs when the value is bound with Angular forms ([cf7733f](https://github.com/qualcomm/qualcomm-ui/commit/cf7733f))

### Performance Improvements

* [combobox]: render more virtual rows ahead, so fast scrolling through long lists no longer shows blank frames ([a2fe847](https://github.com/qualcomm/qualcomm-ui/commit/a2fe8476a0386fccbd7377c9e76d2db2a8c03233))

### Tests

* [filters]: add tests for the Angular filter controls ([96f1691](https://github.com/qualcomm/qualcomm-ui/commit/96f1691))
* [filter-panel]: add tests for the Angular filter panel ([9286c4a](https://github.com/qualcomm/qualcomm-ui/commit/9286c4a))

### Dependency Updates

* [@qualcomm-ui/qds-core 2.3.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#230)
* [@qualcomm-ui/angular-core 3.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#370)
* [@qualcomm-ui/core 1.16.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1161)
* [@qualcomm-ui/utils 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#180)

## 4.2.3

Nov 24th, 2026

### Bug Fixes

* [slider]: render repeated marker values once ([d1f1b79](https://github.com/qualcomm/qualcomm-ui/commit/d1f1b79))

### Documentation

* [table]: describe the column filter action directive ([1988b23](https://github.com/qualcomm/qualcomm-ui/commit/1988b23))

### Tests

* [tree]: cover checkable leaves and disabled descendants ([f193c91](https://github.com/qualcomm/qualcomm-ui/commit/f193c91))
* [tree]: use meta key on macos instead of control ([02b6672](https://github.com/qualcomm/qualcomm-ui/commit/02b6672))
* [select]: expect explicit aria-selected values ([325d619](https://github.com/qualcomm/qualcomm-ui/commit/325d619))

### Dependency Updates

* [@qualcomm-ui/utils 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#170)
* [@qualcomm-ui/qds-core 2.2.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#220)
* [@qualcomm-ui/core 1.16.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1160)
* [@qualcomm-ui/angular-core 3.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#360)

## 4.2.2

Nov 23rd, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#161)
* [@qualcomm-ui/core 1.15.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1151)
* [@qualcomm-ui/qds-core 2.1.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#212)
* [@qualcomm-ui/angular-core 3.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#351)

## 4.2.1

Nov 13th, 2026

### Dependency Updates

* [@qualcomm-ui/qds-core 2.1.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#211)

## 4.2.0

Nov 12th, 2026

### Features

* [collapsible]: add lazyMount and unmountOnExit support ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* implement JSON Viewer component ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* [tree]: add renderBranchEnd prop for content rendered after a branch's children ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* [tree]: extract reusable tree root base directives ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))

### Bug Fixes

* [tree]: honor lazyMount and unmountOnExit for branch content ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))

### Dependency Updates

* [@qualcomm-ui/core 1.15.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1150)
* [@qualcomm-ui/angular-core 3.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#350)
* [@qualcomm-ui/utils 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#160)
* [@qualcomm-ui/qds-core 2.1.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#210)

## 4.1.0

Nov 11th, 2026

### Features

* migrate internal inline-icon-button usage ([d9b7f8c](https://github.com/qualcomm/qualcomm-ui/commit/d9b7f8c))

### Bug Fixes

* [text-input]: use correct clear trigger size for sm variant ([c5e04c3](https://github.com/qualcomm/qualcomm-ui/commit/c5e04c3))
* [combobox]: move dropdown indicator to rightmost position ([829fcd6](https://github.com/qualcomm/qualcomm-ui/commit/829fcd6))
* [file-input]: use correct clear trigger size for sm variant ([60f116b](https://github.com/qualcomm/qualcomm-ui/commit/60f116b))
* [password-input]: use correct clear trigger size for sm variant ([5c77d8b](https://github.com/qualcomm/qualcomm-ui/commit/5c77d8b))

### Documentation

* [inline-icon-button]: add deprecation comment ([a43eb07](https://github.com/qualcomm/qualcomm-ui/commit/a43eb07))

### Dependency Updates

* [@qualcomm-ui/qds-core 2.0.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#202)

## 4.0.1

Nov 9th, 2026

### Miscellaneous Chores

* update documentation link in readme ([eecc3d8](https://github.com/qualcomm/qualcomm-ui/commit/eecc3d8))

### Dependency Updates

* [@qualcomm-ui/core 1.14.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1141)
* [@qualcomm-ui/qds-core 2.0.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#201)
* [@qualcomm-ui/utils 1.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#151)
* [@qualcomm-ui/angular-core 3.4.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#341)

## 4.0.0

Nov 7th, 2026

Upgrade automatically with our codemod. Learn more [here](https://angular.qui.qualcomm.com/migrate-v3-to-v4)

### BREAKING CHANGES

* [design-tokens]: apply new measurement scales from qds ([93310a9](https://github.com/qualcomm/qualcomm-ui/commit/93310a9))

### Features

* [tag]: align emphasis with QDS v2 ([72b5955](https://github.com/qualcomm/qualcomm-ui/commit/72b5955))
* [design-tokens]: migrate to qds v2 ([3968a0a](https://github.com/qualcomm/qualcomm-ui/commit/3968a0a))
* [progress]: rename primary emphasis to brand ([9673b56](https://github.com/qualcomm/qualcomm-ui/commit/9673b56))
* [segmented-control]: add the `emphasis` prop with `brand` and `neutral` values, `variant` and the `primary` value are deprecated ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [slider]: add the `emphasis` prop with `brand` and `neutral` values, `variant` and the `primary` value are deprecated ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [slider,segmented-control]: deprecate variant in favor of emphasis ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [breadcrumbs]: rename primary emphasis to brand ([c38b8b4](https://github.com/qualcomm/qualcomm-ui/commit/c38b8b4))

### Dependency Updates

* [@qualcomm-ui/qds-core 2.0.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#200)
* [@qualcomm-ui/angular-core 3.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#340)

## 3.4.1

Oct 30th, 2026

### Bug Fixes

* [code-connect]: sync Pagination, Dialog and Tag with Figma ([d9cebab](https://github.com/qualcomm/qualcomm-ui/commit/d9cebab))

## 3.4.0

Oct 20th, 2026

### Features

* [button]: add badge support ([b3385cb](https://github.com/qualcomm/qualcomm-ui/commit/b3385cb06583c92c8d914ae64e0d95223d6d93bc))
* [button]: support contextual default props ([4ac73a8](https://github.com/qualcomm/qualcomm-ui/commit/4ac73a8d0731d9d5bece2353c04bbd84b4eed45a))
* [menu]: add header and footer sections ([82f7153](https://github.com/qualcomm/qualcomm-ui/commit/82f7153e530462217f73152f38cc31fb58fc867a))
* [badge]: add xs number badge size ([b3385cb](https://github.com/qualcomm/qualcomm-ui/commit/b3385cb06583c92c8d914ae64e0d95223d6d93bc))

### Dependency Updates

* [@qualcomm-ui/core 1.14.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1140)
* [@qualcomm-ui/qds-core 1.39.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1390)
* [@qualcomm-ui/angular-core 3.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#340)

## 3.3.2

Sep 29th, 2026

### Bug Fixes

* [tag]: truncate long labels with an ellipsis ([55ff3ad](https://github.com/qualcomm/qualcomm-ui/commit/55ff3ad8bab7c236cfee7116bca9146c3e4bdb6e))

### Dependency Updates

* [@qualcomm-ui/core 1.13.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1131)
* [@qualcomm-ui/qds-core 1.38.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1382)
* [@qualcomm-ui/angular-core 3.3.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#331)

## 3.3.1

Sep 25th, 2026

### Dependency Updates

* [@qualcomm-ui/qds-core 1.38.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1381)

## 3.3.0

Sep 2nd, 2026

### Features

* [combobox/select]: add item group components ([577914a](https://github.com/qualcomm/qualcomm-ui/commit/577914a))

### Dependency Updates

* [@qualcomm-ui/qds-core 1.38.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1380)
* [@qualcomm-ui/angular-core 3.3.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#330)

## 3.2.0

Aug 30th, 2026

### Features

* [date-picker]: improve screen reader announcements ([c6c1185](https://github.com/qualcomm/qualcomm-ui/commit/c6c1185))
* [date-picker]: focus trap ([3a63bd1](https://github.com/qualcomm/qualcomm-ui/commit/3a63bd1))
* [date-picker]: add the Angular date picker ([bee0c27](https://github.com/qualcomm/qualcomm-ui/commit/bee0c27))
* [tag]: allow customizing the dismiss button label ([b86bf8e](https://github.com/qualcomm/qualcomm-ui/commit/b86bf8e))
* [select]: label remove buttons with the selected item text ([39b2c7b](https://github.com/qualcomm/qualcomm-ui/commit/39b2c7b))

### Dependency Updates

* [@qualcomm-ui/angular-core 3.2.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#320)
* [@qualcomm-ui/core 1.13.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1130)
* [@qualcomm-ui/utils 1.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#150)
* [@qualcomm-ui/qds-core 1.37.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1370)

## 3.1.0

Aug 18th, 2026

### Features

* [progress/progress-ring]: add shimmer effect ([b5ad06c](https://github.com/qualcomm/qualcomm-ui/commit/b5ad06c))

### Code Refactoring

* [progress/progress-ring]: consolidate `--percent` & `--progress` ([3d5e2e5](https://github.com/qualcomm/qualcomm-ui/commit/3d5e2e5))

### Dependency Updates

* [@qualcomm-ui/core 1.12.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1120)
* [@qualcomm-ui/qds-core 1.36.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1360)
* [@qualcomm-ui/utils 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#140)
* [@qualcomm-ui/angular-core 3.1.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#310)

## 3.0.0

Aug 16th, 2026

### BREAKING CHANGES

- migrate to TS 6.0, update lucide-angular to @lucide/angular ([fb20318](https://github.com/qualcomm/qualcomm-ui/commit/fb20318))

### Code Refactoring

- [types]: support TS 6.0 ([4ed7651](https://github.com/qualcomm/qualcomm-ui/commit/4ed7651))

### Dependency Updates

- [@qualcomm-ui/angular-core 3.0.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#300)
- [@qualcomm-ui/utils 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#133)
- [@qualcomm-ui/core 1.11.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1118)
- [@qualcomm-ui/qds-core 1.35.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1351)

## 2.15.1

Aug 11th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.35.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1350)
- [@qualcomm-ui/angular-core 2.4.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#248)

## 2.15.0

Aug 6th, 2026

### Features

- [icons]: support injection token for qIcon bindings ([3a15bf8](https://github.com/qualcomm/qualcomm-ui/commit/3a15bf8))

### Bug Fixes

- [icon-button]: prevent size from reverting on icon change ([34ff621](https://github.com/qualcomm/qualcomm-ui/commit/34ff621))
- [combobox]: always use icon size from context ([4a595f3](https://github.com/qualcomm/qualcomm-ui/commit/4a595f3))
- [dialog/drawer]: use compact icon button for close action ([b3e995d](https://github.com/qualcomm/qualcomm-ui/commit/b3e995d))
- [component icons]: apply icon sizes explicitly, update sizes to match latest figma designs ([ac19397](https://github.com/qualcomm/qualcomm-ui/commit/ac19397))

### Tests

- [dialog]: remove emphasis tests ([0cffab1](https://github.com/qualcomm/qualcomm-ui/commit/0cffab1))

### Miscellaneous Chores

- deprecate inline-icon-button component ([8e39d9c](https://github.com/qualcomm/qualcomm-ui/commit/8e39d9c))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.34.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1340)
- [@qualcomm-ui/angular-core 2.4.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#248)

## 2.14.2

Jul 28th, 2026

### Tests

- [tabs]: improve focus state test coverage ([b388a69](https://github.com/qualcomm/qualcomm-ui/commit/b388a69))

### Dependency Updates

- [@qualcomm-ui/core 1.11.7](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1117)
- [@qualcomm-ui/qds-core 1.33.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1332)
- [@qualcomm-ui/angular-core 2.4.7](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#247)

## 2.14.1

Jul 27th, 2026

### Styles

- [tabs]: reveal contained tab dismiss buttons on hover ([6a01d50](https://github.com/qualcomm/qualcomm-ui/commit/6a01d50))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.33.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1331)

## 2.14.0

Jul 23rd, 2026

### Features

- update design tokens and add dragonfly theme ([9913cf8](https://github.com/qualcomm/qualcomm-ui/commit/9913cf8))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.33.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1330)

## 2.13.0

Jul 16th, 2026

### Features

- [side-nav]: add size variants and adjust item padding ([093ab43](https://github.com/qualcomm/qualcomm-ui/commit/093ab43))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.32.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1320)
- [@qualcomm-ui/angular-core 2.4.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#246)

## 2.12.5

Jul 13th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.31.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1310)
- [@qualcomm-ui/angular-core 2.4.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#246)

## 2.12.4

Jul 10th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1304)

## 2.12.3

Jul 7th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1303)

## 2.12.2

Jul 2nd, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1302)

## 2.12.1

Jul 1st, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1301)
- [@qualcomm-ui/core 1.11.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1116)
- [@qualcomm-ui/angular-core 2.4.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#246)

## 2.12.0

Jun 29th, 2026

### Features

- [tag]: support anchor navigation with active and disabled states ([841b3b6](https://github.com/qualcomm/qualcomm-ui/commit/841b3b6))

### Tests

- [tag]: cover anchor navigation and disabled states ([ac75267](https://github.com/qualcomm/qualcomm-ui/commit/ac75267))

### Miscellaneous Chores

- [code-connect]: update tag link and dismissible mappings ([700e036](https://github.com/qualcomm/qualcomm-ui/commit/700e036))

### Dependency Updates

- [@qualcomm-ui/qds-core 1.30.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1300)

## 2.11.3

Jun 10th, 2026

### Styles

- apply lint updates ([ef3e6bc](https://github.com/qualcomm/qualcomm-ui/commit/ef3e6bc))

### Miscellaneous Chores

- lint ([7c04412](https://github.com/qualcomm/qualcomm-ui/commit/7c04412))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#132)
- [@qualcomm-ui/angular-core 2.4.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#245)
- [@qualcomm-ui/qds-core 1.29.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1293)
- [@qualcomm-ui/core 1.11.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1115)

## 2.11.2

Jun 5th, 2026

### Dependency Updates

- [@qualcomm-ui/core 1.11.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1114)
- [@qualcomm-ui/qds-core 1.29.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1292)
- [@qualcomm-ui/angular-core 2.4.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/frameworks/angular-core/CHANGELOG.md#244)

## 2.11.1

Jun 4th, 2026

### Dependency Updates

- [@qualcomm-ui/qds-core 1.29.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/qds-core/CHANGELOG.md#1291)

## 2.11.0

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

## 2.10.1

Jun 3rd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/angular-core]

## 2.10.0

Jun 1st, 2026

### Features

- [menu]: inherit trigger size from the menu size ([6fc9966](https://github.com/qualcomm/qualcomm-ui/commit/6fc9966))

### Tests

- [menu]: cover trigger size inheritance ([dccdd60](https://github.com/qualcomm/qualcomm-ui/commit/dccdd60))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.9.1

May 29th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.9.0

May 22nd, 2026

### Features

- [text-input]: support aria labels ([cc0b8b6](https://github.com/qualcomm/qualcomm-ui/commit/cc0b8b6))
- [checkbox]: support aria labels ([c2e484c](https://github.com/qualcomm/qualcomm-ui/commit/c2e484c))
- [password-input]: support aria labels ([3fb240c](https://github.com/qualcomm/qualcomm-ui/commit/3fb240c))
- [number-input]: support aria labels ([cf182d6](https://github.com/qualcomm/qualcomm-ui/commit/cf182d6))
- [switch]: support aria labels ([0eb172a](https://github.com/qualcomm/qualcomm-ui/commit/0eb172a))
- [radio]: support aria labels ([b603e42](https://github.com/qualcomm/qualcomm-ui/commit/b603e42))
- [select]: support aria labels ([e6f41e1](https://github.com/qualcomm/qualcomm-ui/commit/e6f41e1))
- [combobox]: support aria labels ([cfaa97b](https://github.com/qualcomm/qualcomm-ui/commit/cfaa97b))

### Tests

- cover angular form control aria labels ([bd77c55](https://github.com/qualcomm/qualcomm-ui/commit/bd77c55))

### Miscellaneous Chores

- update pnpm and test dependencies ([b175d6a](https://github.com/qualcomm/qualcomm-ui/commit/b175d6a))
- **deps:** update dependencies [@qualcomm-ui/angular-core, @qualcomm-ui/core, @qualcomm-ui/qds-core]

## 2.8.0

May 14th, 2026

### Features

- [link]: allow links to inherit font size ([7ef35d6](https://github.com/qualcomm/qualcomm-ui/commit/7ef35d6))
- [file-input]: add angular and react components ([83900b7](https://github.com/qualcomm/qualcomm-ui/commit/83900b7))
- [file-upload]: add angular component surface ([2ba7482](https://github.com/qualcomm/qualcomm-ui/commit/2ba7482))

### Tests

- [file-input]: cover file input behavior ([ae8199d](https://github.com/qualcomm/qualcomm-ui/commit/ae8199d))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/angular-core]

## 2.7.2

May 7th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.7.1

May 1st, 2026

### Tests

- improve test coverage ([e255457](https://github.com/qualcomm/qualcomm-ui/commit/e255457))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.7.0

May 1st, 2026

### Features

- [angular/menu]: add item-description + checkbox/radio item-control directives ([94a59a2](https://github.com/qualcomm/qualcomm-ui/commit/94a59a2))
- [angular/tree]: add showIndentGuide input to q-tree-nodes ([625c51a](https://github.com/qualcomm/qualcomm-ui/commit/625c51a))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/angular-core, @qualcomm-ui/core]

## 2.6.0

Apr 29th, 2026

### Features

- [alert-banner]: implement button api and template ([47d0882](https://github.com/qualcomm/qualcomm-ui/commit/47d0882))
- [breadcrumbs]: support tooltip composition ([ab3604b](https://github.com/qualcomm/qualcomm-ui/commit/ab3604b))
- [alert-banner]: fix styles, add dedicated button directive ([8be8404](https://github.com/qualcomm/qualcomm-ui/commit/8be8404))
- [breadcrumbs]: add overflow component ([603c6e5](https://github.com/qualcomm/qualcomm-ui/commit/603c6e5))

### Code Refactoring

- [breadcrumbs]: change default item trigger to anchor element ([f08b622](https://github.com/qualcomm/qualcomm-ui/commit/f08b622))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/angular-core]

## 2.5.3

Apr 23rd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 2.5.2

Apr 23rd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 2.5.1

Apr 21st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 2.5.0

Apr 19th, 2026

### Features

- [menu]: menu button & icon menu button ([0508c4d](https://github.com/qualcomm/qualcomm-ui/commit/0508c4d))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/angular-core]

## 2.4.1

Apr 19th, 2026

### Bug Fixes

- [menu-item]: fix menu-item context initialization ([44d49ec](https://github.com/qualcomm/qualcomm-ui/commit/44d49ec))

### Code Refactoring

- [checkmark]: update anatomy attributes ([ad9b1a1](https://github.com/qualcomm/qualcomm-ui/commit/ad9b1a1))
- [number-input]: update anatomy attributes ([1219ea2](https://github.com/qualcomm/qualcomm-ui/commit/1219ea2))
- [slider]: update anatomy attributes ([8531c67](https://github.com/qualcomm/qualcomm-ui/commit/8531c67))
- [text-area]: update anatomy attributes ([328cc2e](https://github.com/qualcomm/qualcomm-ui/commit/328cc2e))
- [combobox]: update angular misc spec control selector ([d4376fb](https://github.com/qualcomm/qualcomm-ui/commit/d4376fb))
- [header-bar]: update anatomy attributes ([f3398c9](https://github.com/qualcomm/qualcomm-ui/commit/f3398c9))
- [combobox]: update anatomy attributes ([c429e3a](https://github.com/qualcomm/qualcomm-ui/commit/c429e3a))

### Miscellaneous Chores

- upgrade prettier and eslint dependenies, fix resulting formatting issues ([332185a](https://github.com/qualcomm/qualcomm-ui/commit/332185a))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/utils, @qualcomm-ui/angular-core]

## 2.4.0

Apr 16th, 2026

### Features

- [card]: add angular card component ([e5dac7c](https://github.com/qualcomm/qualcomm-ui/commit/e5dac7c))

### Bug Fixes

- [avatar]: sort exports and expose context service ([279bf5e](https://github.com/qualcomm/qualcomm-ui/commit/279bf5e))

### Code Refactoring

- [button]: use accessSignal utility ([97dccd4](https://github.com/qualcomm/qualcomm-ui/commit/97dccd4))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 2.3.0

Apr 7th, 2026

### Features

- [stepper]: add angular stepper component ([16856bf](https://github.com/qualcomm/qualcomm-ui/commit/16856bf))

### Tests

- [stepper]: add stepper tests ([bc6da98](https://github.com/qualcomm/qualcomm-ui/commit/bc6da98))

### Miscellaneous Chores

- simplify angular test configuration ([50dd356](https://github.com/qualcomm/qualcomm-ui/commit/50dd356))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.2.2

Apr 6th, 2026

### Bug Fixes

- update changelog links ([78aca35](https://github.com/qualcomm/qualcomm-ui/commit/78aca35))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 2.2.1

Apr 2nd, 2026

### Miscellaneous Chores

- [angular]: configure tsconfigPaths project in vitest ([77da531](https://github.com/qualcomm/qualcomm-ui/commit/77da531))
- upgrade to vite v8 and bump dependencies ([18596c5](https://github.com/qualcomm/qualcomm-ui/commit/18596c5))
- **deps:** update dependencies [@qualcomm-ui/angular-core, @qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core]

## 2.2.0

Mar 30th, 2026

### Features

- [icon-button]: add shape prop ([9c93d49](https://github.com/qualcomm/qualcomm-ui/commit/9c93d49))

### Bug Fixes

- [badge]: update tokens and apply text-box cap-to-baseline ([9804845](https://github.com/qualcomm/qualcomm-ui/commit/9804845))
- [alert-banner]: use compact icon button for close action ([74d1316](https://github.com/qualcomm/qualcomm-ui/commit/74d1316))
- [tag]: update tokens and apply text-box cap-to-baseline ([3f94cdf](https://github.com/qualcomm/qualcomm-ui/commit/3f94cdf))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 2.1.1

Mar 25th, 2026

### Bug Fixes

- [select]: make disclosure indicator inert ([012754b](https://github.com/qualcomm/qualcomm-ui/commit/012754b))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.1.0

Mar 24th, 2026

### Features

- [tag]: deprecate radius prop in favor of shape and add new colors ([b6aa6ae](https://github.com/qualcomm/qualcomm-ui/commit/b6aa6ae))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.0.2

Mar 20th, 2026

### Bug Fixes

- [side-nav]: set filter input wrapper element role to treeitem ([68efb90](https://github.com/qualcomm/qualcomm-ui/commit/68efb90))
- [side-nav]: set divider role to presentation and remove aria-orientation ([2d8d54e](https://github.com/qualcomm/qualcomm-ui/commit/2d8d54e))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/angular-core, @qualcomm-ui/utils, @qualcomm-ui/qds-core]

## 2.0.1

Mar 12th, 2026

### Tests

- [combobox]: add regression tests ([c60ba2f](https://github.com/qualcomm/qualcomm-ui/commit/c60ba2f))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 2.0.0

Mar 10th, 2026

### BREAKING CHANGES

- [angular]: bump peer dependency minimums for angular to >=21.2 and update typescript/lucide ranges ([530268d](https://github.com/qualcomm/qualcomm-ui/commit/530268d))

### Bug Fixes

- [angular]: update monorepo angular-core dist path pattern in tsconfig.lib.json ([52c65ad](https://github.com/qualcomm/qualcomm-ui/commit/52c65ad))

### Code Refactoring

- [angular]: remove @testing-library/angular from tsconfig types and add types.d.ts file reference ([5d730e8](https://github.com/qualcomm/qualcomm-ui/commit/5d730e8))

### Miscellaneous Chores

- [angular]: upgrade @testing-library/angular to v19 and remove unused test deps ([c6015fc](https://github.com/qualcomm/qualcomm-ui/commit/c6015fc))
- **deps:** update dependencies [@qualcomm-ui/angular-core, @qualcomm-ui/core, @qualcomm-ui/qds-core]

## 1.20.0

Feb 26th, 2026

### Features

- [tokens]: add persistent disabled state tokens for black/white variants
- [tokens]: add track-default and disabled-handle/track-fill tokens
- [tokens]: update design tokens to latest version

### Bug Fixes

- [switch]: use interactive icon tokens for thumb states

### Code Refactoring

- [slider]: simplify disabled state styling with new tokens

### Styles

- [tokens]: simplify neutral color scale from 10 to 5 levels

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.19.0

Feb 24th, 2026

### Features

- progress[-bar] disabled

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/angular-core]

## 1.18.0

Feb 13th, 2026

### Features

- feat(link): add `brand` and `white-persistent` emphasis

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.17.0

Feb 11th, 2026

### Features

- alert banner
- [select]: add checkbox option

### Bug Fixes

- [avatar]: `variant` should be `emphasis`
- inline notification

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.16.0

Jan 30th, 2026

### Features

- [radio]: hint at item level

### Bug Fixes

- [radio]: group hint + CSS fixes
- [switch]: hint text
- [checkbox]: hint text

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.15.1

Jan 29th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.15.0

Jan 27th, 2026

### Features

- [tag]: add color emphasis and update CSS

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.14.0

Jan 23rd, 2026

### Features

- [header-bar]: add padding prop

### Code Refactoring

- [types]: use accurate function types

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/angular-core, @qualcomm-ui/qds-core, @qualcomm-ui/utils]

## 1.13.1

Jan 19th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.13.0

Jan 17th, 2026

### Features

- add lg switch size

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.12.0

Jan 15th, 2026

### Features

- add indented radio group variant

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.11.4

Dec 24th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.11.3

Dec 22nd, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.11.2

Dec 18th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.11.1

Dec 15th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.11.0

Dec 11th, 2025

### Features

- [text-area]: add component

### Bug Fixes

- [slider]: show error indicator icon when invalid

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/angular-core]

## 1.10.1

Dec 10th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.10.0

Dec 8th, 2025

### Features

- [menu]: add menu-item label directive

### Bug Fixes

- [header-bar-action-icon-button]: track bindings after init

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.9.2

Dec 5th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.9.1

Dec 4th, 2025

### Miscellaneous Chores

- [peer-dependencies]: loosen `@angular/*` version range restrictions
- **deps:** update dependencies [@qualcomm-ui/angular-core]

## 1.9.0

Dec 3rd, 2025

### Features

- [side-nav]: add side-nav component

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/angular-core, @qualcomm-ui/qds-core]

## 1.8.1

Dec 3rd, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/angular-core, @qualcomm-ui/utils]

## 1.8.0

Dec 1st, 2025

### Features

- [tree]: add tree module

### Code Refactoring

- [merge-props]: use shared implementation from utils package

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils, @qualcomm-ui/angular-core, @qualcomm-ui/qds-core, @qualcomm-ui/core]

## 1.7.2

Dec 1st, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.7.1

Nov 30th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.7.0

Nov 30th, 2025

### Features

- angular header-bar

### Bug Fixes

- context token providers in nav-item
- use buttons QDS props rather than extending them

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.6.0

Nov 30th, 2025

### Features

- wire highlightMatchingText in angular combobox

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/angular-core]

## 1.5.0

Nov 25th, 2025

### Features

- [table-column-filter-action]: loosen type guards, add inputs for filter state

### Documentation

- [table-row-expand-button]: adjust jsdoc comment
- [table-row-expand-button]: add missing jsdoc comment

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/angular-core]

## 1.4.0

Nov 24th, 2025

### Features

- add badge component

### Bug Fixes

- remove useless context, fix doc

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.3.3

Nov 23rd, 2025

### Bug Fixes

- [icon]: use correct docs site url in error message

## 1.3.2

Nov 21st, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/angular-core]

## 1.3.1

Nov 19th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core]

## 1.3.0

Nov 18th, 2025

### Features

- [pagination]: add page-buttons-directive shortcut

### Bug Fixes

- [table-pagination]: add missing provider

### Miscellaneous Chores

- [pagination]: use updated qds api
- **deps:** update dependencies [@qualcomm-ui/angular-core, @qualcomm-ui/qds-core, @qualcomm-ui/core]

## 1.2.1

Nov 17th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.2.0

Nov 17th, 2025

### Features

- [theme]: simplified theme provider setup and cookie parsing
- [TableRowExpandButton]: add isExpanded prop for row expansion state updates
- [theme]: add theme provider with CSR and SSR theme support
- add preload directive for disabling transitions until after view init

### Bug Fixes

- [combobox]: add missing ssr guards
- [password-input-visibility-trigger]: add preload styles
- [transitions]: disable element transition styles until after view init

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/angular-core]

## 1.1.1

Nov 15th, 2025

### Build System

- use fesm format

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/angular-core]

## 1.1.0

Nov 14th, 2025

### Features

- add kbd shortcut component

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/angular-core]

## 1.0.2

Nov 14th, 2025

### Bug Fixes

- document getRootNode for SSR machine actions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/qds-core, @qualcomm-ui/angular-core]

## 1.0.1

Nov 13th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/angular-core, @qualcomm-ui/core, @qualcomm-ui/qds-core]
