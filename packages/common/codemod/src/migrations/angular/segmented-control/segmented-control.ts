// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  type AST,
  ASTWithSource,
  Interpolation,
  LiteralArray,
  LiteralPrimitive,
  ParenthesizedExpression,
  parseTemplate,
  type ParseSourceSpan,
  type TmplAstBoundAttribute,
  type TmplAstElement,
  TmplAstRecursiveVisitor,
  TmplAstText,
  TmplAstTextAttribute,
  tmplAstVisitAll,
} from "@angular/compiler"
import {glob} from "glob"
import {readFile, writeFile} from "node:fs/promises"
import {dirname, resolve} from "node:path"
import {type Decorator, Node, type SourceFile, SyntaxKind} from "ts-morph"

import {
  describeSegmentedControlResult,
  getSegmentedControlStatus,
  HEADLESS_REPLACEMENTS,
  QDS_SEGMENTED_CONTROL_MODULE,
  renameQdsTypes,
  reportHeadlessImports,
  retargetQdsTypes,
  type SegmentedControlResult,
} from "../../shared/segmented-control.js"
import {
  applyEdits,
  type Edit,
  getAttributeSeparator,
  getLineNumber,
  getTopLevelBindings,
  moveNamedImports,
  parseSource,
  referencesModule,
} from "../../shared/source-edits.js"
import type {Codemod, CodemodFileResult} from "../../types.js"
import {
  appendToList,
  ensureNamedImport,
  getImportedLocal,
  getPropertyInitializer,
  removeArrayElement,
} from "../shared/decorator-edits.js"
import {findInput} from "../shared/template-edits.js"

const SEGMENTED_CONTROL_MODULE = "@qualcomm-ui/angular/segmented-control"
const SEGMENT_GROUP_MODULE = "@qualcomm-ui/angular/segment-group"
const NG_MODULE = "SegmentedControlModule"
const REPLACEMENT_NG_MODULE = "SegmentGroupModule"

const ROOT = "q-segmented-control"
const ITEM = "q-segmented-control-item"
const ITEM_ROOT = "q-segmented-control-item-root"
const ITEM_TEXT = "q-segmented-control-item-text"

/** SegmentedControl selectors to their SegmentGroup replacements. */
const SELECTORS: Readonly<Record<string, string>> = {
  "q-segmented-control": "q-segment-group",
  "q-segmented-control-hidden-input": "q-segment-group-hidden-input",
  "q-segmented-control-item": "q-segment-group-item",
  "q-segmented-control-item-icon": "q-start-icon",
  "q-segmented-control-item-root": "q-segment-group-item-root",
  "q-segmented-control-item-text": "q-segment-group-item-text",
}

/**
 * The other `@qualcomm-ui/angular/segmented-control` exports, to their
 * `@qualcomm-ui/angular/segment-group` replacements. Their APIs differ, so
 * they're reported instead of replaced.
 */
const EXPORT_REPLACEMENTS: Readonly<Record<string, string>> = {
  provideQdsSegmentedControlContext: "provideQdsSegmentGroupContext",
  QDS_SEGMENTED_CONTROL_CONTEXT: "QDS_SEGMENT_GROUP_CONTEXT",
  QdsSegmentedControlContextService: "QdsSegmentGroupContextService",
  SegmentedControlDirective: "SegmentGroupDirective",
  SegmentedControlHiddenInputDirective: "SegmentGroupHiddenInputDirective",
  SegmentedControlItemComponent: "SegmentGroupItemComponent",
  SegmentedControlItemRootDirective: "SegmentGroupItemRootDirective",
  SegmentedControlItemTextDirective: "SegmentGroupItemTextDirective",
  useQdsSegmentedControlContext: "useQdsSegmentGroupContext",
}

/**
 * Characters that start markup, interpolations, ICU expressions, or
 * control-flow blocks in Angular text content.
 */
const TEXT_ESCAPES: Readonly<Record<string, string>> = {
  "<": "&lt;",
  "@": "&#64;",
  "{": "&#123;",
  "}": "&#125;",
}

export interface TemplateUsage {
  /**
   * Whether the template couldn't be migrated, so it still uses
   * SegmentedControl.
   */
  failed: boolean
  /** Whether the template still uses SegmentedControl after the migration. */
  usesSegmentedControl: boolean
  /** Whether the template uses SegmentGroup after the migration. */
  usesSegmentGroup: boolean
}

