# @qualcomm-ui/qds-core Changelog

## 2.5.0

Dec 29th, 2026

### Features

* [tokens]: add `--color-text-support-warning`, `--color-utility-scrim-subtle`, and `--color-border-neutral-04`/`-05`; drop the stray `--color-scrim-scrim` left over from a deleted Figma variable ([a6603dd](https://github.com/qualcomm/qualcomm-ui/commit/a6603dd30341d2b1b22d2d2ef356dd72a46c58a4))

### Bug Fixes

* [dialog]: use the scrim design token for the dialog and drawer backdrop ([f64c8ad](https://github.com/qualcomm/qualcomm-ui/commit/f64c8ad3301b0951b6483a33c93afeb03b63faef))

### Dependency Updates

* [@qualcomm-ui/utils 1.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#181)
* [@qualcomm-ui/core 1.16.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1164)

## 2.4.1

Dec 15th, 2026

### Bug Fixes

* [segment-group]: keep the disabled style on a checked item while it is pressed ([8ea2a6b](https://github.com/qualcomm/qualcomm-ui/commit/8ea2a6b8238a581b64ed722776a3c87547b6c4c1))

## 2.4.0

Dec 9th, 2026

### Features

* [segment-group]: add segment group component ([ac9bc19](https://github.com/qualcomm/qualcomm-ui/commit/ac9bc19))
* [skeleton]: add skeleton component ([9407ea0](https://github.com/qualcomm/qualcomm-ui/commit/9407ea0))

### Miscellaneous Chores

* [segmented-control]: deprecate in favor of segment group ([c6ad561](https://github.com/qualcomm/qualcomm-ui/commit/c6ad561))

### Dependency Updates

* [@qualcomm-ui/core 1.16.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1163)

## 2.3.1

Dec 2nd, 2026

### Dependency Updates

* [@qualcomm-ui/core 1.16.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1162)

## 2.3.0

Dec 1st, 2026

### Features

* [table-pagination]: add TablePagination, deprecate Table.Pagination ([c8ed34b](https://github.com/qualcomm/qualcomm-ui/commit/c8ed34b))
* [table-toolbar]: size inputs in the toolbar to the table ([f83bfdd](https://github.com/qualcomm/qualcomm-ui/commit/f83bfdd))
* [table-title-bar]: add TableTitleBar and deprecate Table.TitleBar ([64ee3b2](https://github.com/qualcomm/qualcomm-ui/commit/64ee3b2))
* [input]: let surrounding components set the input size ([8c2b595](https://github.com/qualcomm/qualcomm-ui/commit/8c2b595))

### Bug Fixes

* [table-filters]: use a fixed size for filter bar controls ([76692bf](https://github.com/qualcomm/qualcomm-ui/commit/76692bf))
* [combobox]: show the focus ring while the input has focus and the list is closed ([c6e2e5e](https://github.com/qualcomm/qualcomm-ui/commit/c6e2e5ed425ce0bf0656254dfd8104ac4078f22d))
* [combobox]: frame the virtual list scroll container so its bottom border and scrollbar stay inside the frame ([54fd2ed](https://github.com/qualcomm/qualcomm-ui/commit/54fd2ed86e21ab0f90c31b0aff9cfba768630e9b))
* [combobox]: keep virtual list rows on screen while dragging the scrollbar or scrolling fast, instead of showing a blank list ([6213bb2](https://github.com/qualcomm/qualcomm-ui/commit/6213bb2158ec776eebcd6b7f78634e04a61e7123))
* [table]: reduce toolbar and pagination padding ([b3199fd](https://github.com/qualcomm/qualcomm-ui/commit/b3199fd))

### Documentation

* [table]: correct the version of released deprecations ([8d1fe0d](https://github.com/qualcomm/qualcomm-ui/commit/8d1fe0d))

### Dependency Updates

* [@qualcomm-ui/core 1.16.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1161)
* [@qualcomm-ui/utils 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#180)

## 2.2.0

Nov 24th, 2026

### Features

* [table]: add toolbar, filter bar, and placeholder bindings and styles ([0b468f2](https://github.com/qualcomm/qualcomm-ui/commit/0b468f2))
* [tree]: update indentation, focus ring, and checkbox hover styles ([54f05f1](https://github.com/qualcomm/qualcomm-ui/commit/54f05f1))
* [filters]: add filter controls ([a93202e](https://github.com/qualcomm/qualcomm-ui/commit/a93202e))
* [filter-panel]: add the filter panel ([3c67889](https://github.com/qualcomm/qualcomm-ui/commit/3c67889))

### Bug Fixes

* [checkbox]: apply the hover border color to hovered controls ([547a163](https://github.com/qualcomm/qualcomm-ui/commit/547a163))

### Dependency Updates

* [@qualcomm-ui/utils 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#170)
* [@qualcomm-ui/core 1.16.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1160)

## 2.1.2

Nov 23rd, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#161)
* [@qualcomm-ui/core 1.15.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1151)

## 2.1.1

Nov 13th, 2026

### Code Refactoring

* [animations]: add qui prefix to keyframes ([94bf8c5](https://github.com/qualcomm/qualcomm-ui/commit/94bf8c5))

## 2.1.0

Nov 12th, 2026

### Features

* implement JSON Viewer component ([82004ca](https://github.com/qualcomm/qualcomm-ui/commit/82004ca))

### Dependency Updates

* [@qualcomm-ui/core 1.15.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1150)
* [@qualcomm-ui/utils 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#160)

## 2.0.2

Nov 11th, 2026

### Bug Fixes

* [combobox]: add divider between clear trigger and indicators ([f09284d](https://github.com/qualcomm/qualcomm-ui/commit/f09284d))

### Documentation

* [inline-icon-button]: add deprecation comment ([a43eb07](https://github.com/qualcomm/qualcomm-ui/commit/a43eb07))

## 2.0.1

Nov 9th, 2026

### Miscellaneous Chores

* update documentation link in readme ([eecc3d8](https://github.com/qualcomm/qualcomm-ui/commit/eecc3d8))

### Dependency Updates

* [@qualcomm-ui/core 1.14.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1141)
* [@qualcomm-ui/utils 1.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#151)

## 2.0.0

Nov 7th, 2026

### BREAKING CHANGES

* [design-tokens]: apply new measurement scales from qds ([93310a9](https://github.com/qualcomm/qualcomm-ui/commit/93310a9))
* [design-tokens]: apply new measurement scales from qds ([93310a9](https://github.com/qualcomm/qualcomm-ui/commit/93310a9))

### Features

* [breadcrumbs]: rename the `primary` emphasis to `brand`, `primary` is deprecated ([c38b8b4](https://github.com/qualcomm/qualcomm-ui/commit/c38b8b4))
* [tag]: align emphasis with QDS v2 ([72b5955](https://github.com/qualcomm/qualcomm-ui/commit/72b5955))
* [design-tokens]: migrate to qds v2 ([3968a0a](https://github.com/qualcomm/qualcomm-ui/commit/3968a0a))
* [progress]: rename primary emphasis to brand ([9673b56](https://github.com/qualcomm/qualcomm-ui/commit/9673b56))
* [progress]: rename the `primary` emphasis to `brand`, `primary` is deprecated ([9673b56](https://github.com/qualcomm/qualcomm-ui/commit/9673b56))
* [progress-ring]: rename the `primary` emphasis to `brand`, `primary` is deprecated ([9673b56](https://github.com/qualcomm/qualcomm-ui/commit/9673b56))
* [segmented-control]: add the `emphasis` prop with `brand` and `neutral` values, `variant` and the `primary` value are deprecated ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [design-tokens]: migrate to qds v2 ([3968a0a](https://github.com/qualcomm/qualcomm-ui/commit/3968a0a))
* [slider]: add the `emphasis` prop with `brand` and `neutral` values, `variant` and the `primary` value are deprecated ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [slider,segmented-control]: deprecate variant in favor of emphasis ([4c5a341](https://github.com/qualcomm/qualcomm-ui/commit/4c5a341))
* [tag]: add the `neutral-outline-brand` emphasis, which looks like `neutral-outline` except when selected ([72b5955](https://github.com/qualcomm/qualcomm-ui/commit/72b5955))
* [tag]: rename the `outline-brand` and `outline-neutral` emphasis to `brand-outline` and `neutral-outline`, the old values are deprecated ([72b5955](https://github.com/qualcomm/qualcomm-ui/commit/72b5955))
* [tag]: add the `info`, `success`, `warning`, and `danger` emphasis ([72b5955](https://github.com/qualcomm/qualcomm-ui/commit/72b5955))
* [breadcrumbs]: rename primary emphasis to brand ([c38b8b4](https://github.com/qualcomm/qualcomm-ui/commit/c38b8b4))

## 1.39.0

Oct 20th, 2026

### Features

* [button]: add badge support ([b3385cb](https://github.com/qualcomm/qualcomm-ui/commit/b3385cb06583c92c8d914ae64e0d95223d6d93bc))
* [button]: support contextual default props ([4ac73a8](https://github.com/qualcomm/qualcomm-ui/commit/4ac73a8d0731d9d5bece2353c04bbd84b4eed45a))
* [icon]: warn on invalid icon size ([f825d95](https://github.com/qualcomm/qualcomm-ui/commit/f825d95a5a0e91240df523856aeed5d68dbd7605))
* [menu]: add header and footer sections ([82f7153](https://github.com/qualcomm/qualcomm-ui/commit/82f7153e530462217f73152f38cc31fb58fc867a))
* [badge]: add xs number badge size ([b3385cb](https://github.com/qualcomm/qualcomm-ui/commit/b3385cb06583c92c8d914ae64e0d95223d6d93bc))
* add image-viewer api and styles ([71ca7f7](https://github.com/qualcomm/qualcomm-ui/commit/71ca7f7))

### Bug Fixes

* [badge]: apply the icon badge size scale to its icon ([a8d87d5](https://github.com/qualcomm/qualcomm-ui/commit/a8d87d5e8447c8d59a8753be933af58ff8e20d22))

### Code Refactoring

* [image-viewer]: use popup approach for interactive image ([49b09e3](https://github.com/qualcomm/qualcomm-ui/commit/49b09e3))

### Dependency Updates

* [@qualcomm-ui/core 1.14.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1140)

## 1.38.2

Sep 29th, 2026

### Bug Fixes

* [split-button]: minor border CSS issues ([15d8ddc](https://github.com/qualcomm/qualcomm-ui/commit/15d8ddc1af44418e412a909ca7aa18e8def43a92))
* [stepper]: active step hover ([8f69d2e](https://github.com/qualcomm/qualcomm-ui/commit/8f69d2e132691e7baf28fd176c44554d2da1cbd2))
* [tag]: truncate long labels with an ellipsis ([55ff3ad](https://github.com/qualcomm/qualcomm-ui/commit/55ff3ad8bab7c236cfee7116bca9146c3e4bdb6e))
* [tokens]: bypass `color/css` transform to keep hex color values + zero-value dimension tokens read `0px` instead of `0` ([87b01ad](https://github.com/qualcomm/qualcomm-ui/commit/87b01ad4cc2bb4b37765c7ab9d9fcf1861024c95))

### Code Refactoring

* [button]: rename `white/black-persistent` emphasis to `persistent-white/black`, old values deprecated ([3d5e93e](https://github.com/qualcomm/qualcomm-ui/commit/3d5e93ee378b774242f4559ba85ef3ac6a554399))

### Dependency Updates

* [@qualcomm-ui/core 1.13.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1131)

## 1.38.1

Sep 25th, 2026

### Bug Fixes

* [table]: cell vertical alignment in firefox ([07b38dc](https://github.com/qualcomm/qualcomm-ui/commit/07b38dc))

## 1.38.0

Sep 2nd, 2026

### Features

* [combobox/select]: add ItemGroup and ItemGroupLabel styles and api ([e77b0c1](https://github.com/qualcomm/qualcomm-ui/commit/e77b0c1))

## 1.37.0

Aug 30th, 2026

### Features

* [date-picker]: add design system styles and api bindings ([510fe9d](https://github.com/qualcomm/qualcomm-ui/commit/510fe9d))
* [tag]: allow customizing the dismiss button label ([b86bf8e](https://github.com/qualcomm/qualcomm-ui/commit/b86bf8e))

### Dependency Updates

* [@qualcomm-ui/core 1.13.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1130)
* [@qualcomm-ui/utils 1.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#150)

## 1.36.0

Aug 18th, 2026

### Features

* [list-item]: add simple and compound components ([d60852c](https://github.com/qualcomm/qualcomm-ui/commit/d60852c))
* [radio]: add checkbox-style controls ([f87748f](https://github.com/qualcomm/qualcomm-ui/commit/f87748f))
* [listbox]: add styled react components ([03b1f06](https://github.com/qualcomm/qualcomm-ui/commit/03b1f06))
* [progress/progress-ring]: add shimmer effect ([b5ad06c](https://github.com/qualcomm/qualcomm-ui/commit/b5ad06c))

### Bug Fixes

* [radio]: preserve focus ring during arrow navigation ([7e5cf48](https://github.com/qualcomm/qualcomm-ui/commit/7e5cf48))

### Code Refactoring

* [progress/progress-ring]: consolidate `--percent` & `--progress` ([3d5e2e5](https://github.com/qualcomm/qualcomm-ui/commit/3d5e2e5))

### Dependency Updates

* [@qualcomm-ui/core 1.12.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1120)
* [@qualcomm-ui/utils 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#140)

## 1.35.1

Aug 16th, 2026

### Dependency Updates

- [@qualcomm-ui/utils 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#133)
- [@qualcomm-ui/core 1.11.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1118)

## 1.35.0

Aug 11th, 2026

### Features

- [tokens]: sync latest Figma values ([e2b85b6](https://github.com/qualcomm/qualcomm-ui/commit/e2b85b6))

## 1.34.0

Aug 6th, 2026

### Features

- [dialog]: add iconSize to api ([0d0e79b](https://github.com/qualcomm/qualcomm-ui/commit/0d0e79b))
- [icon-button]: expose size in api ([dd6fc8e](https://github.com/qualcomm/qualcomm-ui/commit/dd6fc8e))
- [icon-badge]: expose size in api ([11ba5f9](https://github.com/qualcomm/qualcomm-ui/commit/11ba5f9))

### Bug Fixes

- [inline-notification]: adjust end padding with action and close button ([7ce7d49](https://github.com/qualcomm/qualcomm-ui/commit/7ce7d49))

## 1.33.2

Jul 28th, 2026

### Styles

- [tabs]: use secondary text color for inactive line tab variant ([7d01476](https://github.com/qualcomm/qualcomm-ui/commit/7d01476))

### Dependency Updates

- [@qualcomm-ui/core 1.11.7](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1117)

## 1.33.1

Jul 27th, 2026

### Styles

- [tabs]: reveal contained tab dismiss buttons on hover ([6a01d50](https://github.com/qualcomm/qualcomm-ui/commit/6a01d50))
- [tabs]: add line tab bottom border ([4f6caef](https://github.com/qualcomm/qualcomm-ui/commit/4f6caef))

## 1.33.0

Jul 23rd, 2026

### Features

- update design tokens and add dragonfly theme ([9913cf8](https://github.com/qualcomm/qualcomm-ui/commit/9913cf8))

## 1.32.0

Jul 16th, 2026

### Features

- [side-nav]: add size variants and adjust item padding ([093ab43](https://github.com/qualcomm/qualcomm-ui/commit/093ab43))
- [tokens]: add compact small body typography ([2050eb3](https://github.com/qualcomm/qualcomm-ui/commit/2050eb3))

### Bug Fixes

- [tree]: trim node text box to cap height ([ea51430](https://github.com/qualcomm/qualcomm-ui/commit/ea51430))

### Styles

- [drawer]: improve background contrast in dark mode ([c58c00c](https://github.com/qualcomm/qualcomm-ui/commit/c58c00c))

## 1.31.0

Jul 13th, 2026

### Features

- [tokens]: build and export design token data with comments ([31708c9](https://github.com/qualcomm/qualcomm-ui/commit/31708c9))

### Styles

- update design tokens ([a56caa6](https://github.com/qualcomm/qualcomm-ui/commit/a56caa6))

### Build System

- omit token comments from CSS output ([68c2602](https://github.com/qualcomm/qualcomm-ui/commit/68c2602))

## 1.30.4

Jul 10th, 2026

### Bug Fixes

- [combobox/select]: allow mouse wheel scrolling in virtual content ([4166c7d](https://github.com/qualcomm/qualcomm-ui/commit/4166c7d))
- [tooltip]: account for layer stacking in z-index computation ([532e2e4](https://github.com/qualcomm/qualcomm-ui/commit/532e2e4))

## 1.30.3

Jul 7th, 2026

### Bug Fixes

- [select]: use updated label size from figma ([277ee34](https://github.com/qualcomm/qualcomm-ui/commit/277ee34))

## 1.30.2

Jul 2nd, 2026

### Bug Fixes

- [button]: icon sizes ([e0994ba](https://github.com/qualcomm/qualcomm-ui/commit/e0994ba))

## 1.30.1

Jul 1st, 2026

### Bug Fixes

- nested overlay z-index and unit selector position ([7d800e7](https://github.com/qualcomm/qualcomm-ui/commit/7d800e7))

### Dependency Updates

- [@qualcomm-ui/core 1.11.6](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1116)

## 1.30.0

Jun 29th, 2026

### Features

- [tag]: support anchor navigation with active and disabled states ([841b3b6](https://github.com/qualcomm/qualcomm-ui/commit/841b3b6))
- [tag]: add xl size ([0e185b7](https://github.com/qualcomm/qualcomm-ui/commit/0e185b7))

## 1.29.3

Jun 10th, 2026

### Code Refactoring

- support nodenext resolution ([42b9222](https://github.com/qualcomm/qualcomm-ui/commit/42b9222))

### Styles

- apply lint updates ([52b5982](https://github.com/qualcomm/qualcomm-ui/commit/52b5982))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#132)
- [@qualcomm-ui/core 1.11.5](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1115)

## 1.29.2

Jun 5th, 2026

### Dependency Updates

- [@qualcomm-ui/core 1.11.4](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/core/CHANGELOG.md#1114)

## 1.29.1

Jun 4th, 2026

### Bug Fixes

- [styles]: sort global styles last for specificity ([a24c9dc](https://github.com/qualcomm/qualcomm-ui/commit/a24c9dc))

## 1.29.0

Jun 4th, 2026

### Features

- [tag]: support controlled selected state ([f2b0d0c](https://github.com/qualcomm/qualcomm-ui/commit/f2b0d0c))
- [menu]: add split button ([527d33e](https://github.com/qualcomm/qualcomm-ui/commit/527d33e))
- [tag]: add aria-pressed to selectable tag ([81a24a3](https://github.com/qualcomm/qualcomm-ui/commit/81a24a3))

### Bug Fixes

- [tag]: correct icon sizing for nested icons ([d1618e5](https://github.com/qualcomm/qualcomm-ui/commit/d1618e5))
- [menu]: keep variant background on menu button triggers ([6892122](https://github.com/qualcomm/qualcomm-ui/commit/6892122))

### Code Refactoring

- [button]: consolidate button-group prop resolution ([3922878](https://github.com/qualcomm/qualcomm-ui/commit/3922878))

## 1.28.4

Jun 3rd, 2026

### Miscellaneous Chores

- clean up dependencies and remove legacy build scripts ([961e1bb](https://github.com/qualcomm/qualcomm-ui/commit/961e1bb))
- migrate to vite for library bundling ([2216473](https://github.com/qualcomm/qualcomm-ui/commit/2216473))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.28.3

Jun 1st, 2026

### Bug Fixes

- correct compact button spacing and menu trigger sizing ([f0cbaac](https://github.com/qualcomm/qualcomm-ui/commit/f0cbaac))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.28.2

May 29th, 2026

### Bug Fixes

- [segmented-control]: use own component context for size and orientation selectors ([a9cda21](https://github.com/qualcomm/qualcomm-ui/commit/a9cda21))
- [divider]: use min-height for flex container compat in vertical orientation ([42e0286](https://github.com/qualcomm/qualcomm-ui/commit/42e0286))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.28.1

May 22nd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.28.0

May 14th, 2026

### Features

- [file-upload]: add shared file upload primitives ([c6f26f5](https://github.com/qualcomm/qualcomm-ui/commit/c6f26f5))
- [link]: allow links to inherit font size ([7ef35d6](https://github.com/qualcomm/qualcomm-ui/commit/7ef35d6))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.27.3

May 7th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.27.2

May 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.27.1

May 1st, 2026

### Bug Fixes

- [qds-core]: polish disabled and hover states ([b5d481c](https://github.com/qualcomm/qualcomm-ui/commit/b5d481c))
- [qds-core/menu]: separator css ([2035383](https://github.com/qualcomm/qualcomm-ui/commit/2035383))
- [tabs]: hide non-selected panels and rework icon sizing ([885e7da](https://github.com/qualcomm/qualcomm-ui/commit/885e7da))
- [docs]: scope tailwind layers and reset defaults ([af2b476](https://github.com/qualcomm/qualcomm-ui/commit/af2b476))

### Styles

- [tabs]: update icon size ([95a412b](https://github.com/qualcomm/qualcomm-ui/commit/95a412b))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.27.0

Apr 29th, 2026

### Features

- [breadcrumbs]: support tooltip composition ([ab3604b](https://github.com/qualcomm/qualcomm-ui/commit/ab3604b))
- [alert-banner]: fix styles, add dedicated button component ([8ddea37](https://github.com/qualcomm/qualcomm-ui/commit/8ddea37))
- [breadcrumbs]: add overflow component ([603c6e5](https://github.com/qualcomm/qualcomm-ui/commit/603c6e5))

### Bug Fixes

- [menu]: support disabled state for all item variants ([a55faf1](https://github.com/qualcomm/qualcomm-ui/commit/a55faf1))

### Code Refactoring

- [breadcrumbs]: change default item trigger to anchor element ([f08b622](https://github.com/qualcomm/qualcomm-ui/commit/f08b622))
- [breadcrumbs]: default item trigger to <span> ([b36b903](https://github.com/qualcomm/qualcomm-ui/commit/b36b903))

### Miscellaneous Chores

- update tokens ([d706b7c](https://github.com/qualcomm/qualcomm-ui/commit/d706b7c))
- **deps:** update dependencies [@qualcomm-ui/core]

## 1.26.1

Apr 23rd, 2026

### Bug Fixes

- [qds-core]: remove hardcoded cursor default from badge component ([f7c0c0e](https://github.com/qualcomm/qualcomm-ui/commit/f7c0c0e))

## 1.26.0

Apr 23rd, 2026

### Features

- add textmate json themes ([9ff374c](https://github.com/qualcomm/qualcomm-ui/commit/9ff374c))

## 1.25.1

Apr 21st, 2026

### Bug Fixes

- [qds-core]: use correct select icon styles ([347b3ca](https://github.com/qualcomm/qualcomm-ui/commit/347b3ca))
- [qds-core]: support additional input part selectors for clear trigger visibility ([03891dd](https://github.com/qualcomm/qualcomm-ui/commit/03891dd))

## 1.25.0

Apr 19th, 2026

### Features

- [menu]: menu button & icon menu button ([0508c4d](https://github.com/qualcomm/qualcomm-ui/commit/0508c4d))
- [floating-ui]: read gutter from CSS --gutter custom property ([0db5e35](https://github.com/qualcomm/qualcomm-ui/commit/0db5e35))

### Code Refactoring

- [floating-ui]: replace arrow rotation with clip-path diamond ([7717aa9](https://github.com/qualcomm/qualcomm-ui/commit/7717aa9))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.24.1

Apr 19th, 2026

### Bug Fixes

- [qds-core]: mark @qualcomm-ui/core as external in bundle ([88ed56f](https://github.com/qualcomm/qualcomm-ui/commit/88ed56f))

### Code Refactoring

- [password-input]: update anatomy attributes ([e75e295](https://github.com/qualcomm/qualcomm-ui/commit/e75e295))
- [progress]: update anatomy attributes ([18f6dff](https://github.com/qualcomm/qualcomm-ui/commit/18f6dff))
- [alert-banner]: update anatomy attributes ([9887f06](https://github.com/qualcomm/qualcomm-ui/commit/9887f06))
- [tag]: update anatomy attributes ([16ee48d](https://github.com/qualcomm/qualcomm-ui/commit/16ee48d))
- [accordion]: update indicator and title selectors ([c84e0f7](https://github.com/qualcomm/qualcomm-ui/commit/c84e0f7))
- [dialog]: update anatomy attributes ([8d23993](https://github.com/qualcomm/qualcomm-ui/commit/8d23993))
- [input]: update anatomy attributes ([c0e5817](https://github.com/qualcomm/qualcomm-ui/commit/c0e5817))
- [checkmark]: update anatomy attributes ([ad9b1a1](https://github.com/qualcomm/qualcomm-ui/commit/ad9b1a1))
- [segmented-control]: update anatomy attributes ([a2e96b1](https://github.com/qualcomm/qualcomm-ui/commit/a2e96b1))
- [inline-notification]: update anatomy attributes ([cd66b21](https://github.com/qualcomm/qualcomm-ui/commit/cd66b21))
- [menu]: update anatomy attributes ([eef3675](https://github.com/qualcomm/qualcomm-ui/commit/eef3675))
- [toast]: replace dead status-icon selector with class-based match ([939d305](https://github.com/qualcomm/qualcomm-ui/commit/939d305))
- [number-input]: update anatomy attributes ([1219ea2](https://github.com/qualcomm/qualcomm-ui/commit/1219ea2))
- [card]: update anatomy attributes ([4d1b4f8](https://github.com/qualcomm/qualcomm-ui/commit/4d1b4f8))
- [header-bar]: update anatomy attributes ([f3398c9](https://github.com/qualcomm/qualcomm-ui/commit/f3398c9))
- [side-nav]: update anatomy attributes ([7fddcb6](https://github.com/qualcomm/qualcomm-ui/commit/7fddcb6))
- [field-group]: update anatomy attributes ([7e51451](https://github.com/qualcomm/qualcomm-ui/commit/7e51451))
- [button]: update anatomy attributes ([015e900](https://github.com/qualcomm/qualcomm-ui/commit/015e900))
- [inline-icon-button]: update anatomy attributes ([fbb58d3](https://github.com/qualcomm/qualcomm-ui/commit/fbb58d3))
- [link]: update anatomy attributes ([337d493](https://github.com/qualcomm/qualcomm-ui/commit/337d493))
- [switch]: update anatomy attributes ([44f938e](https://github.com/qualcomm/qualcomm-ui/commit/44f938e))
- [icon-button]: update anatomy attributes ([eccf78f](https://github.com/qualcomm/qualcomm-ui/commit/eccf78f))
- [tree]: update anatomy attributes ([7a08d86](https://github.com/qualcomm/qualcomm-ui/commit/7a08d86))
- [toast]: update anatomy attributes ([c1cfa1e](https://github.com/qualcomm/qualcomm-ui/commit/c1cfa1e))
- [badge]: update anatomy attributes ([306653d](https://github.com/qualcomm/qualcomm-ui/commit/306653d))
- [action-group]: update anatomy attributes ([799f080](https://github.com/qualcomm/qualcomm-ui/commit/799f080))
- [checkbox]: update anatomy attributes ([8a37bbd](https://github.com/qualcomm/qualcomm-ui/commit/8a37bbd))
- [checkmark]: fix qds-checkmark selector ([d42666a](https://github.com/qualcomm/qualcomm-ui/commit/d42666a))

### Styles

- [tag]: fix small and medium icon sizes ([5c116f0](https://github.com/qualcomm/qualcomm-ui/commit/5c116f0))
- [toast]: add spacing between description and action ([fa73b20](https://github.com/qualcomm/qualcomm-ui/commit/fa73b20))

### Miscellaneous Chores

- upgrade prettier and eslint dependenies, fix resulting formatting issues ([332185a](https://github.com/qualcomm/qualcomm-ui/commit/332185a))
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.24.0

Apr 16th, 2026

### Features

- [card]: add qds-core card API, types, and styles ([a978a71](https://github.com/qualcomm/qualcomm-ui/commit/a978a71))

### Bug Fixes

- [qds-core]: support older webpack versions with more lenient exports ([85cece6](https://github.com/qualcomm/qualcomm-ui/commit/85cece6))

## 1.23.0

Apr 7th, 2026

### Features

- [stepper]: add QDS stepper styles and types ([a439534](https://github.com/qualcomm/qualcomm-ui/commit/a439534))

### Bug Fixes

- [button]: add native disabled pseudo-class to CSS selectors ([8fa5338](https://github.com/qualcomm/qualcomm-ui/commit/8fa5338))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.22.2

Apr 6th, 2026

### Bug Fixes

- update changelog links ([78aca35](https://github.com/qualcomm/qualcomm-ui/commit/78aca35))

## 1.22.1

Apr 2nd, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.22.0

Mar 30th, 2026

### Features

- [icon-button]: add shape prop ([9c93d49](https://github.com/qualcomm/qualcomm-ui/commit/9c93d49))

### Bug Fixes

- [badge]: update tokens and apply text-box cap-to-baseline ([9804845](https://github.com/qualcomm/qualcomm-ui/commit/9804845))
- [progress]: update disabled state tokens ([2e10e52](https://github.com/qualcomm/qualcomm-ui/commit/2e10e52))
- [alert-banner]: use compact icon button for close action ([74d1316](https://github.com/qualcomm/qualcomm-ui/commit/74d1316))
- [tag]: update tokens and apply text-box cap-to-baseline ([3f94cdf](https://github.com/qualcomm/qualcomm-ui/commit/3f94cdf))
- [button]: update variant tokens and icon color system ([bfff8f1](https://github.com/qualcomm/qualcomm-ui/commit/bfff8f1))
- [number-input]: disabled & readonly background ([949b174](https://github.com/qualcomm/qualcomm-ui/commit/949b174))
- [inline-notification]: update border-radius ([cfc3745](https://github.com/qualcomm/qualcomm-ui/commit/cfc3745))

## 1.21.1

Mar 25th, 2026

### Bug Fixes

- [select]: make disclosure indicator inert ([012754b](https://github.com/qualcomm/qualcomm-ui/commit/012754b))
- [avatar]: show background through status indicator border ([e624e92](https://github.com/qualcomm/qualcomm-ui/commit/e624e92))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.21.0

Mar 24th, 2026

### Features

- [tag]: deprecate radius prop in favor of shape and add new colors ([b6aa6ae](https://github.com/qualcomm/qualcomm-ui/commit/b6aa6ae))
- [tokens]: add arduino brand support ([a8f5a1b](https://github.com/qualcomm/qualcomm-ui/commit/a8f5a1b))
- [button]: add inverse emphasis variant and adopt component tokens ([91049f8](https://github.com/qualcomm/qualcomm-ui/commit/91049f8))
- [tokens]: update design tokens with new colors and hex format ([20b6d92](https://github.com/qualcomm/qualcomm-ui/commit/20b6d92))
- [badge]: add amber and violet colors, rename kiwi to lime ([58c2133](https://github.com/qualcomm/qualcomm-ui/commit/58c2133))

### Bug Fixes

- [progress]: replaced neutral-04 token with track-default ([626b3c2](https://github.com/qualcomm/qualcomm-ui/commit/626b3c2))
- [components]: use -medium border support tokens ([c6417f4](https://github.com/qualcomm/qualcomm-ui/commit/c6417f4))

### Code Refactoring

- [tokens]: convert color output from oklch to hex ([95301bc](https://github.com/qualcomm/qualcomm-ui/commit/95301bc))

## 1.20.3

Mar 20th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.20.2

Mar 12th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.20.1

Mar 10th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.20.0

Feb 26th, 2026

### Features

- [tokens]: add persistent disabled state tokens for black/white variants
- [tokens]: add track-default and disabled-handle/track-fill tokens
- [tokens]: update design tokens to latest version

### Bug Fixes

- use grid layout for hint and error text column spanning
- [switch]: use interactive icon tokens for thumb states

### Code Refactoring

- [slider]: simplify disabled state styling with new tokens

### Styles

- [tokens]: simplify neutral color scale from 10 to 5 levels

## 1.19.0

Feb 24th, 2026

### Features

- progress[-bar] disabled
- checkbox/switch group

### Styles

- slider update

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.18.0

Feb 13th, 2026

### Features

- feat(link): add `brand` and `white-persistent` emphasis

## 1.17.0

Feb 11th, 2026

### Features

- alert banner
- [select]: add checkbox option

### Bug Fixes

- [avatar]: `variant` should be `emphasis`

## 1.16.0

Jan 30th, 2026

### Features

- [number-input]: add unit selector
- [radio]: hint at item level

### Bug Fixes

- [radio]: group hint + CSS fixes
- [switch]: hint text
- [checkbox]: hint text

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.15.1

Jan 29th, 2026

### Miscellaneous Chores

- consistent hint/errortext display across form components

## 1.15.0

Jan 27th, 2026

### Features

- [popover]: add brand emphasis
- [tag]: add color emphasis and update CSS

## 1.14.0

Jan 23rd, 2026

### Features

- [header-bar]: add padding prop

### Code Refactoring

- remove async from sync functions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.13.0

Jan 19th, 2026

### Features

- update design tokens to latest revision

## 1.12.0

Jan 17th, 2026

### Features

- add lg switch size

## 1.11.0

Jan 15th, 2026

### Features

- add indented radio group variant

## 1.10.4

Dec 24th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.10.3

Dec 22nd, 2025

### Bug Fixes

- [menu-icon-button]: rotate icon when open

## 1.10.2

Dec 18th, 2025

### Bug Fixes

- missing invalid checked checkbox style

## 1.10.1

Dec 15th, 2025

### Bug Fixes

- [design-tokens]: use variables for snapdragon font families

## 1.10.0

Dec 11th, 2025

### Features

- [text-area]: add component

### Bug Fixes

- [input]: adjust outline color when invalid

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.9.4

Dec 10th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.9.3

Dec 8th, 2025

### Bug Fixes

- [theme]: correct theme types export

## 1.9.2

Dec 5th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.9.1

Dec 3rd, 2025

### Bug Fixes

- [side-nav]: adjust node primary and selected text colors
- [divider]: add className to api root getter

## 1.9.0

Dec 3rd, 2025

### Features

- [design-tokens]: add individual static text variables for line-height and font-size

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.8.0

Dec 1st, 2025

### Features

- [collapsible]: add getter function for content bindings

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils, @qualcomm-ui/core]

## 1.7.1

Dec 1st, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.7.0

Nov 30th, 2025

### Features

- [theme]: export theme and brand constants

## 1.6.1

Nov 30th, 2025

### Bug Fixes

- icon-button bindings normalization

## 1.6.0

Nov 25th, 2025

### Features

- [table-column-filter-action]: add styles for selected filters
- [table-column-filter]: loosen type guards, add inputs for filter state

### Bug Fixes

- [popover]: remove default width of 260px. Width is now determined based on content.

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.5.0

Nov 24th, 2025

### Features

- add badge component

### Bug Fixes

- [badge]: categories > colors

## 1.4.2

Nov 21st, 2025

### Miscellaneous Chores

- migrate change-case to @qualcomm-ui/utils/change-case
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.4.1

Nov 19th, 2025

### Bug Fixes

- [tabs]: adjust font-size for sm and md sizes
- [menu-item]: remove underline on link items

## 1.4.0

Nov 18th, 2025

### Features

- add action group api

### Bug Fixes

- [icon]: set size css variable when using custom size
- [button]: text-decoration defaults to inherit

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.3.0

Nov 17th, 2025

### Features

- add new category colors

## 1.2.0

Nov 17th, 2025

### Features

- [TableRowExpandButton]: add manual override for expanded state

### Bug Fixes

- [number-input]: use correct placeholder colors when disabled
- [input]: use correct placeholder colors when disabled
- [input-icon]: use display: inline-flex for element flex alignment
- [transitions]: disable element transition styles until after view init

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.1.0

Nov 14th, 2025

### Features

- add kbd shortcut component

### Bug Fixes

- [tree]: show pointer cursor for clickable node
- [tree]: remove default browser style for link nodes
- checkmark vertical alignment
- header nav item background color
- [progress-ring]: fix circle vertical alignment
- [avatar]: apply hidden style when hidden attribute is present

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.0.5

Nov 14th, 2025

### Bug Fixes

- input required indicator styles
- element preflight styles

## 1.0.4

Nov 13th, 2025

### Bug Fixes

- add stub ts files for npm ts badge

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.0.3

Nov 13th, 2025

### Bug Fixes

- add reset styles for elements
- button styles, overlay styles
- toast and link styles

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core]

## 1.0.2

Nov 12th, 2025

### Bug Fixes

- react readme url

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]

## 1.0.1

Nov 12th, 2025

### Miscellaneous Chores

- add missing package licenses
- add per-package readmes
- **deps:** update dependencies [@qualcomm-ui/core, @qualcomm-ui/utils]
