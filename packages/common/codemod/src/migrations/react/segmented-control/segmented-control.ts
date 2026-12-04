// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {glob} from "glob"
import {readFile, writeFile} from "node:fs/promises"
import {
  type ImportSpecifier,
  type JsxAttribute,
  type JsxElement,
  type JsxOpeningElement,
  type JsxSelfClosingElement,
  Node,
  type SourceFile,
  SyntaxKind,
} from "ts-morph"

import {
  describeSegmentedControlResult,
  getSegmentedControlStatus,
  HEADLESS_REPLACEMENTS,
  QDS_SEGMENTED_CONTROL_MODULE,
  renameModuleImports,
  renameQdsTypes,
  reportHeadlessImports,
  retargetModule,
  retargetQdsTypes,
  type SegmentedControlResult,
} from "../../shared/segmented-control.js"
import {
  addSpecifiers,
  applyEdits,
  type Edit,
  getImportedLocals,
  getTopLevelBindings,
  parseSource,
  referencesModule,
  renameReferences,
} from "../../shared/source-edits.js"
import type {Codemod, CodemodFileResult} from "../../types.js"

const SEGMENTED_CONTROL_MODULE = "@qualcomm-ui/react/segmented-control"
const SEGMENT_GROUP_MODULE = "@qualcomm-ui/react/segment-group"

const COMPONENT = "SegmentedControl"
const REPLACEMENT = "SegmentGroup"
/** The local name for SegmentGroup when `SegmentGroup` is already bound. */
const REPLACEMENT_ALIAS = "QuiSegmentGroup"

/**
 * `@qualcomm-ui/react/segmented-control` exports, other than the component
 * itself, to their `@qualcomm-ui/react/segment-group` replacements.
 */
const RENAMES: Readonly<Record<string, string>> = {
  QdsSegmentedControlContextProvider: "QdsSegmentGroupContextProvider",
  SegmentedControlHiddenInputProps: "SegmentGroupHiddenInputProps",
  SegmentedControlItemProps: "SegmentGroupItemProps",
  SegmentedControlItemRootProps: "SegmentGroupItemRootProps",
  SegmentedControlItemTextProps: "SegmentGroupItemTextProps",
  SegmentedControlRootProps: "SegmentGroupRootProps",
  useQdsSegmentedControlContext: "useQdsSegmentGroupContext",
}

const REPLACEMENT_NAMES = new Set([REPLACEMENT, ...Object.values(RENAMES)])

const MEMBERS = new Set(["HiddenInput", "Item", "ItemRoot", "ItemText", "Root"])

type JsxTag = JsxOpeningElement | JsxSelfClosingElement

/**
 * Returns the member of `local` that the tag renders, e.g. `Root` for
 * `<SegmentedControl.Root>`.
 */
function getMember(tag: JsxTag, local: string): string | undefined {
  const name = tag.getTagNameNode()
  return Node.isPropertyAccessExpression(name) &&
    name.getExpression().getText() === local &&
    MEMBERS.has(name.getName())
    ? name.getName()
    : undefined
}

function getAttribute(tag: JsxTag, name: string): JsxAttribute | undefined {
  return tag
    .getAttributes()
    .find(
      (attribute): attribute is JsxAttribute =>
        Node.isJsxAttribute(attribute) &&
        attribute.getNameNode().getText() === name,
    )
}

/**
 * Removes an attribute along with the whitespace before it.
 */
function removeAttribute(attribute: Node, content: string): Edit {
  let start = attribute.getStart()
  while (start > 0 && /\s/.test(content[start - 1])) {
    start--
  }
  return {end: attribute.getEnd(), start, text: ""}
}

function unwrap(node: Node | undefined): Node | undefined {
  while (
    Node.isParenthesizedExpression(node) ||
    Node.isAsExpression(node) ||
    Node.isSatisfiesExpression(node)
  ) {
    node = node.getExpression()
  }
  return node
}

