# @qualcomm-ui/react-core Changelog

## 1.13.2

Dec 29th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#181)
* [@qualcomm-ui/core 1.16.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1164)
* [@qualcomm-ui/dom 1.4.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#141)

## 1.13.1

Dec 9th, 2026

### Miscellaneous Chores

* [segmented-control]: deprecate in favor of segment group ([c6ad561](https://github.com/qualcomm/qualcomm-ui/commit/c6ad561))
* keep namespace exports tree-shakable in library builds ([663cfb7](https://github.com/qualcomm/qualcomm-ui/commit/663cfb7))

### Dependency Updates

* [@qualcomm-ui/core 1.16.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1163)
* [@qualcomm-ui/dom 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#140)

## 1.13.0

Dec 2nd, 2026

### Features

* [stepper]: add `lazyMount` and `unmountOnExit` to control when step content is rendered ([f3b46b8](https://github.com/qualcomm/qualcomm-ui/commit/f3b46b844ebfb8d070476ff61566a799d35e307a))

### Miscellaneous Chores

* [deps]: use catalog for vitest-browser-react, update vitest ([73381b9](https://github.com/qualcomm/qualcomm-ui/commit/73381b9))

### Dependency Updates

* [@qualcomm-ui/core 1.16.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1162)

## 1.12.1

Dec 1st, 2026

### Bug Fixes

* [use-filter]: keep the same filter across renders when the options are passed inline ([57327eb](https://github.com/qualcomm/qualcomm-ui/commit/57327ebf6d17c000bf9e300d120d3e3fb3fc74ca))

### Dependency Updates

* [@qualcomm-ui/core 1.16.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1161)
* [@qualcomm-ui/utils 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#180)
* [@qualcomm-ui/dom 1.3.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#136)

## 1.12.0

Nov 24th, 2026

### Features

* [filter-set]: add the filter set ([e69f780](https://github.com/qualcomm/qualcomm-ui/commit/e69f780))
* [overflow-list]: add OverflowList ([cfcd585](https://github.com/qualcomm/qualcomm-ui/commit/cfcd585))
* [tree]: toggle checkable leaves on activation and skip disabled descendants ([5fd93bc](https://github.com/qualcomm/qualcomm-ui/commit/5fd93bc))
* [filter-panel]: add the filter panel ([3c67889](https://github.com/qualcomm/qualcomm-ui/commit/3c67889))

### Dependency Updates

* [@qualcomm-ui/utils 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#170)
* [@qualcomm-ui/core 1.16.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1160)
* [@qualcomm-ui/dom 1.3.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#135)

## 1.11.1

Nov 23rd, 2026

### Bug Fixes

* [presence]: allow dismissing lazily mounted content on first open ([a1d752d](https://github.com/qualcomm/qualcomm-ui/commit/a1d752d))

### Dependency Updates

* [@qualcomm-ui/utils 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#161)
* [@qualcomm-ui/core 1.15.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1151)
* [@qualcomm-ui/dom 1.3.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#134)

## 1.11.0

Nov 12th, 2026

### Features

* [collapsible]: add lazyMount and unmountOnExit support ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* implement JSON Viewer component ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))

### Dependency Updates

* [@qualcomm-ui/core 1.15.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1150)
* [@qualcomm-ui/utils 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#160)
* [@qualcomm-ui/dom 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#133)

## 1.10.1

Nov 9th, 2026

### Miscellaneous Chores

* update documentation link in readme ([eecc3d8](https://github.com/qualcomm/qualcomm-ui/commit/eecc3d8))

### Dependency Updates

* [@qualcomm-ui/core 1.14.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1141)
* [@qualcomm-ui/dom 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#132)
* [@qualcomm-ui/utils 1.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#151)

## 1.10.0

Oct 20th, 2026

### Features

* add image-viewer component ([0cf432e](https://github.com/qualcomm/qualcomm-ui/commit/0cf432e))
* [menu]: add header and footer sections ([82f7153](https://github.com/qualcomm/qualcomm-ui/commit/82f7153e530462217f73152f38cc31fb58fc867a))

### Bug Fixes

* [menu]: emit `selected`/`onSelect` on checkbox and radio items ([2817557](https://github.com/qualcomm/qualcomm-ui/commit/2817557bb3fbfb120171d71ef28b87df498b6ab6))

### Code Refactoring

* [image-viewer]: use popup approach for interactive image ([49b09e3](https://github.com/qualcomm/qualcomm-ui/commit/49b09e3))

### Dependency Updates

* [@qualcomm-ui/core 1.14.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1140)
* [@qualcomm-ui/dom 1.3.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#131)

## 1.9.1

Sep 29th, 2026

### Dependency Updates

* [@qualcomm-ui/core 1.13.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1131)

## 1.9.0

Sep 2nd, 2026

### Features

* [select]: add item group components ([58451e8](https://github.com/qualcomm/qualcomm-ui/commit/58451e8))

## 1.8.0

Aug 31st, 2026

### Features

* migrate build from babel to vite react-compiler ([1b2b8f9](https://github.com/qualcomm/qualcomm-ui/commit/1b2b8f9))

## 1.7.0

Aug 30th, 2026

### Features

* [date-picker]: add the React date picker ([326b218](https://github.com/qualcomm/qualcomm-ui/commit/326b218))

### Bug Fixes

* [machine]: only clear an element id when it is still the registered one ([19d0b82](https://github.com/qualcomm/qualcomm-ui/commit/19d0b82))

### Dependency Updates

* [@qualcomm-ui/core 1.13.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1130)
* [@qualcomm-ui/utils 1.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#150)
* [@qualcomm-ui/dom 1.3.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#130)

## 1.6.1

Aug 20th, 2026

### Bug Fixes

* [build]: adjust "use client" banner ([c4c648a](https://github.com/qualcomm/qualcomm-ui/commit/c4c648a))

## 1.6.0

Aug 18th, 2026

### Features

* [listbox]: add listbox core api and utilities ([e7502d6](https://github.com/qualcomm/qualcomm-ui/commit/e7502d6))

### Documentation

* [listbox]: document component usage ([200dad7](https://github.com/qualcomm/qualcomm-ui/commit/200dad7))

### Dependency Updates

* [@qualcomm-ui/core 1.12.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1120)
* [@qualcomm-ui/dom 1.2.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#120)
* [@qualcomm-ui/utils 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#140)

## 1.5.10

Aug 16th, 2026

### Code Refactoring

- [types]: support TS 6.0 ([4ed7651](https://github.com/qualcomm/qualcomm-ui/commit/4ed7651))

### Miscellaneous Chores

- [types]: support TS 6.0 ([cb71a86](https://github.com/qualcomm/qualcomm-ui/commit/cb71a86))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#133)
- [@qualcomm-ui/core 1.11.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1118)
- [@qualcomm-ui/dom 1.1.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#116)

## 1.5.9

Jul 28th, 2026

### Dependency Updates

- [@qualcomm-ui/core 1.11.7](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1117)

## 1.5.8

Jul 1st, 2026

### Dependency Updates

- [@qualcomm-ui/dom 1.1.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#115)
- [@qualcomm-ui/core 1.11.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1116)

## 1.5.7

Jun 10th, 2026

### Code Refactoring

- support nodenext resolution ([067b4de](https://github.com/qualcomm/qualcomm-ui/commit/067b4de))

### Styles

- apply lint updates ([9fec50d](https://github.com/qualcomm/qualcomm-ui/commit/9fec50d))

### Miscellaneous Chores

- lint ([996b90a](https://github.com/qualcomm/qualcomm-ui/commit/996b90a))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#132)
- [@qualcomm-ui/dom 1.1.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#114)
- [@qualcomm-ui/core 1.11.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1115)

## 1.5.6

Jun 5th, 2026

### Bug Fixes

- [useSegmentedControlItem]: add explicit return type ([0318e9d](https://github.com/qualcomm/qualcomm-ui/commit/0318e9d))

## 1.5.5

Jun 5th, 2026

### Dependency Updates

- [@qualcomm-ui/core 1.11.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1114)

## 1.5.4

Jun 3rd, 2026

### Miscellaneous Chores

- clean up dependencies and remove legacy build scripts ([961e1bb](https://github.com/qualcomm/qualcomm-ui/commit/961e1bb))
- migrate to vite for library bundling ([2216473](https://github.com/qualcomm/qualcomm-ui/commit/2216473))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]

## 1.5.3

Jun 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.5.2

May 29th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.5.1

May 22nd, 2026

### Miscellaneous Chores

- update pnpm and test dependencies ([b175d6a](https://github.com/qualcomm/qualcomm-ui/commit/b175d6a))
- **deps:** update dependencies [@qualcomm-ui/core]

## 1.5.0

May 14th, 2026

### Features

- [file-upload]: add shared file upload primitives ([c6f26f5](https://github.com/qualcomm/qualcomm-ui/commit/c6f26f5))
- [file-upload]: add framework core bindings ([fcec116](https://github.com/qualcomm/qualcomm-ui/commit/fcec116))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.4.7

May 7th, 2026

### Miscellaneous Chores

- [deps]: allow lucide-react v1 ([510b95c](https://github.com/qualcomm/qualcomm-ui/commit/510b95c))
- **deps:** update dependencies [@qualcomm-ui/core]

## 1.4.6

May 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.4.5

May 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.4.4

Apr 29th, 2026

### Bug Fixes

- [menu]: support disabled state for all item variants ([a55faf1](https://github.com/qualcomm/qualcomm-ui/commit/a55faf1))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.4.3

Apr 23rd, 2026

### Code Refactoring

- [react-core]: export UseControlledState interface ([1596b17](https://github.com/qualcomm/qualcomm-ui/commit/1596b17))

## 1.4.2

Apr 19th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/dom, @qualcomm-ui/core]

## 1.4.1

Apr 19th, 2026

### Code Refactoring

- [fieldset]: update anatomy attributes ([69bfdd5](https://github.com/qualcomm/qualcomm-ui/commit/69bfdd5))
- [field]: update anatomy attributes ([0d8ebc0](https://github.com/qualcomm/qualcomm-ui/commit/0d8ebc0))

### Miscellaneous Chores

- upgrade prettier and eslint dependenies, fix resulting formatting issues ([332185a](https://github.com/qualcomm/qualcomm-ui/commit/332185a))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.4.0

Apr 7th, 2026

### Features

- [stepper]: add react stepper component ([6a686b3](https://github.com/qualcomm/qualcomm-ui/commit/6a686b3))

### Bug Fixes

- [system]: allow child props to override parent in bindingRenderProp ([5884324](https://github.com/qualcomm/qualcomm-ui/commit/5884324))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.3.5

Apr 2nd, 2026

### Miscellaneous Chores

- upgrade to vite v8 and bump dependencies ([18596c5](https://github.com/qualcomm/qualcomm-ui/commit/18596c5))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.3.4

Mar 25th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom]

## 1.3.3

Mar 20th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.3.2

Mar 12th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.3.1

Mar 10th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.3.0

Feb 27th, 2026

### Features

- [react-core]: add useNoMemo compat utility for react compiler opt-out ([d281c23](https://github.com/qualcomm/qualcomm-ui/commit/d281c23))

## 1.2.1

Feb 24th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.2.0

Jan 30th, 2026

### Features

- [radio]: hint at item level

### Bug Fixes

- [radio]: group hint + CSS fixes
- [switch]: hint text
- [checkbox]: hint text

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.1.3

Jan 23rd, 2026

### Code Refactoring

- improve logging and error handling
- remove async from sync functions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]

## 1.1.2

Jan 19th, 2026

### Bug Fixes

- [dependencies]: bump peer of lucide-react to fix filter/funnel import

## 1.1.1

Dec 24th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.1.0

Dec 11th, 2025

### Features

- [text-area]: add component

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.12

Dec 10th, 2025

### Bug Fixes

- [checkbox-control]: loosen data attribute prop restrictions
- [text-input-input]: loosen data attribute prop restrictions
- [core-select-control]: loosen data attribute prop restrictions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.0.11

Dec 5th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.10

Dec 1st, 2025

### Documentation

- [tree]: move JSDoc comment @default docs to react module

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils, @qualcomm-ui/core, @qualcomm-ui/dom]

## 1.0.9

Dec 1st, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.8

Nov 25th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.7

Nov 18th, 2025

### Bug Fixes

- [build]: add "use client"; banner

### Build System

- do not minify identifiers

### Miscellaneous Chores

- omit unused peerDependencies

## 1.0.6

Nov 18th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.5

Nov 17th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/dom, @qualcomm-ui/core]

## 1.0.4

Nov 14th, 2025

### Miscellaneous Chores

- remove unused use-clickable hook
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]

## 1.0.3

Nov 13th, 2025

### Bug Fixes

- add stub ts files for npm ts badge

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]

## 1.0.2

Nov 12th, 2025

### Bug Fixes

- react readme url

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]

## 1.0.1

Nov 12th, 2025

### Miscellaneous Chores

- add missing package licenses
- add per-package readmes
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]
