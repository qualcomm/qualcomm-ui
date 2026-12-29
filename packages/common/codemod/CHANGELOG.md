# @qualcomm-ui/codemod Changelog

## 1.7.1

Dec 29th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#181)

## 1.7.0

Dec 9th, 2026

### Features

* add SegmentedControl codemod ([1b53273](https://github.com/qualcomm/qualcomm-ui/commit/1b53273))

### Code Refactoring

* share angular template and decorator helpers between codemods ([be9b0bd](https://github.com/qualcomm/qualcomm-ui/commit/be9b0bd))

### Tests

* cover the SegmentedControl codemods ([de69228](https://github.com/qualcomm/qualcomm-ui/commit/de69228))

## 1.6.0

Dec 1st, 2026

### Features

* add table-toolbar, table-pagination, and table-title-bar codemods ([05815f0](https://github.com/qualcomm/qualcomm-ui/commit/05815f0))

### Code Refactoring

* share the named import lookup between codemods ([4995009](https://github.com/qualcomm/qualcomm-ui/commit/4995009))

### Tests

* cover the table codemods ([ed29df6](https://github.com/qualcomm/qualcomm-ui/commit/ed29df6))

### Dependency Updates

* [@qualcomm-ui/utils 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#180)

## 1.5.3

Nov 24th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#170)

## 1.5.2

Nov 23rd, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#161)

## 1.5.1

Nov 12th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#160)

## 1.5.0

Nov 11th, 2026

### Features

* add InlineIconButton codemod ([3ed7bd8](https://github.com/qualcomm/qualcomm-ui/commit/3ed7bd8))

## 1.4.1

Nov 9th, 2026

### Miscellaneous Chores

* update codemod dependency to local workspace ([8b4e69d](https://github.com/qualcomm/qualcomm-ui/commit/8b4e69d))

### Dependency Updates

* [@qualcomm-ui/utils 1.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#151)

## 1.4.0

Nov 7th, 2026

### Features

* add codemod for v2 deprecated props ([13d562f](https://github.com/qualcomm/qualcomm-ui/commit/13d562f))
* [qui-docs]: add config migration ([ba638b4](https://github.com/qualcomm/qualcomm-ui/commit/ba638b4))
* add config migration for validatePageLinks ([cc30b64](https://github.com/qualcomm/qualcomm-ui/commit/cc30b64))
* add qds v2 tokens codemod ([9ad6a62](https://github.com/qualcomm/qualcomm-ui/commit/9ad6a62))

### Code Refactoring

* improve command descriptions ([56fdb28](https://github.com/qualcomm/qualcomm-ui/commit/56fdb28))

## 1.3.0

Nov 3rd, 2026

### Features

* [qui-docs]: add fallback route file if it is missing ([5f22688](https://github.com/qualcomm/qualcomm-ui/commit/5f22688))

## 1.2.0

Nov 3rd, 2026

### Features

* [routing]: apply middleware in fallback route ([23cde68](https://github.com/qualcomm/qualcomm-ui/commit/23cde68))

### Miscellaneous Chores

* migrate codemod package ([b88c8d2](https://github.com/qualcomm/qualcomm-ui/commit/b88c8d2))

## 1.1.0

Oct 30th, 2026

### Features

- add docs-context-names codemod ([985cad4](https://github.com/qualcomm/qualcomm-ui-utils/commit/985cad4))

### Tests

- update not-found-route expected message ([dc684a3](https://github.com/qualcomm/qualcomm-ui-utils/commit/dc684a3))

### Build System

- migrate package tsconfigs to nodenext and project references ([a565528](https://github.com/qualcomm/qualcomm-ui-utils/commit/a565528))

## 1.0.0

Oct 30th, 2026

### BREAKING CHANGES

- update codemod for latest qui-docs migration ([b8733ca](https://github.com/qualcomm/qualcomm-ui-utils/commit/b8733ca))

## 0.3.0

Jul 8th, 2026

### Features

- align with updated NextGen tailwind plugin ([058174f](https://github.com/qualcomm/qualcomm-ui-utils/commit/058174f))

### Tests

- fix node.js types ([d2ea7bb](https://github.com/qualcomm/qualcomm-ui-utils/commit/d2ea7bb))

## 0.2.4

Jun 23rd, 2026

### Build System

- support TypeScript 6.0 ([fccb8c7](https://github.com/qualcomm/qualcomm-ui-utils/commit/fccb8c7))

## 0.2.3

Jun 11th, 2026

### Code Refactoring

- support NodeNext moduleResolution ([b335d31](https://github.com/qualcomm/qualcomm-ui-utils/commit/b335d31))

## 0.2.2

Jun 7th, 2026

### Miscellaneous Chores

- update vite dependencies ([901d353](https://github.com/qualcomm/qualcomm-ui-utils/commit/901d353))

## 0.2.1 (2026/01/23)

### Code Refactoring

- improve logging and error handling
- remove async from sync functions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils]

## 0.2.0 (2025/12/11)

### Features

- [codemod]: add qui-docs migration

### Bug Fixes

- [tailwind]: adjust replaced classNames

## 0.1.0

- initial experimental release with support for migrating the following legacy packages:
  - `@qui/tailwind-plugin` (limited to class strings and CSS `@apply`)
  - `@qui/react-router-utils`
