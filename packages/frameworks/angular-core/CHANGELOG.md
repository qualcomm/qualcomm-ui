# @qualcomm-ui/angular-core Changelog

## 3.9.1

Dec 29th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#181)
* [@qualcomm-ui/core 1.16.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1164)
* [@qualcomm-ui/dom 1.4.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#141)

## 3.9.0

Dec 15th, 2026

### Features

* [overflow-list]: add useOverflowList and its context ([bbf5d5d](https://github.com/qualcomm/qualcomm-ui/commit/bbf5d5d))

## 3.8.1

Dec 9th, 2026

### Bug Fixes

* [radio]: let valueChanges subscribers override the selected value ([1ba7019](https://github.com/qualcomm/qualcomm-ui/commit/1ba7019))
* [machine]: keep the selected radio checked during hydration ([d218e31](https://github.com/qualcomm/qualcomm-ui/commit/d218e31))

### Code Refactoring

* [radio]: let subclasses override the default orientation ([a370b53](https://github.com/qualcomm/qualcomm-ui/commit/a370b53))

### Miscellaneous Chores

* [segmented-control]: deprecate in favor of segment group ([c6ad561](https://github.com/qualcomm/qualcomm-ui/commit/c6ad561))
* replace the analog vitest tsconfig with the spec tsconfig ([83c1b1d](https://github.com/qualcomm/qualcomm-ui/commit/83c1b1d))

### Dependency Updates

* [@qualcomm-ui/core 1.16.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1163)
* [@qualcomm-ui/dom 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#140)

## 3.8.0

Dec 2nd, 2026

### Features

* [stepper]: add `lazyMount` and `unmountOnExit` to control when step content is rendered ([f3b46b8](https://github.com/qualcomm/qualcomm-ui/commit/f3b46b844ebfb8d070476ff61566a799d35e307a))

### Bug Fixes

* [input]: let form control rewrites win in angular inputs ([8b85ca1](https://github.com/qualcomm/qualcomm-ui/commit/8b85ca1))

### Dependency Updates

* [@qualcomm-ui/core 1.16.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1162)

## 3.7.0

Dec 1st, 2026

### Features

* [filter-panel]: add the Angular core filter panel ([72d9d2f](https://github.com/qualcomm/qualcomm-ui/commit/72d9d2f))
* [filter-set]: add the Angular filter set ([3e227b9](https://github.com/qualcomm/qualcomm-ui/commit/3e227b9))
* [radio]: add aria-label inputs to the radio group ([38fdf1b](https://github.com/qualcomm/qualcomm-ui/commit/38fdf1b))
* [tree]: add aria-label inputs to the tree root ([b3c4cb4](https://github.com/qualcomm/qualcomm-ui/commit/b3c4cb4))

### Bug Fixes

* [slider]: show thumbs when the value is bound with Angular forms ([cf7733f](https://github.com/qualcomm/qualcomm-ui/commit/cf7733f))

### Code Refactoring

* [collapsible]: add a root base without render strategy inputs ([67a9260](https://github.com/qualcomm/qualcomm-ui/commit/67a9260))

### Dependency Updates

* [@qualcomm-ui/core 1.16.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1161)
* [@qualcomm-ui/utils 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#180)
* [@qualcomm-ui/dom 1.3.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#136)

## 3.6.0

Nov 24th, 2026

### Features

* [tree]: toggle checkable leaves on activation and skip disabled descendants ([5fd93bc](https://github.com/qualcomm/qualcomm-ui/commit/5fd93bc))

### Bug Fixes

* [machine]: render boolean aria attributes as "true" and "false" ([16b5d1b](https://github.com/qualcomm/qualcomm-ui/commit/16b5d1b))

### Dependency Updates

* [@qualcomm-ui/utils 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#170)
* [@qualcomm-ui/core 1.16.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1160)
* [@qualcomm-ui/dom 1.3.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#135)

## 3.5.1

Nov 23rd, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#161)
* [@qualcomm-ui/core 1.15.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1151)
* [@qualcomm-ui/dom 1.3.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#134)

## 3.5.0

Nov 12th, 2026

### Features

* [collapsible]: add lazyMount and unmountOnExit support ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* implement JSON Viewer component ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))
* [tree]: extract reusable tree root base directives ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))

### Dependency Updates

* [@qualcomm-ui/core 1.15.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1150)
* [@qualcomm-ui/utils 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#160)
* [@qualcomm-ui/dom 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#133)

## 3.4.1

Nov 9th, 2026

### Miscellaneous Chores

* update documentation link in readme ([eecc3d8](https://github.com/qualcomm/qualcomm-ui/commit/eecc3d8))

### Dependency Updates

* [@qualcomm-ui/core 1.14.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1141)
* [@qualcomm-ui/dom 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#132)
* [@qualcomm-ui/utils 1.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#151)

## 3.4.0

Oct 20th, 2026

### Features

* [menu]: add header and footer sections ([82f7153](https://github.com/qualcomm/qualcomm-ui/commit/82f7153e530462217f73152f38cc31fb58fc867a))

### Bug Fixes

* [menu]: emit the item `(selected)` output in Angular, including with `lazyMount` and `unmountOnExit` ([91e57d8](https://github.com/qualcomm/qualcomm-ui/commit/91e57d837e9e67e6d52e3da0b28364bcaf1914f8))
* [menu]: emit `selected`/`onSelect` on checkbox and radio items ([2817557](https://github.com/qualcomm/qualcomm-ui/commit/2817557bb3fbfb120171d71ef28b87df498b6ab6))

### Code Refactoring

* [menu]: deprecate `selected`/`onSelect` on trigger items, which never emitted ([2817557](https://github.com/qualcomm/qualcomm-ui/commit/2817557bb3fbfb120171d71ef28b87df498b6ab6))

### Dependency Updates

* [@qualcomm-ui/core 1.14.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1140)
* [@qualcomm-ui/dom 1.3.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#131)

## 3.3.1

Sep 29th, 2026

### Dependency Updates

* [@qualcomm-ui/core 1.13.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1131)

## 3.3.0

Sep 2nd, 2026

### Features

* [select]: add item group support ([323ce37](https://github.com/qualcomm/qualcomm-ui/commit/323ce37))

## 3.2.0

Aug 30th, 2026

### Features

* [date-picker]: add the Angular date picker ([bee0c27](https://github.com/qualcomm/qualcomm-ui/commit/bee0c27))

### Bug Fixes

* [machine]: keep the api context view instead of rebuilding it ([3998313](https://github.com/qualcomm/qualcomm-ui/commit/3998313))
* proper positioning defaults in components and JSDoc ([cb9973e](https://github.com/qualcomm/qualcomm-ui/commit/cb9973e))
* [angular-core]: drop accessSignal falsy guard ([c099586](https://github.com/qualcomm/qualcomm-ui/commit/c099586))
* [machine]: only clear an element id when it is still the registered one ([19d0b82](https://github.com/qualcomm/qualcomm-ui/commit/19d0b82))
* [forms]: flush the pending value when a child part reports blur ([1b8fc61](https://github.com/qualcomm/qualcomm-ui/commit/1b8fc61))

### Dependency Updates

* [@qualcomm-ui/core 1.13.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1130)
* [@qualcomm-ui/utils 1.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#150)
* [@qualcomm-ui/dom 1.3.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#130)

## 3.1.0

Aug 18th, 2026

### Features

* [listbox]: add listbox core api and utilities ([e7502d6](https://github.com/qualcomm/qualcomm-ui/commit/e7502d6))

### Dependency Updates

* [@qualcomm-ui/core 1.12.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1120)
* [@qualcomm-ui/dom 1.2.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#120)
* [@qualcomm-ui/utils 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#140)

## 3.0.0

Aug 16th, 2026

### BREAKING CHANGES

- migrate to TS 6.0, update lucide-angular to @lucide/angular ([fb20318](https://github.com/qualcomm/qualcomm-ui/commit/fb20318))

### Code Refactoring

- [types]: support TS 6.0 ([4ed7651](https://github.com/qualcomm/qualcomm-ui/commit/4ed7651))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#133)
- [@qualcomm-ui/core 1.11.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1118)
- [@qualcomm-ui/dom 1.1.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#116)

## 2.4.8

Aug 6th, 2026

### Bug Fixes

- [track-bindings]: handle spaces in class property ([46baae6](https://github.com/qualcomm/qualcomm-ui/commit/46baae6))

## 2.4.7

Jul 28th, 2026

### Dependency Updates

- [@qualcomm-ui/core 1.11.7](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1117)

## 2.4.6

Jul 1st, 2026

### Dependency Updates

- [@qualcomm-ui/dom 1.1.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#115)
- [@qualcomm-ui/core 1.11.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1116)

## 2.4.5

Jun 10th, 2026

### Styles

- apply lint updates ([2e1d59d](https://github.com/qualcomm/qualcomm-ui/commit/2e1d59d))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#132)
- [@qualcomm-ui/dom 1.1.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/dom/CHANGELOG.md#114)
- [@qualcomm-ui/core 1.11.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1115)

## 2.4.4

Jun 5th, 2026

### Dependency Updates

- [@qualcomm-ui/core 1.11.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1114)

## 2.4.3

Jun 3rd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]

## 2.4.2

Jun 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 2.4.1

May 29th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 2.4.0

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

### Bug Fixes

- [angular-core/use-id]: hash collision ([dd06a6e](https://github.com/qualcomm/qualcomm-ui/commit/dd06a6e))

### Miscellaneous Chores

- update pnpm and test dependencies ([b175d6a](https://github.com/qualcomm/qualcomm-ui/commit/b175d6a))
- **deps:** update dependencies [@qualcomm-ui/core]

## 2.3.0

May 14th, 2026

### Features

- [file-upload]: add framework core bindings ([fcec116](https://github.com/qualcomm/qualcomm-ui/commit/fcec116))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 2.2.2

May 7th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 2.2.1

May 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 2.2.0

May 1st, 2026

### Features

- [angular/menu]: add item-description + checkbox/radio item-control directives ([94a59a2](https://github.com/qualcomm/qualcomm-ui/commit/94a59a2))

### Bug Fixes

- [angular-core/popover]: make defaultOpen a boolean attribute ([e7d7d22](https://github.com/qualcomm/qualcomm-ui/commit/e7d7d22))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 2.1.3

Apr 29th, 2026

### Bug Fixes

- [menu]: support disabled state for all item variants ([a55faf1](https://github.com/qualcomm/qualcomm-ui/commit/a55faf1))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 2.1.2

Apr 19th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/dom, @qualcomm-ui/core]

## 2.1.1

Apr 19th, 2026

### Miscellaneous Chores

- upgrade prettier and eslint dependenies, fix resulting formatting issues ([332185a](https://github.com/qualcomm/qualcomm-ui/commit/332185a))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 2.1.0

Apr 7th, 2026

### Features

- [stepper]: add angular stepper component ([16856bf](https://github.com/qualcomm/qualcomm-ui/commit/16856bf))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 2.0.4

Apr 2nd, 2026

### Miscellaneous Chores

- upgrade to vite v8 and bump dependencies ([18596c5](https://github.com/qualcomm/qualcomm-ui/commit/18596c5))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 2.0.3

Mar 25th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom]

## 2.0.2

Mar 20th, 2026

### Bug Fixes

- [side-nav]: add missing tree bindings for accessibility ([1039fef](https://github.com/qualcomm/qualcomm-ui/commit/1039fef))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 2.0.1

Mar 12th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 2.0.0

Mar 10th, 2026

### BREAKING CHANGES

- [angular-core]: bump peer dependency minimums for angular to >=21.2 and update typescript/lucide ranges ([f28d14c](https://github.com/qualcomm/qualcomm-ui/commit/f28d14c))

### Code Refactoring

- [angular-core]: remove @testing-library/angular from tsconfig types and add test utils path ([710816d](https://github.com/qualcomm/qualcomm-ui/commit/710816d))

### Tests

- [angular-core]: add spec for accessSignal utility ([a8219c3](https://github.com/qualcomm/qualcomm-ui/commit/a8219c3))

### Miscellaneous Chores

- [angular-core]: upgrade @testing-library/angular to v19 and remove unused test deps ([8e0bf63](https://github.com/qualcomm/qualcomm-ui/commit/8e0bf63))
- **deps:** update dependencies [@qualcomm-ui/core]

## 1.6.0

Feb 24th, 2026

### Features

- progress[-bar] disabled

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.5.0

Jan 30th, 2026

### Features

- [radio]: hint at item level

### Bug Fixes

- [radio]: group hint + CSS fixes
- [switch]: hint text
- [checkbox]: hint text

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.4.2

Jan 23rd, 2026

### Code Refactoring

- replace Function type usage
- remove async from sync functions
- [types]: use accurate function types

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/dom, @qualcomm-ui/utils]

## 1.4.1

Dec 24th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.4.0

Dec 11th, 2025

### Features

- [text-area]: add component

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.3.3

Dec 10th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils, @qualcomm-ui/dom]

## 1.3.2

Dec 5th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.3.1

Dec 4th, 2025

### Miscellaneous Chores

- [peer-dependencies]: loosen `@angular/*` version range restrictions

## 1.3.0

Dec 3rd, 2025

### Features

- [side-nav]: add side-nav component

## 1.2.0

Dec 1st, 2025

### Features

- [tree]: add core tree directives

### Bug Fixes

- [merge-props]: loosen merged className type for union compatibility

### Code Refactoring

- [merge-props]: use shared implementation from utils package
- [core-tooltip]: loosen member variable access modifiers

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils, @qualcomm-ui/core, @qualcomm-ui/dom]

## 1.1.1

Dec 1st, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.1.0

Nov 30th, 2025

### Features

- wire highlightMatchingText in angular combobox

## 1.0.6

Nov 25th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.5

Nov 18th, 2025

### Miscellaneous Chores

- [pagination]: use updated qds api
- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.4

Nov 17th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/dom, @qualcomm-ui/core]

## 1.0.3

Nov 15th, 2025

### Build System

- use fesm format

## 1.0.2

Nov 14th, 2025

### Bug Fixes

- document getRootNode for SSR machine actions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/dom]

## 1.0.1

Nov 13th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/qds-core]