function isNullish(node: Node | undefined): boolean {
  return (
    Node.isNullLiteral(node) ||
    (Node.isIdentifier(node) && node.getText() === "undefined")
  )
}

/**
 * Returns the edit that converts a `string[]` value to SegmentGroup's
 * `string`, or the reason it can't be converted. `null` and `undefined` are
 * valid for both components, so they're left unchanged.
 */
function convertValue(
  attribute: JsxAttribute,
  content: string,
): Edit | null | string {
  const name = attribute.getNameNode().getText()
  const initializer = attribute.getInitializer()
  const expression = Node.isJsxExpression(initializer)
    ? unwrap(initializer.getExpression())
    : undefined
  if (isNullish(expression)) {
    return null
  }
  if (!Node.isArrayLiteralExpression(expression)) {
    return `has a ${name} that isn't an array literal, and SegmentGroup's ${name} is a string instead of a string[]`
  }
  const elements = expression.getElements()
  if (!elements.length) {
    return removeAttribute(attribute, content)
  }
  const [element] = elements
  if (
    elements.length > 1 ||
    !(
      Node.isStringLiteral(element) ||
      Node.isNoSubstitutionTemplateLiteral(element)
    )
  ) {
    return elements.length > 1
      ? `has a ${name} with more than one entry, which SegmentGroup doesn't support`
      : `has a ${name} entry that isn't a string literal, and SegmentGroup's ${name} is a string instead of a string[]`
  }
  const value = element.getLiteralValue()
  return {
    end: initializer!.getEnd(),
    start: initializer!.getStart(),
    // JSX attribute strings don't support escapes, and decode entities.
    text: /["&\n]/.test(value) ? `{${element.getText()}}` : `"${value}"`,
  }
}

/**
 * Returns the reason a Root must stay a SegmentedControl, or the edits that
 * convert its props.
 */
function analyzeRoot(tag: JsxTag, content: string): Edit[] | string {
  if (
    tag
      .getAttributes()
      .some((attribute) => Node.isJsxSpreadAttribute(attribute))
  ) {
    return "spreads props, which can set multiple or a string[] value"
  }
  const edits: Edit[] = []
  const multiple = getAttribute(tag, "multiple")
  if (multiple) {
    const initializer = multiple.getInitializer()
    const isFalse =
      Node.isJsxExpression(initializer) &&
      unwrap(initializer.getExpression())?.getKind() === SyntaxKind.FalseKeyword
    if (!isFalse) {
      return "is multi-select, which SegmentGroup doesn't support"
    }
    edits.push(removeAttribute(multiple, content))
  }
  if (getAttribute(tag, "onValueChange")) {
    return "has onValueChange, which receives a string or null in SegmentGroup instead of a string[]"
  }
  for (const name of ["defaultValue", "value"]) {
    const attribute = getAttribute(tag, name)
    if (!attribute) {
      continue
    }
    const edit = convertValue(attribute, content)
    if (typeof edit === "string") {
      return edit
    }
    if (edit) {
      edits.push(edit)
    }
  }
  return edits
}

/**
 * Returns the children that replace an Item's `text` prop.
 */
function getTextChildren(attribute: JsxAttribute): string | undefined {
  const initializer = attribute.getInitializer()
  if (Node.isStringLiteral(initializer)) {
    const raw = initializer.getText().slice(1, -1)
    if (!raw) {
      return undefined
    }
    // JSX text can't contain braces or angle brackets, and trims whitespace
    // around line breaks.
    return /^[^{}<>\n]+$/.test(raw) && raw.trim() === raw
      ? raw
      : `{${JSON.stringify(raw)}}`
  }
  if (Node.isJsxExpression(initializer) && initializer.getExpression()) {
    return initializer.getText()
  }
  return undefined
}

/**
 * Moves an Item's `text` prop into its children. Self-closing items get a
 * closing tag.
 */
function moveTextToChildren(
  tag: JsxTag,
  closingName: string,
  content: string,
  edits: Edit[],
): void {
  const text = getAttribute(tag, "text")
  if (!text) {
    return
  }
  edits.push(removeAttribute(text, content))
  const children = getTextChildren(text)
  if (!children) {
    return
  }
  if (Node.isJsxOpeningElement(tag)) {
    edits.push({end: tag.getEnd(), start: tag.getEnd(), text: children})
    return
  }
  const end = tag.getEnd()
  const slash = end - 2
  let start = slash
  while (
    start > 0 &&
    (content[start - 1] === " " || content[start - 1] === "\t")
  ) {
    start--
  }
  if (content[start - 1] === "\n") {
    // The `/>` is on its own line, so the children and closing tag are too.
    const indent = content.slice(start, slash)
    edits.push({
      end,
      start: slash,
      text: `>\n${indent}  ${children}\n${indent}</${closingName}>`,
    })
  } else {
    edits.push({end, start, text: `>${children}</${closingName}>`})
  }
}

/**
 * Returns the closest ancestor element that renders one of `members`.
 */
function findAncestor(
  node: Node,
  local: string,
  members: ReadonlySet<string>,
): JsxElement | undefined {
  for (let parent = node.getParent(); parent; parent = parent.getParent()) {
    if (Node.isJsxElement(parent) && parent.getOpeningElement() !== node) {
      const member = getMember(parent.getOpeningElement(), local)
      if (member && members.has(member)) {
        return parent
      }
    }
  }
  return undefined
}

const ROOT = new Set(["Root"])
const ROOT_OR_ITEM_ROOT = new Set(["ItemRoot", "Root"])

/**
 * Returns the element that a tag belongs to, the JSX element for an opening
 * tag, or the tag itself if it's self-closing.
 */
function getElement(tag: JsxTag): Node {
  return Node.isJsxOpeningElement(tag) ? tag.getParentOrThrow() : tag
}

/**
 * Returns the local name for SegmentGroup, or `undefined` if every candidate is
 * already bound.
 */
function resolveTarget(
  specifier: ImportSpecifier,
  bindings: ReadonlySet<string>,
  existing: string | undefined,
  keepsComponent: boolean,
): string | undefined {
  if (existing) {
    // Reuse the existing import, which the move then deduplicates.
    return existing
  }
  const local = (specifier.getAliasNode() ?? specifier.getNameNode()).getText()
  if (!keepsComponent) {
    // The import is renamed in place, so it keeps an alias or a taken name.
    return specifier.getAliasNode() || bindings.has(REPLACEMENT)
      ? local
      : REPLACEMENT
  }
  if (!bindings.has(REPLACEMENT)) {
    return REPLACEMENT
  }
  return bindings.has(REPLACEMENT_ALIAS) ? undefined : REPLACEMENT_ALIAS
}

/**
 * Replaces the SegmentedControl elements with SegmentGroup elements, except
 * for the Roots that SegmentGroup can't represent and their descendants.
 * Returns the number of elements replaced.
 */
function replaceComponents(
  sourceFile: SourceFile,
  edits: Edit[],
  manual: string[],
): number {
  const content = sourceFile.getFullText()
  const bindings = getTopLevelBindings(sourceFile)
  const existing = getImportedLocals(
    sourceFile,
    SEGMENT_GROUP_MODULE,
    false,
  ).get(REPLACEMENT)
  const tags = [
    ...sourceFile.getDescendantsOfKind(SyntaxKind.JsxOpeningElement),
    ...sourceFile.getDescendantsOfKind(SyntaxKind.JsxSelfClosingElement),
  ]
  let replaced = 0

  for (const decl of sourceFile.getImportDeclarations()) {
    if (
      decl.getModuleSpecifierValue() !== SEGMENTED_CONTROL_MODULE ||
      decl.getNamespaceImport()
    ) {
      continue
    }
    for (const specifier of decl.getNamedImports()) {
      if (specifier.getName() !== COMPONENT) {
        continue
      }
      const localNode = specifier.getAliasNode() ?? specifier.getNameNode()
      const local = localNode.getText()
      const isType = decl.isTypeOnly() || specifier.isTypeOnly()

      const kept = new Map<Node, string>()
      const rootEdits = new Map<Node, Edit[]>()
      for (const tag of tags) {
        if (getMember(tag, local) !== "Root") {
          continue
        }
        const result = analyzeRoot(tag, content)
        if (typeof result === "string") {
          kept.set(getElement(tag), result)
        } else {
          rootEdits.set(getElement(tag), result)
        }
      }

      const target = resolveTarget(specifier, bindings, existing, kept.size > 0)
      if (!target) {
        manual.push(
          `the file already declares ${REPLACEMENT} and ${REPLACEMENT_ALIAS}, import ${REPLACEMENT} from "${SEGMENT_GROUP_MODULE}" under another name and replace ${local} manually`,
        )
        continue
      }

      const migrated: JsxTag[] = []
      for (const tag of tags) {
        const member = getMember(tag, local)
        if (!member) {
          continue
        }
        const line = tag.getStartLineNumber()
        const tagText = `<${local}.${member}>`
        if (member === "Root") {
          const reason = kept.get(getElement(tag))
          if (reason) {
            manual.push(
              `${tagText} on line ${line} ${reason}, so it was left unchanged`,
            )
            continue
          }
          edits.push(...rootEdits.get(getElement(tag))!)
          if (getAttribute(tag, "variant")) {
            manual.push(
              `remove variant from ${tagText} on line ${line}, SegmentGroup only supports emphasis`,
            )
          }
        } else {
          const root = findAncestor(tag, local, ROOT)
          if (root && kept.has(root)) {
            continue
          }
          const orphan = ["Item", "ItemRoot"].includes(member)
            ? !root
            : !findAncestor(tag, local, ROOT_OR_ITEM_ROOT)
          if (orphan) {
            manual.push(
              `${tagText} on line ${line} has no ${local}.Root in this file, check that it's rendered within a SegmentGroup.Root`,
            )
          }
          if (member === "Item") {
            moveTextToChildren(tag, `${target}.Item`, content, edits)
          }
        }
        migrated.push(tag)
        replaced++
      }

      if (!kept.size) {
        if (target !== local) {
          renameReferences(localNode, local, target, edits)
        }
        edits.push({
          end: specifier.getEnd(),
          start: specifier.getNameNode().getStart(),
          text:
            target === REPLACEMENT
              ? REPLACEMENT
              : `${REPLACEMENT} as ${target}`,
        })
        for (const reference of localNode
          .asKindOrThrow(SyntaxKind.Identifier)
          .findReferencesAsNodes()) {
          const parent = reference.getParent()
          if (
            reference.getSourceFile() !== sourceFile ||
            reference.getFirstAncestorByKind(SyntaxKind.ImportDeclaration) ||
            isType ||
            Node.isQualifiedName(parent) ||
            Node.isTypeQuery(parent) ||
            (Node.isPropertyAccessExpression(parent) &&
              (Node.isJsxOpeningElement(parent.getParent()) ||
                Node.isJsxSelfClosingElement(parent.getParent()) ||
                Node.isJsxClosingElement(parent.getParent())))
          ) {
            continue
          }
          manual.push(
            `${target} on line ${reference.getStartLineNumber()} isn't rendered as JSX, move Item's text to its children and convert string[] values to strings where it's rendered`,
          )
        }
        continue
      }

      // Kept Roots still use SegmentedControl, so SegmentGroup gets its own
      // import and only the migrated elements are renamed.
      for (const tag of migrated) {
        const tagNames = [tag.getTagNameNode()]
        if (Node.isJsxOpeningElement(tag)) {
          const closing = tag
            .getParentIfKind(SyntaxKind.JsxElement)
            ?.getClosingElement()
          if (closing) {
            tagNames.push(closing.getTagNameNode())
          }
        }
        for (const name of tagNames) {
          const expression = name
            .asKindOrThrow(SyntaxKind.PropertyAccessExpression)
            .getExpression()
          edits.push({
            end: expression.getEnd(),
            start: expression.getStart(),
            text: target,
          })
        }
      }
      if (migrated.length && !existing) {
        const edit = addSpecifiers(decl, [
          {
            alias: target === REPLACEMENT ? undefined : target,
            name: REPLACEMENT,
          },
        ])
        if (edit) {
          edits.push(edit)
        }
      }
    }
  }

  return replaced
}

/**
 * Replaces the deprecated SegmentedControl with SegmentGroup, moves Item's
 * `text` prop to its children, converts `string[]` values to strings, and moves
 * the imports to `@qualcomm-ui/react/segment-group` and
 * `@qualcomm-ui/qds-core/segment-group`. Roots that SegmentGroup can't
 * represent stay SegmentedControls and are reported. Edited code isn't
 * reformatted.
 */
export function transformReactSegmentedControl(
  content: string,
  filePath = "file.tsx",
): SegmentedControlResult {
  const sourceFile = parseSource(content, filePath)
  if (
    !referencesModule(
      sourceFile,
      (module) =>
        module === SEGMENTED_CONTROL_MODULE ||
        module === QDS_SEGMENTED_CONTROL_MODULE ||
        Object.hasOwn(HEADLESS_REPLACEMENTS, module),
    )
  ) {
    return {content, manual: [], replaced: 0, status: "skipped"}
  }

  const edits: Edit[] = []
  const manual: string[] = []
  reportHeadlessImports(sourceFile, manual)
  const replaced = replaceComponents(sourceFile, edits, manual)
  renameModuleImports(
    sourceFile,
    SEGMENTED_CONTROL_MODULE,
    SEGMENT_GROUP_MODULE,
    RENAMES,
    edits,
    manual,
    (name) => name === COMPONENT,
  )
  renameQdsTypes(sourceFile, edits, manual)

  let result = applyEdits(content, edits)
  result = retargetModule(
    result,
    filePath,
    SEGMENTED_CONTROL_MODULE,
    SEGMENT_GROUP_MODULE,
    RENAMES,
    REPLACEMENT_NAMES,
    manual,
  )
  result = retargetQdsTypes(result, filePath, manual)

  return {
    content: result,
    manual,
    replaced,
    status: getSegmentedControlStatus(content, result, manual),
  }
}

export const reactSegmentedControl: Codemod<"@qualcomm-ui/react"> = {
  name: "segmented-control",
  noMatchMessage: "no imports of SegmentedControl found, nothing to change",
  run: async ({cwd, dryRun}) => {
    const files = await glob("**/*.{ts,tsx,mts,cts,js,jsx,mjs,cjs}", {
      absolute: true,
      cwd,
      ignore: [
        "**/node_modules/**",
        "**/dist/**",
        "**/build/**",
        "**/coverage/**",
        "**/.react-router/**",
      ],
      nodir: true,
    })

    const results: CodemodFileResult[] = []
    for (const file of files.sort()) {
      const original = await readFile(file, "utf-8")
      if (!original.includes("/segmented-control")) {
        continue
      }
      const result = transformReactSegmentedControl(original, file)
      if (result.status === "skipped") {
        continue
      }
      if (result.content !== original && !dryRun) {
        await writeFile(file, result.content, "utf-8")
      }
      results.push({
        file,
        message: describeSegmentedControlResult(
          result,
          dryRun,
          "doesn't import SegmentedControl, ignored",
        ),
        status: result.status,
      })
    }
    return results
  },
  title: "Replace SegmentedControl with SegmentGroup",
  versions: {
    "@qualcomm-ui/react": {from: 2, to: 2},
  },
}
