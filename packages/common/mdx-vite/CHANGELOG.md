# @qualcomm-ui/mdx-vite Changelog

## 5.2.3

Dec 29th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#181)

## 5.2.2

Dec 1st, 2026

### Bug Fixes

* [type-refs]: select refs named by written parameter types ([586df65](https://github.com/qualcomm/qualcomm-ui/commit/586df65))

### Dependency Updates

* [@qualcomm-ui/utils 1.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#180)
* [@qualcomm-ui/typedoc-common 1.3.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/typedoc-common/CHANGELOG.md#130)
* [@qualcomm-ui/mdx-common 2.8.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#281)

## 5.2.1

Nov 24th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#170)

## 5.2.0

Nov 23rd, 2026

### Features

* [type-docs]: add referenced type declarations to site data ([54f3cb7](https://github.com/qualcomm/qualcomm-ui/commit/54f3cb7))

### Bug Fixes

* [knowledge]: read knowledge export prop types from the resolved type ([61feba5](https://github.com/qualcomm/qualcomm-ui/commit/61feba5))

### Tests

* [type-docs]: cover type ref selection and resolved prop types ([7c49ff5](https://github.com/qualcomm/qualcomm-ui/commit/7c49ff5))

### Dependency Updates

* [@qualcomm-ui/utils 1.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#161)
* [@qualcomm-ui/mdx-common 2.8.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#280)
* [@qualcomm-ui/typedoc-common 1.2.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/typedoc-common/CHANGELOG.md#120)

## 5.1.1

Nov 19th, 2026

### Documentation

* [qui-docs]: add typescoop guide ([ad0b5dc](https://github.com/qualcomm/qualcomm-ui/commit/ad0b5dc))

### Dependency Updates

* [@qualcomm-ui/typedoc-common 1.1.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/typedoc-common/CHANGELOG.md#110)
* [@qualcomm-ui/mdx-common 2.7.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#272)

## 5.1.0

Nov 12th, 2026

### Features

* [lint]: add configs rule for unknown keys and unmatched nav ids ([6bfb624](https://github.com/qualcomm/qualcomm-ui/commit/6bfb624))
* [nav-builder]: support _nav.json files in route folders ([49feeac](https://github.com/qualcomm/qualcomm-ui/commit/49feeac))

### Performance Improvements

* [indexer]: parse MDX once per page and cache lint results ([9f78797](https://github.com/qualcomm/qualcomm-ui/commit/9f78797))
* [indexer]: reuse parsed MDX AST for typedoc builder ([37366b2](https://github.com/qualcomm/qualcomm-ui/commit/37366b2))
* [knowledge-exporter]: optimize content extraction parsing ([d31c0f6](https://github.com/qualcomm/qualcomm-ui/commit/d31c0f6))

### Tests

* [docs-plugin]: fix type errors in spec files ([abf9e0b](https://github.com/qualcomm/qualcomm-ui/commit/abf9e0b))

### Dependency Updates

* [@qualcomm-ui/utils 1.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#160)

## 5.0.1

Nov 9th, 2026

### Dependency Updates

* [@qualcomm-ui/mdx-common 2.7.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#271)
* [@qualcomm-ui/typedoc-common 1.0.9](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/typedoc-common/CHANGELOG.md#109)
* [@qualcomm-ui/utils 1.5.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#151)

## 5.0.0

Nov 7th, 2026

### BREAKING CHANGES

* remove open-webui integration ([2c31f3c](https://github.com/qualcomm/qualcomm-ui/commit/2c31f3c))
* remove legacy validatePageLinks command ([b9f6cfa](https://github.com/qualcomm/qualcomm-ui/commit/b9f6cfa))
* [cli]: rename to `qui-docs` ([1dd4dda](https://github.com/qualcomm/qualcomm-ui/commit/1dd4dda))

### Features

* [cli]: add lint command ([053e889](https://github.com/qualcomm/qualcomm-ui/commit/053e889))
* support relative markdown links ([8256824](https://github.com/qualcomm/qualcomm-ui/commit/8256824))
* [lint]: disable file-links rule by default ([8ae30ba](https://github.com/qualcomm/qualcomm-ui/commit/8ae30ba))

### Bug Fixes

* [link-validator]: resolve references to public dir files ([212fbd0](https://github.com/qualcomm/qualcomm-ui/commit/212fbd0))

## 4.1.0

Nov 2nd, 2026

### Features

* [shiki-themes]: use custom light theme ([2652e06](https://github.com/qualcomm/qualcomm-ui/commit/2652e06))

### Dependency Updates

* [@qualcomm-ui/mdx-common 2.7.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#270)

## 4.0.1

Oct 30th, 2026

### Bug Fixes

* [shiki]: handle vite's css minification in theme switcher ([4ead4b2](https://github.com/qualcomm/qualcomm-ui/commit/4ead4b2))

## 4.0.0

Oct 30th, 2026

### BREAKING CHANGES

* [mdx]: unwrap mdx paragraph child elements (images, JSX children) ([0296a44](https://github.com/qualcomm/qualcomm-ui/commit/0296a44))
* [sectionizer]: collect h1 and surrounding elements into page intro section ([10e545c](https://github.com/qualcomm/qualcomm-ui/commit/10e545c))

### Performance Improvements

* [vite-plugins]: remove sourcemap from dev build, optimize virtual module size ([b193c46](https://github.com/qualcomm/qualcomm-ui/commit/b193c46))

### Code Refactoring

* [docs-plugin]: update link and page title linter, deprecate old settings ([6c3947f](https://github.com/qualcomm/qualcomm-ui/commit/6c3947f))
* [alerts]: remove default titles from GFM alerts ([a183d43](https://github.com/qualcomm/qualcomm-ui/commit/a183d43))

### Dependency Updates

* [@qualcomm-ui/mdx-common 2.6.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#262)

## 3.11.1

Oct 20th, 2026

### Bug Fixes

* [ai-context]: pass routing strategy to exporter ([50d53a5](https://github.com/qualcomm/qualcomm-ui/commit/50d53a5))

## 3.11.0

Oct 12th, 2026

### Features

* add LaTeX support and guide ([10936f2](https://github.com/qualcomm/qualcomm-ui/commit/10936f2))
* [nav-config]: add flattenChildren field and docs ([ce4a92a](https://github.com/qualcomm/qualcomm-ui/commit/ce4a92a))

### Bug Fixes

* account for inline math symbols in mdx parser ([0b0d1d7](https://github.com/qualcomm/qualcomm-ui/commit/0b0d1d7))
* [extractor]: don't exit process on page extraction error ([a62927b](https://github.com/qualcomm/qualcomm-ui/commit/a62927b))

### Code Refactoring

* [side-nav]: remove route links from parent routes that are also pages ([a4166f7](https://github.com/qualcomm/qualcomm-ui/commit/a4166f7))

## 3.10.1

Sep 8th, 2026

### Bug Fixes

* [docs-plugin]: use stable unique identifier for section ids ([8c9b2c6](https://github.com/qualcomm/qualcomm-ui/commit/8c9b2c6))

### Dependency Updates

* [@qualcomm-ui/mdx-common 2.6.1](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#261)

## 3.10.0

Aug 31st, 2026

### Features

* [search]: support semantic search knowledge exports ([9567b40](https://github.com/qualcomm/qualcomm-ui/commit/9567b40))

### Dependency Updates

* [@qualcomm-ui/mdx-common 2.6.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#260)

## 3.9.4

Aug 30th, 2026

### Bug Fixes

* [docs-plugin]: index component types for lookup without emitting rows ([76c57a8](https://github.com/qualcomm/qualcomm-ui/commit/76c57a8))

### Dependency Updates

* [@qualcomm-ui/utils 1.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#150)

## 3.9.3

Aug 18th, 2026

### Dependency Updates

* [@qualcomm-ui/utils 1.4.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#140)

## 3.9.2

Aug 16th, 2026

### Bug Fixes

- [shiki-transformer]: support tailwindcss v4.3 syntax ([9bebf58](https://github.com/qualcomm/qualcomm-ui/commit/9bebf58))

### Code Refactoring

- [types]: support TS 6.0 ([4ed7651](https://github.com/qualcomm/qualcomm-ui/commit/4ed7651))

### Dependency Updates

- [@qualcomm-ui/utils 1.3.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#133)

## 3.9.1

Aug 11th, 2026

## Miscellaneous Chores

### Dependency Updates

- [@qualcomm-ui/tailwind-plugin 1.10.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/tailwind-plugin/CHANGELOG.md#1100)

## 3.9.0

Aug 6th, 2026

### Features

- [ai-knowledge]: add section url hash data in page section exports ([55b7535](https://github.com/qualcomm/qualcomm-ui/commit/55b7535))

### Code Refactoring

- search types ([2beccfb](https://github.com/qualcomm/qualcomm-ui/commit/2beccfb))

### Dependency Updates

- [@qualcomm-ui/mdx-common 2.5.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#250)

## 3.8.7

Jul 16th, 2026

### Dependency Updates

- [@qualcomm-ui/tailwind-plugin 1.9.0](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/tailwind-plugin/CHANGELOG.md#190)

## 3.8.6

Jul 13th, 2026

### Code Refactoring

- remove unused internal functions ([7163ecc](https://github.com/qualcomm/qualcomm-ui/commit/7163ecc))

## 3.8.5

Jun 15th, 2026

### Bug Fixes

- [types]: downgrade to ES2023 for broader compatibility ([81854ec](https://github.com/qualcomm/qualcomm-ui/commit/81854ec))

## 3.8.4

Jun 10th, 2026

### Bug Fixes

- [shiki]: remove diffed code from copyable examples ([834d30a](https://github.com/qualcomm/qualcomm-ui/commit/834d30a))

### Code Refactoring

- [open-web-ui]: remove unused class ([96c6399](https://github.com/qualcomm/qualcomm-ui/commit/96c6399))
- support nodenext resolution ([bb2a702](https://github.com/qualcomm/qualcomm-ui/commit/bb2a702))

### Styles

- apply lint updates ([a70177d](https://github.com/qualcomm/qualcomm-ui/commit/a70177d))

### Dependency Updates

- [@qualcomm-ui/typedoc-common 1.0.8](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/typedoc-common/CHANGELOG.md#108)
- [@qualcomm-ui/utils 1.3.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/utils/CHANGELOG.md#132)
- [@qualcomm-ui/mdx-common 2.4.2](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/mdx-common/CHANGELOG.md#242)

## 3.8.3

Jun 5th, 2026

### Dependency Updates

- [@qualcomm-ui/tailwind-plugin 1.7.3](https://github.com/qualcomm/qualcomm-ui/blob/main/packages/common/tailwind-plugin/CHANGELOG.md#173)

## 3.8.2

Jun 4th, 2026

### Bug Fixes

- [cli]: remove unused banner, fix build error ([e59ad99](https://github.com/qualcomm/qualcomm-ui/commit/e59ad99))
- [generate-page-map]: use typeDocProps in url detection ([2a621a7](https://github.com/qualcomm/qualcomm-ui/commit/2a621a7))

## 3.8.1

Jun 3rd, 2026

### Miscellaneous Chores

- clean up dependencies and remove legacy build scripts ([961e1bb](https://github.com/qualcomm/qualcomm-ui/commit/961e1bb))
- migrate to vite for library bundling ([2216473](https://github.com/qualcomm/qualcomm-ui/commit/2216473))
- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common, @qualcomm-ui/utils]

## 3.8.0

May 29th, 2026

### Features

- [remark]: add serialize-jsx plugin ([521b200](https://github.com/qualcomm/qualcomm-ui/commit/521b200))
- [docs-plugin]: add simplified directory routing strategy ([a7a622a](https://github.com/qualcomm/qualcomm-ui/commit/a7a622a))

### Tests

- [docs-plugin]: add tests for directory routes ([734463d](https://github.com/qualcomm/qualcomm-ui/commit/734463d))

## 3.7.4

May 14th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils]

## 3.7.3

May 14th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 3.7.2

May 10th, 2026

### Bug Fixes

- [docs-plugin]: trigger full reload when unloaded module is refreshed ([c45f9bb](https://github.com/qualcomm/qualcomm-ui/commit/c45f9bb))

### Code Refactoring

- [rehype-shiki]: add language class to code element ([d1eef70](https://github.com/qualcomm/qualcomm-ui/commit/d1eef70))

## 3.7.1

May 7th, 2026

### Bug Fixes

- [docs-plugin]: use plaintext code fallback ([2ecb4fa](https://github.com/qualcomm/qualcomm-ui/commit/2ecb4fa))

## 3.7.0

May 6th, 2026

### Features

- [docs-plugin]: support anchor IDs in link validation ([1b88e2b](https://github.com/qualcomm/qualcomm-ui/commit/1b88e2b))
- [docs-plugin]: cache collected links in page cache for revalidation ([9868ee8](https://github.com/qualcomm/qualcomm-ui/commit/9868ee8))

## 3.6.1

May 1st, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils]

## 3.6.0

Apr 29th, 2026

### Features

- [knowledge]: add since field for version lookup ([ebe1d3a](https://github.com/qualcomm/qualcomm-ui/commit/ebe1d3a))

### Miscellaneous Chores

- update uuid ([f6e9c6c](https://github.com/qualcomm/qualcomm-ui/commit/f6e9c6c))
- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 3.5.0

Apr 23rd, 2026

### Features

- [mdx-vite]: extract badges from frontmatter in nav builder ([58ecfcd](https://github.com/qualcomm/qualcomm-ui/commit/58ecfcd))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common]

## 3.4.0

Apr 23rd, 2026

### Features

- [mdx-vite]: add TypeDocFunction to docPropsJsxNodes and support function parameters in indexer ([79e46dc](https://github.com/qualcomm/qualcomm-ui/commit/79e46dc))

### Bug Fixes

- [mdx-vite]: check docProps object keys in addition to sections for hasDocProps ([2fb78ed](https://github.com/qualcomm/qualcomm-ui/commit/2fb78ed))

### Code Refactoring

- [mdx-vite]: use shared docPropsJsxNodes in doc-props-plugin ([2f8dfa5](https://github.com/qualcomm/qualcomm-ui/commit/2f8dfa5))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/typedoc-common, @qualcomm-ui/mdx-common]

## 3.3.3

Apr 21st, 2026

### Code Refactoring

- [mdx-vite]: move QuiDocsPluginOptions type to config/types module ([a74fc8a](https://github.com/qualcomm/qualcomm-ui/commit/a74fc8a))

## 3.3.2

Apr 19th, 2026

### Code Refactoring

- [remark-alerts]: update inline-notification attribute ([c4e9b91](https://github.com/qualcomm/qualcomm-ui/commit/c4e9b91))

### Miscellaneous Chores

- upgrade prettier and eslint dependenies, fix resulting formatting issues ([332185a](https://github.com/qualcomm/qualcomm-ui/commit/332185a))
- **deps:** update dependencies [@qualcomm-ui/utils, @qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common]

## 3.3.1

Apr 16th, 2026

### Performance Improvements

- [react-demo-plugin]: optimize HMR with targeted custom events ([fe243ec](https://github.com/qualcomm/qualcomm-ui/commit/fe243ec))

## 3.3.0

Apr 13th, 2026

### Features

- [mdx-vite]: add link-validator module for mdx link validation ([c316691](https://github.com/qualcomm/qualcomm-ui/commit/c316691))

## 3.2.2

Apr 7th, 2026

### Bug Fixes

- [mdx-vite]: add type check before defining $typeof property ([0cb35b2](https://github.com/qualcomm/qualcomm-ui/commit/0cb35b2))

## 3.2.1

Apr 6th, 2026

### Bug Fixes

- update changelog links ([78aca35](https://github.com/qualcomm/qualcomm-ui/commit/78aca35))

## 3.2.0

Apr 2nd, 2026

### Features

- [docs-plugin]: add frontmatter HMR plugin ([a43f227](https://github.com/qualcomm/qualcomm-ui/commit/a43f227))

### Miscellaneous Chores

- upgrade to vite v8 and bump dependencies ([18596c5](https://github.com/qualcomm/qualcomm-ui/commit/18596c5))
- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/utils]

## 3.1.0

Mar 28th, 2026

### Features

- [search-indexer]: populate frontmatter data field ([c6c9417](https://github.com/qualcomm/qualcomm-ui/commit/c6c9417))

### Performance Improvements

- [search-indexer]: skip rebuilding git metadata map when already populated ([e90a579](https://github.com/qualcomm/qualcomm-ui/commit/e90a579))
- [knowledge-exporter]: use dirent.isDirectory() instead of separate stat call ([54a92d9](https://github.com/qualcomm/qualcomm-ui/commit/54a92d9))
- [section-extractor]: hoist remark processors to module level ([127cfd7](https://github.com/qualcomm/qualcomm-ui/commit/127cfd7))
- [knowledge-exporter]: add page-level caching ([fddcd20](https://github.com/qualcomm/qualcomm-ui/commit/fddcd20))
- [knowledge-exporter]: hoist formatThemeNodes await outside processor creation ([ad16586](https://github.com/qualcomm/qualcomm-ui/commit/ad16586))

### Code Refactoring

- [docs-layout]: separate page header from page actions ([58fc23e](https://github.com/qualcomm/qualcomm-ui/commit/58fc23e))
- [remark-pipeline]: remove unused Processor type import ([4193ed0](https://github.com/qualcomm/qualcomm-ui/commit/4193ed0))
- [knowledge-exporter]: improve type safety ([09f7a0e](https://github.com/qualcomm/qualcomm-ui/commit/09f7a0e))

### Tests

- [search-indexer]: update fixture data for frontmatter data field ([05f8751](https://github.com/qualcomm/qualcomm-ui/commit/05f8751))

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 3.0.3

Mar 24th, 2026

- **deps:** update dependencies [@qualcomm-ui/tailwind-plugin]

## 3.0.2

Mar 20th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils]

## 3.0.1

Mar 12th, 2026

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils]

## 3.0.0

Mar 6th, 2026

### BREAKING CHANGES

- [mdx-vite]: remove ai-knowledge generator and lazy demo map CLI ([8aae4c0](https://github.com/qualcomm/qualcomm-ui/commit/8aae4c0))
- [docs-plugin]: refactor SearchIndexer and rename MarkdownFileReader ([18ac56f](https://github.com/qualcomm/qualcomm-ui/commit/18ac56f))
- [open-web-ui]: relocate from ai-knowledge and simplify upload ([cef9bfb](https://github.com/qualcomm/qualcomm-ui/commit/cef9bfb))
- [docs-plugin]: restructure modules and flatten knowledge config ([872a3d9](https://github.com/qualcomm/qualcomm-ui/commit/872a3d9))

### Features

- [docs-plugin]: add KnowledgeExporter and remark pipeline ([1a546a6](https://github.com/qualcomm/qualcomm-ui/commit/1a546a6))

### Bug Fixes

- forward pageIdPrefix down to knowledge consumers ([9f0b18c](https://github.com/qualcomm/qualcomm-ui/commit/9f0b18c))

### Code Refactoring

- [docs-plugin]: extract PluginState and add virtual modules ([7820f49](https://github.com/qualcomm/qualcomm-ui/commit/7820f49))
- [docs-plugin]: fix exported types ([2a12df1](https://github.com/qualcomm/qualcomm-ui/commit/2a12df1))
- [docs-plugin]: clean up type imports ([25e49d1](https://github.com/qualcomm/qualcomm-ui/commit/25e49d1))

### Documentation

- [qui-docs]: update ai-knowledge guide ([137ad67](https://github.com/qualcomm/qualcomm-ui/commit/137ad67))

### Tests

- [docs-plugin]: update knowledge and section tests ([a949f23](https://github.com/qualcomm/qualcomm-ui/commit/a949f23))
- [docs-plugin]: rename remix test fixtures to react-router ([b32584f](https://github.com/qualcomm/qualcomm-ui/commit/b32584f))

### Miscellaneous Chores

- [mdx-vite]: update build script to watch virtual module types ([6e66362](https://github.com/qualcomm/qualcomm-ui/commit/6e66362))
- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.17.2

Mar 2nd, 2026

### Performance Improvements

- [mdx-vite]: batch git metadata lookups into a single command ([dbb2b9b](https://github.com/qualcomm/qualcomm-ui/commit/dbb2b9b))

## 2.17.1

Feb 26th, 2026

### Bug Fixes

- [search-index]: remove knowledge metadata from contents

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.17.0

Feb 14th, 2026

### Features

- [docs-plugin]: add remark-steps plugin

### Bug Fixes

- [knowledge]: remove mdx spoiler directives from knowledge output

## 2.16.2

Feb 8th, 2026

### Bug Fixes

- [knowledge]: capture content before first target-depth heading

### Tests

- [knowledge]: update expectations for intro content and H1-only pages

## 2.16.1

Feb 7th, 2026

### Bug Fixes

- [mdx-vite]: handle headings containing only inline code
- [mdx-vite]: use mdast-util-to-string for heading text extraction

## 2.16.0

Feb 6th, 2026

### Features

- [sections-extractor]: move props and terms to top-level fields
- [ai-knowledge]: reworked props, terms, and frontmatter extraction
- [ai-knowledge]: refactor metadata to terms array

### Code Refactoring

- [ai-knowledge]: adjusted internal extraction data types

## 2.15.1

Feb 3rd, 2026

### Bug Fixes

- [section-extractor]: use md5 for hash

## 2.15.0

Feb 3rd, 2026

### Features

- [ai-knowledge]: inline imported modules as sibling code blocks after demos
- [mdx-plugins]: add remarkExtractMeta to standard remark plugin pipeline
- [ai-knowledge]: replace experimental frontmatterFields with glob-based frontmatter config, now stable
- [ai-knowledge]: add markdown section extractor
- [ai-knowledge]: add plugin system for modular MDX transformations

### Bug Fixes

- [ai-knowledge]: handle legacy single-config mode when CLI provides output path
- [ai-knowledge]: support array values in frontmatter output

### Code Refactoring

- [ai-knowledge]: split generator into submodules
- [ai-knowledge]: rename methods to use 'format' prefix for consistency
- [ai-knowledge]: restructure generator and improve frontmatter config
- [ai-knowledge]: parse imports using TypeScript compiler for accuracy
- [ai-knowledge]: extract CLI command to separate module for cleaner separation
- [ai-knowledge]: improve demo imports and section extraction

### Tests

- knowledge generator regression tests

## 2.14.3

Jan 29th, 2026

### Bug Fixes

- [docs-plugin-mdx]: add fallback language for syntax highlighting

## 2.14.2

Jan 23rd, 2026

### Bug Fixes

- [nav-builder]: pass empty object for non-page frontmatter

## 2.14.1

Jan 23rd, 2026

### Code Refactoring

- improve logging and error handling
- remove async from sync functions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common, @qualcomm-ui/utils]

## 2.14.0

Jan 22nd, 2026

### Features

- add support for tailwind spacing documentation in knowledge generation

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.13.0

Jan 21st, 2026

### Features

- add support for tailwind spacing documentation in knowledge generation

## 2.12.0

Jan 18th, 2026

### Features

- [exports]: generate bulk.zip archive of all exported markdown files
- [exports]: generate export manifest with MD5 hashes for change detection

### Documentation

- [qui-docs]: document manifest schema and MCP client usage

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.11.2

Jan 11th, 2026

### Documentation

- [qui-docs-config]: update jsdoc comments

## 2.11.1

Dec 29th, 2025

### Bug Fixes

- [knowledge-downloader]: update targeted env variables

## 2.11.0

Dec 28th, 2025

### Features

- [knowledge]: load openwebui credentials from per-environment env files with legacy env var fallback
- [knowledge]: add environment/integration filters to generate/upload commands and improve output logging
- [knowledge]: add page frontmatter field inclusion support
- [knowledge]: add multi-environment generation and Open WebUI upload integrations
- [knowledge]: add pageIdPrefix field
- [knowledge]: extend config schema/types to support named generation environments and platform integrations

### Bug Fixes

- [owui-knowledge-upload]: add fallback knowledge file getter

### Miscellaneous Chores

- [knowledge]: ignore generated knowledge outputs in tooling and streamline docs scripts

## 2.10.1

Dec 25th, 2025

### Miscellaneous Chores

- remove config debug log

## 2.10.0

Dec 24th, 2025

### Features

- [knowledge-files]: optionally process extra files as mdx
- [knowledge]: consolidate generated markdown
- [knowledge]: add relative link transformer

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.9.0

Dec 22nd, 2025

### Features

- [docs-plugin]: add knowledge build to docs-plugin
- [mdx]: add AST-based frontmatter interpolation
- [knowledge]: add live knowledge exports configuration

### Code Refactoring

- [mdx]: tag frontmatter.description paragraphs with qui-docs\_\_page-description class

### Tests

- [mdx]: add coverage for frontmatter interpolation behavior

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.8.0

Dec 18th, 2025

### Features

- [remark-plugins]: add support for frontmatter descriptions

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.7.0

Dec 15th, 2025

### Features

- [knowledge]: add configuration to qui-docs.config.ts
- [knowledge]: add extraFiles config option
- [knowledge]: improve exclude processing with minimatch

### Miscellaneous Chores

- [deps]: update zod to v4

## 2.6.4

Dec 12th, 2025

### Bug Fixes

- [docs-plugin]: annotations do not hide lines from copy data

### Documentation

- [markdown]: reorder markdown guide sections for clarity

### Tests

- [docs-plugin]: add coverage for code annotation stripping
- [docs-plugin]: add unit tests for code annotation removal
- [docs-plugin]: move vitest specs to **tests** structure

## 2.6.3

Dec 11th, 2025

### Bug Fixes

- [docs-plugin]: skip git metadata for cached files
- [docs-plugin]: skip cache update for unchanged files

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/tailwind-plugin]

## 2.6.2

Dec 10th, 2025

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils]

## 2.6.1

Dec 8th, 2025

### Bug Fixes

- [mdx-vite]: resolve git metadata repo root

## 2.6.0

Dec 8th, 2025

### Features

- [docs]: add git-derived updated metadata to pages
- [docs]: populate page updatedOn/updatedBy from git history

### Tests

- [docs]: mock git child_process calls in docs indexer specs

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.5.4

Dec 5th, 2025

### Bug Fixes

- [knowledge]: ensure updated files are re-indexed

## 2.5.3

Dec 4th, 2025

### Bug Fixes

- [knowledge]: improve duplicate detection and retry handling
- [knowledge]: avoid reuploading unchanged knowledge files
- [knowledge]: stop persisting debug file dump
- [knowledge]: resolve optional theme data and emit json blocks
- [knowledge]: return failure when file update fails
- [knowledge]: clean orphaned files before upload
- [knowledge]: prevent duplicate file uploads
- [knowledge]: refactor api client to avoid duplicates

### Code Refactoring

- [open-web-ui]: introduce typed files/knowledge api client
- [knowledge]: migrate upload/download to new api layer

### Miscellaneous Chores

- [knowledge]: add cleaner for orphaned and failed files

## 2.5.2

Dec 4th, 2025

### Bug Fixes

- [knowledge-upload]: more resilient duplication handling
- [generate-knowledge]: remove links in aggregate output mode
- [knowledge-upload]: do not retry upload after specific errors

### Code Refactoring

- [knowledge-config]: remove knowledgeId requirement from generation command
- [generate-knowledge]: reorganize functions into class for shared state/config

## 2.5.1

Dec 3rd, 2025

### Bug Fixes

- [llms-txt-generator]: use correct urls for intro page overview

## 2.5.0

Dec 3rd, 2025

### Features

- [docs-plugin]: add toc change tracking to file metadata

### Bug Fixes

- [docs-plugin]: add back site data invalidation on mdx file change

## 2.4.0

Dec 3rd, 2025

### Features

- [mdx-vite]: add transformation from tailwind to inline styles in demos
- [shiki]: add data-code and data-preview attributes to highlighted demo html
- [preview-blocks]: strip code annotations from preview content

### Code Refactoring

- [code-highlighting]: simplified internal highlighted code data structures

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common, @qualcomm-ui/utils]

## 2.3.0

Dec 1st, 2025

### Features

- [knowledge-generator]: formatting enhancements for aggregated output mode

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/utils]

## 2.2.1

Nov 25th, 2025

### Bug Fixes

- [rag-knowledge-generator]: apply exclude CLI option to filenames

## 2.2.0

Nov 25th, 2025

### Features

- [angular-demo-plugin]: add common transformers
- [shiki]: add transformer-notation-hidden transformer
- [shiki]: add preview display modes, onComplete hook, and dedent support to preview block transformer
- [shiki]: improve removeCodeAnnotations to handle JSX block markers and cleanup blank lines
- [angular-demo-plugin]: enhance code extraction to account for shiki annotations

### Bug Fixes

- [rag-knowledge-generator]: use entire path in filename to fix collisions
- [docs-plugin]: adjust virtual module invalidation to prevent react-router hmr conflicts
- [angular-demo-plugin]: recovery gracefully on stat failure

### Code Refactoring

- [rag-knowledge-generator]: replace JSX regex with AST traversal
- [react-demo-plugin]: extract highlighted code handling into helper and reuse for imported files
- [angular-demo-plugin]: remove unused page modules
- [react-demo-plugin]: centralize Shiki options and return structured highlight metadata
- [mdx-common]: relax SourceCodeData shape and deprecate withoutImports field
- [react-demo-plugin]: use Shiki transformers for preview extraction instead of manual HTML parsing
- [shiki]: add completion callback to code attribute transformer

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 2.1.3

Nov 23rd, 2025

### Bug Fixes

- [angular-demo-plugin]: relative file changes trigger demo update

### Performance Improvements

- [angular-demo-plugin]: remove redundant module invalidation

## 2.1.2

Nov 21st, 2025

### Bug Fixes

- [docs-plugin]: add css HMR

## 2.1.1

Nov 21st, 2025

### Bug Fixes

- [owui-knowledge]: remove unused jsx from parsed mdx

## 2.1.0

Nov 21st, 2025

### Features

- [docs-plugin]: enable common shiki transformers by default
- [react-demo-plugin]: enable common shiki transformers
- [docs-plugin]: add initial shiki-preview-blocks transformer
- [docs-plugin]: add shiki-transformer-code-attribute

### Bug Fixes

- restrict plugin scope to avoid duplicate init
- [docs-plugin]: trigger full reload on frontmatter/config changes
- force reload module when mdx changes to update toc
- [plugin-hmr]: only invalidate associated modules

### Miscellaneous Chores

- [remark-code-tabs]: update jsdoc comment with example
- migrate change-case to @qualcomm-ui/utils/change-case
- remove legacy object key in test config
- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common, @qualcomm-ui/utils]

## 2.0.0

Nov 19th, 2025

### BREAKING CHANGES

- [react-demo-plugin]: plugin scope reduced to syntax highlighting for demo files

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 1.1.0

Nov 17th, 2025

### Features

- [search]: add rich text metadata to search index

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common]

## 1.0.3

Nov 13th, 2025

### Bug Fixes

- add stub ts files for npm ts badge

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common, @qualcomm-ui/utils]

## 1.0.2

Nov 12th, 2025

### Bug Fixes

- react readme url

### Miscellaneous Chores

- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common, @qualcomm-ui/utils]

## 1.0.1

Nov 12th, 2025

### Miscellaneous Chores

- add missing package licenses
- add per-package readmes
- **deps:** update dependencies [@qualcomm-ui/mdx-common, @qualcomm-ui/typedoc-common, @qualcomm-ui/utils]