interface TemplateMigration extends TemplateUsage {
  replaced: number
}

export interface SegmentedControlTemplateResult
  extends SegmentedControlResult, TemplateUsage {}

export interface SegmentedControlSourceResult extends SegmentedControlResult {
  /** Whether the file's inline templates still use SegmentedControl. */
  usesSegmentedControl: boolean
}

/**
 * Returns the usage of the external template at `templateUrl`, or `undefined`
 * if the template can't be found.
 */
export type TemplateResolver = (
  templateUrl: string,
) => TemplateUsage | undefined

interface FoundElement {
  element: TmplAstElement
  /** The closest item or item root ancestor. */
  item: FoundElement | undefined
  /** The closest root ancestor. */
  root: FoundElement | undefined
  selector: TmplAstTextAttribute
}

class SegmentedControlVisitor extends TmplAstRecursiveVisitor {
  readonly found: FoundElement[] = []
  private readonly items: FoundElement[] = []
  private readonly roots: FoundElement[] = []

  // Structural directives (`*ngIf`) wrap their element in a template node that
  // copies the element's attributes, so only element nodes are inspected.
  override visitElement(element: TmplAstElement): void {
    const selector = element.attributes.find(({name}) =>
      Object.hasOwn(SELECTORS, name),
    )
    if (!selector) {
      super.visitElement(element)
      return
    }
    const found: FoundElement = {
      element,
      item: this.items[this.items.length - 1],
      root: this.roots[this.roots.length - 1],
      selector,
    }
    this.found.push(found)
    const stack =
      selector.name === ROOT
        ? this.roots
        : selector.name === ITEM || selector.name === ITEM_ROOT
          ? this.items
          : undefined
    stack?.push(found)
    super.visitElement(element)
    stack?.pop()
  }
}

function unwrapExpression(ast: AST): AST {
  let node = ast instanceof ASTWithSource ? ast.ast : ast
  while (node instanceof ParenthesizedExpression) {
    node = node.expression
  }
  return node
}

/**
 * Removes an attribute along with the whitespace before it.
 */
function removeAttribute(span: ParseSourceSpan, template: string): Edit {
  let start = span.start.offset
  while (start > 0 && /\s/.test(template[start - 1])) {
    start--
  }
  return {end: span.end.offset, start, text: ""}
}

/**
 * Returns the edits that convert a root's inputs to SegmentGroup's, or the
 * reason it must stay a SegmentedControl.
 */
function analyzeRoot(
  element: TmplAstElement,
  template: string,
): Edit[] | string {
  const edits: Edit[] = []
  const multiple = findInput(element, "multiple")
  if (multiple) {
    const isFalse =
      multiple instanceof TmplAstTextAttribute
        ? multiple.value === "false"
        : (() => {
            const ast = unwrapExpression(multiple.value)
            return ast instanceof LiteralPrimitive && ast.value === false
          })()
    if (!isFalse) {
      return "is multi-select, which SegmentGroup doesn't support"
    }
    edits.push(removeAttribute(multiple.sourceSpan, template))
  }
  if (
    element.outputs.some(
      ({name}) => name === "valueChanged" || name === "valueChange",
    )
  ) {
    return "has (valueChanged), which emits a string or null in SegmentGroup instead of a string[]"
  }
  if (findInput(element, "value")) {
    return "binds value, which SegmentGroup replaces with ngModel or a form control"
  }

  const defaultValue = findInput(element, "defaultValue")
  if (!defaultValue || defaultValue instanceof TmplAstTextAttribute) {
    return edits
  }
  const ast = unwrapExpression(defaultValue.value)
  if (
    ast instanceof LiteralPrimitive &&
    (ast.value === null || ast.value === undefined)
  ) {
    return edits
  }
  if (!(ast instanceof LiteralArray)) {
    return "has a defaultValue that isn't an array literal, and SegmentGroup's defaultValue is a string instead of a string[]"
  }
  if (!ast.expressions.length) {
    edits.push(removeAttribute(defaultValue.sourceSpan, template))
    return edits
  }
  if (ast.expressions.length > 1) {
    return "has a defaultValue with more than one entry, which SegmentGroup doesn't support"
  }
  const entry = unwrapExpression(ast.expressions[0])
  if (!(entry instanceof LiteralPrimitive) || typeof entry.value !== "string") {
    return "has a defaultValue entry that isn't a string literal, and SegmentGroup's defaultValue is a string instead of a string[]"
  }
  edits.push({
    end: defaultValue.sourceSpan.end.offset,
    start: defaultValue.sourceSpan.start.offset,
    // The entry's source keeps any entities, so it's valid inside the quotes.
    text: /^[^"&{}]*$/.test(entry.value)
      ? `defaultValue="${entry.value}"`
      : `[defaultValue]="${template.slice(entry.sourceSpan.start, entry.sourceSpan.end)}"`,
  })
  return edits
}

/**
 * Returns the content that replaces an item's `text` input.
 */
function getTextContent(
  input: TmplAstTextAttribute | TmplAstBoundAttribute,
  template: string,
): string | undefined {
  const raw = input.valueSpan
    ? template.slice(input.valueSpan.start.offset, input.valueSpan.end.offset)
    : ""
  if (input instanceof TmplAstTextAttribute) {
    return raw
      ? raw.replace(/[<@{}]/g, (char) => TEXT_ESCAPES[char])
      : undefined
  }
  if (unwrapExpression(input.value) instanceof Interpolation) {
    return raw || undefined
  }
  return raw.trim() ? `{{ ${raw.trim()} }}` : undefined
}

/**
 * Appends content to an element, after its existing children.
 */
function appendContent(
  element: TmplAstElement,
  content: string,
  template: string,
  edits: Edit[],
): void {
  if (element.isSelfClosing || !element.endSourceSpan) {
    const end = element.startSourceSpan.end.offset
    let start = end - 2
    while (start > 0 && /[ \t]/.test(template[start - 1])) {
      start--
    }
    edits.push({end, start, text: `>${content}</${element.name}>`})
    return
  }
  const children = element.children.filter(
    (child) => !(child instanceof TmplAstText && !child.value.trim()),
  )
  if (!children.length) {
    edits.push({
      end: element.endSourceSpan.start.offset,
      start: element.startSourceSpan.end.offset,
      text: content,
    })
    return
  }
  const last = children[children.length - 1]
  const offset = last.sourceSpan.end.offset
  edits.push({
    end: offset,
    start: offset,
    text: `${getAttributeSeparator(template, last.sourceSpan.start.offset)}${content}`,
  })
}

/**
 * Collects the edits for a template, offset by its position in the file.
 */
function collectTemplateEdits(
  template: string,
  offset: number,
  fileContent: string,
  filePath: string,
  edits: Edit[],
  manual: string[],
): TemplateMigration {
  const parsed = parseTemplate(template, filePath, {preserveWhitespaces: true})
  if (parsed.errors?.length) {
    const [error] = parsed.errors
    manual.push(
      `the template on line ${getLineNumber(fileContent, offset + error.span.start.offset)} couldn't be parsed (${error.msg}), update it manually`,
    )
    return {
      failed: true,
      replaced: 0,
      usesSegmentedControl: true,
      usesSegmentGroup: false,
    }
  }

  const visitor = new SegmentedControlVisitor()
  tmplAstVisitAll(visitor, parsed.nodes)

  const kept = new Map<FoundElement, string>()
  const rootEdits = new Map<FoundElement, Edit[]>()
  for (const found of visitor.found) {
    if (found.selector.name === ROOT) {
      const result = analyzeRoot(found.element, template)
      if (typeof result === "string") {
        kept.set(found, result)
      } else {
        rootEdits.set(found, result)
      }
    }
  }

  const templateEdits: Edit[] = []
  let replaced = 0
  let usesSegmentedControl = false
  for (const found of visitor.found) {
    const {element, selector} = found
    const name = selector.name
    const line = getLineNumber(
      fileContent,
      offset + element.startSourceSpan.start.offset,
    )
    const tag = `<${element.name} ${name}>`

    if (name === ROOT) {
      const reason = kept.get(found)
      if (reason) {
        manual.push(
          `${tag} on line ${line} ${reason}, so it was left unchanged`,
        )
        usesSegmentedControl = true
        continue
      }
      templateEdits.push(...rootEdits.get(found)!)
      if (findInput(element, "variant")) {
        manual.push(
          `remove variant from ${tag} on line ${line}, q-segment-group only supports emphasis`,
        )
      }
    } else {
      if (found.root && kept.has(found.root)) {
        usesSegmentedControl = true
        continue
      }
      if ((name === ITEM || name === ITEM_ROOT) && !found.root) {
        manual.push(
          `${tag} on line ${line} has no ${ROOT} ancestor in this template, check that it's rendered within a q-segment-group`,
        )
      }
      if (name === ITEM) {
        const text = findInput(element, "text")
        if (text) {
          templateEdits.push(removeAttribute(text.sourceSpan, template))
          const content = getTextContent(text, template)
          if (content) {
            appendContent(element, content, template, templateEdits)
          }
        }
      }
      if (name === ITEM_TEXT && found.item?.selector.name === ITEM) {
        manual.push(
          `${tag} on line ${line} is inside a ${ITEM}, move its text into the item and remove it, since q-segment-group-item already wraps its content in a q-segment-group-item-text`,
        )
      }
    }

    const key = selector.keySpan ?? selector.sourceSpan
    templateEdits.push({
      end: key.end.offset,
      start: key.start.offset,
      text: SELECTORS[name],
    })
    replaced++
  }

  for (const edit of templateEdits) {
    edits.push({
      end: edit.end + offset,
      start: edit.start + offset,
      text: edit.text,
    })
  }
  return {
    failed: false,
    replaced,
    usesSegmentedControl,
    usesSegmentGroup: replaced > 0 || /\bq-segment-group\b/.test(template),
  }
}

/**
 * Replaces the SegmentedControl selectors in an external template (`.html`)
 * with SegmentGroup selectors, except for the roots that SegmentGroup can't
 * represent and their descendants.
 */
export function transformAngularTemplate(
  content: string,
  filePath = "template.html",
): SegmentedControlTemplateResult {
  if (!content.includes(ROOT)) {
    return {
      content,
      failed: false,
      manual: [],
      replaced: 0,
      status: "skipped",
      usesSegmentedControl: false,
      usesSegmentGroup: /\bq-segment-group\b/.test(content),
    }
  }
  const edits: Edit[] = []
  const manual: string[] = []
  const migration = collectTemplateEdits(
    content,
    0,
    content,
    filePath,
    edits,
    manual,
  )
  const result = applyEdits(content, edits)
  return {
    content: result,
    failed: migration.failed,
    manual,
    replaced: migration.replaced,
    status: getSegmentedControlStatus(content, result, manual),
    usesSegmentedControl: migration.usesSegmentedControl,
    usesSegmentGroup: migration.usesSegmentGroup,
  }
}

interface ComponentTemplate extends Omit<TemplateUsage, "failed"> {
  /**
   * Why the codemod can't tell which components the template uses: it
   * couldn't be migrated, or it couldn't be read.
   */
  blocked?: "failed" | "unreadable"
}

/**
 * Migrates the inline template of each `@Component`, or looks up its external
 * template.
 */
function collectComponentTemplates(
  sourceFile: SourceFile,
  resolveTemplate: TemplateResolver,
  edits: Edit[],
  manual: string[],
): {replaced: number; templates: Map<Decorator, ComponentTemplate>} {
  const content = sourceFile.getFullText()
  const filePath = sourceFile.getFilePath()
  const templates = new Map<Decorator, ComponentTemplate>()
  const unused = {usesSegmentedControl: false, usesSegmentGroup: false}
  let replaced = 0

  for (const decorator of sourceFile.getDescendantsOfKind(
    SyntaxKind.Decorator,
  )) {
    const [options] = decorator.getArguments()
    if (
      decorator.getName() !== "Component" ||
      !Node.isObjectLiteralExpression(options)
    ) {
      continue
    }

    const template = getPropertyInitializer(options, "template")
    if (template) {
      const mentionsSelector = template.getText().includes(ROOT)
      const line = template.getStartLineNumber()
      if (
        !Node.isStringLiteral(template) &&
        !Node.isNoSubstitutionTemplateLiteral(template)
      ) {
        if (mentionsSelector) {
          manual.push(
            `the template on line ${line} isn't a plain string, update it manually`,
          )
        }
        templates.set(decorator, {
          ...unused,
          blocked: mentionsSelector ? "failed" : "unreadable",
        })
        continue
      }
      if (!mentionsSelector) {
        templates.set(decorator, {
          ...unused,
          usesSegmentGroup: /\bq-segment-group\b/.test(template.getText()),
        })
        continue
      }
      // Template offsets map to the file only if the raw text is the template.
      const raw = template.getText().slice(1, -1)
      if (raw !== template.getLiteralValue()) {
        manual.push(
          `the template on line ${line} contains escape sequences, update it manually`,
        )
        templates.set(decorator, {...unused, blocked: "failed"})
        continue
      }
      const migration = collectTemplateEdits(
        raw,
        template.getStart() + 1,
        content,
        filePath,
        edits,
        manual,
      )
      replaced += migration.replaced
      templates.set(decorator, {
        blocked: migration.failed ? "failed" : undefined,
        usesSegmentedControl: migration.usesSegmentedControl,
        usesSegmentGroup: migration.usesSegmentGroup,
      })
      continue
    }

    const templateUrl = getPropertyInitializer(options, "templateUrl")
    const usage =
      Node.isStringLiteral(templateUrl) ||
      Node.isNoSubstitutionTemplateLiteral(templateUrl)
        ? resolveTemplate(templateUrl.getLiteralValue())
        : undefined
    templates.set(decorator, {
      blocked: !usage ? "unreadable" : usage.failed ? "failed" : undefined,
      usesSegmentedControl: !!usage?.usesSegmentedControl,
      usesSegmentGroup: !!usage?.usesSegmentGroup,
    })
  }

  return {replaced, templates}
}

/**
 * Replaces the SegmentedControl selectors in the inline templates of a
 * TypeScript file with SegmentGroup selectors, and `SegmentedControlModule` in
 * `imports` and `exports` arrays with `SegmentGroupModule`. Arrays keep
 * `SegmentedControlModule` beside `SegmentGroupModule` while their component's
 * template still uses SegmentedControl. Edited imports and attributes aren't
 * reformatted.
 *
 * @param resolveTemplate looks up the usage of a component's `templateUrl`,
 * which is relative to this file. Without it, external templates are treated
 * as unreadable.
 * @param projectUsesSegmentedControl whether any template in the project still
 * uses SegmentedControl. Arrays outside `@Component`, such as `@NgModule`
 * imports, keep `SegmentedControlModule` when it's set.
 */
export function transformAngularSource(
  content: string,
  filePath = "file.ts",
  resolveTemplate: TemplateResolver = () => undefined,
  projectUsesSegmentedControl = false,
): SegmentedControlSourceResult {
  const sourceFile = parseSource(content, filePath)
  const edits: Edit[] = []
  const manual: string[] = []

  const moduleImports = sourceFile
    .getImportDeclarations()
    .filter(
      (decl) => decl.getModuleSpecifierValue() === SEGMENTED_CONTROL_MODULE,
    )
  const reExports = sourceFile
    .getExportDeclarations()
    .filter(
      (decl) => decl.getModuleSpecifierValue() === SEGMENTED_CONTROL_MODULE,
    )

  const collected = collectComponentTemplates(
    sourceFile,
    resolveTemplate,
    edits,
    manual,
  )
  const {templates} = collected
  let replaced = collected.replaced
  const usesSegmentedControl = [...templates.values()].some(
    (template) =>
      template.usesSegmentedControl || template.blocked === "failed",
  )

  if (
    !moduleImports.length &&
    !reExports.length &&
    !edits.length &&
    !manual.length &&
    !referencesModule(
      sourceFile,
      (module) =>
        module === QDS_SEGMENTED_CONTROL_MODULE ||
        Object.hasOwn(HEADLESS_REPLACEMENTS, module),
    )
  ) {
    return {
      content,
      manual: [],
      replaced: 0,
      status: "skipped",
      usesSegmentedControl,
    }
  }

  reportHeadlessImports(sourceFile, manual)
  for (const decl of reExports) {
    manual.push(
      `replace the re-export of "${SEGMENTED_CONTROL_MODULE}" on line ${decl.getStartLineNumber()} with exports from "${SEGMENT_GROUP_MODULE}"`,
    )
  }

  const moduleSpecifiers = moduleImports.flatMap((decl) => {
    const line = decl.getStartLineNumber()
    if (decl.getNamespaceImport()) {
      manual.push(
        `replace the namespace import of "${SEGMENTED_CONTROL_MODULE}" on line ${line} with ${REPLACEMENT_NG_MODULE} from "${SEGMENT_GROUP_MODULE}"`,
      )
    }
    return decl.getNamedImports().filter((specifier) => {
      const name = specifier.getName()
      if (name === NG_MODULE && !specifier.isTypeOnly() && !decl.isTypeOnly()) {
        return true
      }
      manual.push(
        Object.hasOwn(EXPORT_REPLACEMENTS, name)
          ? `replace ${name}, imported on line ${line}, with ${EXPORT_REPLACEMENTS[name]} from "${SEGMENT_GROUP_MODULE}"`
          : `${name} on line ${line} has no "${SEGMENT_GROUP_MODULE}" equivalent, update it manually`,
      )
      return false
    })
  })

  const bindings = getTopLevelBindings(sourceFile)
  const existingLocal = getImportedLocal(
    sourceFile,
    SEGMENT_GROUP_MODULE,
    REPLACEMENT_NG_MODULE,
  )
  const replacementLocal = existingLocal ?? REPLACEMENT_NG_MODULE
  const hasConflict = !existingLocal && bindings.has(REPLACEMENT_NG_MODULE)

  let keepModuleImport = false
  let addsReplacement = false
  for (const specifier of moduleSpecifiers) {
    const localNode = specifier.getAliasNode() ?? specifier.getNameNode()
    const local = localNode.getText()
    const handled = new Set<number>()

    for (const array of sourceFile.getDescendantsOfKind(
      SyntaxKind.ArrayLiteralExpression,
    )) {
      const property = array.getParent()
      if (
        !Node.isPropertyAssignment(property) ||
        !["exports", "imports"].includes(property.getName())
      ) {
        continue
      }
      const elements = array.getElements()
      const matches = elements.flatMap((element, index) =>
        Node.isIdentifier(element) && element.getText() === local
          ? [index]
          : [],
      )
      if (!matches.length) {
        continue
      }
      for (const index of matches) {
        handled.add(elements[index].getStart())
      }

      const owner = array.getFirstAncestorByKind(SyntaxKind.Decorator)
      const template = owner ? templates.get(owner) : undefined
      if (template?.blocked) {
        keepModuleImport = true
        // Failed templates are already reported.
        if (template.blocked === "unreadable") {
          manual.push(
            `couldn't read the template of the component on line ${owner!.getStartLineNumber()}, replace ${local} in its ${property.getName()} manually`,
          )
        }
        continue
      }

      const keepsModule = template
        ? template.usesSegmentedControl
        : projectUsesSegmentedControl
      const addsModule = template ? template.usesSegmentGroup : true
      let hasReplacement = elements.some(
        (element) => element.getText() === replacementLocal,
      )
      if (keepsModule) {
        keepModuleImport = true
        if (addsModule && !hasReplacement) {
          edits.push(
            appendToList(elements[matches[0]], replacementLocal, content),
          )
          addsReplacement = true
        }
        continue
      }
      for (const index of matches) {
        edits.push(
          hasReplacement
            ? removeArrayElement(elements, index)
            : {
                end: elements[index].getEnd(),
                start: elements[index].getStart(),
                text: replacementLocal,
              },
        )
        hasReplacement = true
        addsReplacement = true
        replaced++
      }
    }

    for (const reference of localNode
      .asKindOrThrow(SyntaxKind.Identifier)
      .findReferencesAsNodes()) {
      if (
        reference.getSourceFile() !== sourceFile ||
        reference.getFirstAncestorByKind(SyntaxKind.ImportDeclaration) ||
        handled.has(reference.getStart())
      ) {
        continue
      }
      keepModuleImport = true
      manual.push(
        `replace ${local} on line ${reference.getStartLineNumber()} with ${REPLACEMENT_NG_MODULE} from "${SEGMENT_GROUP_MODULE}"`,
      )
    }
  }

  if (hasConflict && addsReplacement) {
    // The edits refer to the conflicting name, so none are applied.
    return {
      content,
      manual: [
        `the file already declares ${REPLACEMENT_NG_MODULE} from another module, import it from "${SEGMENT_GROUP_MODULE}" under another name or update the file manually`,
      ],
      replaced: 0,
      status: "conflict",
      usesSegmentedControl,
    }
  }

  if (!keepModuleImport) {
    // The specifier is renamed here, then moved into the segment-group import.
    for (const specifier of moduleSpecifiers) {
      edits.push({
        end: specifier.getEnd(),
        start: specifier.getNameNode().getStart(),
        text:
          replacementLocal === REPLACEMENT_NG_MODULE
            ? REPLACEMENT_NG_MODULE
            : `${REPLACEMENT_NG_MODULE} as ${replacementLocal}`,
      })
    }
  }

  renameQdsTypes(sourceFile, edits, manual)

  let result = applyEdits(content, edits)
  result =
    moveNamedImports(
      parseSource(result, filePath),
      SEGMENTED_CONTROL_MODULE,
      SEGMENT_GROUP_MODULE,
      (name) => name === REPLACEMENT_NG_MODULE,
    ) ?? result
  if (addsReplacement && !existingLocal) {
    result = ensureNamedImport(
      result,
      SEGMENT_GROUP_MODULE,
      REPLACEMENT_NG_MODULE,
    )
  }
  result = retargetQdsTypes(result, filePath, manual)

  return {
    content: result,
    manual,
    replaced,
    status: getSegmentedControlStatus(content, result, manual),
    usesSegmentedControl,
  }
}

export const angularSegmentedControl: Codemod<"@qualcomm-ui/angular"> = {
  name: "segmented-control",
  noMatchMessage:
    "no templates using q-segmented-control or imports of SegmentedControlModule found, nothing to change",
  run: async ({cwd, dryRun}) => {
    const files = await glob("**/*.{ts,mts,cts,html}", {
      absolute: true,
      cwd,
      ignore: [
        "**/node_modules/**",
        "**/dist/**",
        "**/build/**",
        "**/coverage/**",
        "**/.angular/**",
      ],
      nodir: true,
    })
    const templateFiles = new Set(
      files.filter((file) => file.endsWith(".html")),
    )

    const results: CodemodFileResult[] = []
    const write = async (
      file: string,
      original: string,
      result: SegmentedControlResult,
      skippedMessage: string,
    ) => {
      if (result.content !== original && !dryRun) {
        await writeFile(file, result.content, "utf-8")
      }
      results.push({
        file,
        message: describeSegmentedControlResult(result, dryRun, skippedMessage),
        status: result.status,
      })
    }

    // External templates go first, so their components know whether they
    // still use SegmentedControl.
    const templates = new Map<string, TemplateUsage>()
    let projectUsesSegmentedControl = false
    for (const file of [...templateFiles].sort()) {
      const original = await readFile(file, "utf-8")
      const result = transformAngularTemplate(original, file)
      templates.set(file, result)
      projectUsesSegmentedControl ||=
        result.usesSegmentedControl || result.failed
      if (result.status !== "skipped") {
        await write(
          file,
          original,
          result,
          "doesn't use q-segmented-control, ignored",
        )
      }
    }

    const sources = new Map<string, string>()
    for (const file of files
      .filter((file) => !templateFiles.has(file))
      .sort()) {
      const original = await readFile(file, "utf-8")
      if (original.includes("segmented-control")) {
        sources.set(file, original)
      }
    }
    const transform = (file: string, original: string) =>
      transformAngularSource(
        original,
        file,
        (templateUrl) => templates.get(resolve(dirname(file), templateUrl)),
        projectUsesSegmentedControl,
      )

    // Arrays outside components depend on whether any template still uses
    // SegmentedControl, including the inline templates.
    for (const [file, original] of sources) {
      projectUsesSegmentedControl ||= transform(
        file,
        original,
      ).usesSegmentedControl
    }

    for (const [file, original] of sources) {
      const result = transform(file, original)
      if (result.status === "skipped") {
        continue
      }
      await write(
        file,
        original,
        result,
        "doesn't use SegmentedControl, ignored",
      )
    }

    return results.sort((a, b) => a.file.localeCompare(b.file))
  },
  title: "Replace SegmentedControl with SegmentGroup",
  versions: {
    "@qualcomm-ui/angular": {from: 4, to: 4},
  },
}
