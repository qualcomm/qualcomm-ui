// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

export type FormattedType = string | null

export interface QuiInlineTagDisplayPart {
  docLink?: string
  kind: string
  tag?: string
  target?: string | number | ReflectionSymbolId
  text: string
  tsLinkText?: string
}

export interface ReflectionSymbolId {
  qualifiedName: string
  sourceFileName?: string
}

export interface QuiTextCommentPart {
  docLink?: string
  kind: "text"
  text: string
}

export interface QuiCodeCommentPart {
  docLink?: string
  kind: "code"
  text: string
}

export type QuiCommentDisplayPart =
  | QuiTextCommentPart
  | QuiCodeCommentPart
  | QuiInlineTagDisplayPart

export type QuiCommentTag = {
  content: QuiCommentDisplayPart[]
  name?: string
  tag: string
}

export interface QuiComment {
  blockTags?: QuiCommentTag[]
  summary: QuiCommentDisplayPart[]
}

interface SerializedTypeBase {
  deprecated?: boolean
  docLink?: string
  /**
   * For reference types, this is the full import string to be shown in the type
   * info popup.
   *
   * @example
   * ```ts
   * import type {Direction} from "@qualcomm-ui/utils/direction"
   * ```
   */
  importStatement?: string
  inheritDoc?: boolean
  /**
   * Whether the entity is tagged with @custom for special formatting.
   */
  isCustomOverride?: boolean
  name: string
  parentTypeParam?: SerializedParameters
  prettyType: FormattedType
  referencedType?: string
  required?: boolean
  resolvedType?: SerializedType
  type: FormattedType
  url?: string
}

export interface SerializedParameters {
  /**
   * Will be present if the parameter is a reference type to an `interface`.
   */
  args?: SerializedParameters[]
  baseType?: string
  /**
   * For type parameters, the `extends` constraint as written.
   */
  constraint?: FormattedType
  defaultValue?: FormattedType
  name: string
  prettyType?: string
  /**
   * Will be provided if the parameter is a reference to a parsed type.
   */
  referenceType?: string
  required?: boolean
  /**
   * @since 1.0.5
   */
  rest?: boolean
  summary?: QuiCommentDisplayPart[]
  type: FormattedType
}

/**
 * A documented object type that was small enough in members to be printed
 * inline, and whether its printed body fit the length limit.
 */
export interface InlineRefDecision {
  /**
   * The exclusive end offset of the object in the formatted type.
   */
  end: number

  /**
   * Whether the object was printed inline. When `true`, {@link start} and
   * {@link end} cover the inline body. When `false`, the type kept its name
   * because its inline body exceeded the length limit, and the offsets cover
   * the name.
   */
  inlined: boolean

  /**
   * The name of the object type.
   */
  name: string

  /**
   * The start offset of the object in the formatted type.
   */
  start: number
}

export interface SerializedType extends SerializedTypeBase {
  baseType?: string
  /**
   * The {@link prettyType} with every inlined ref kept by name, such as
   * `DateFilterDefinition | ListFilterDefinition` in place of
   * `DateFilterDefinition | {kind: 'list'; label?: string}`. Only present when
   * at least one entry of {@link inlineRefs} was inlined.
   */
  collapsedPrettyType?: string
  /**
   * The {@link type} with every inlined ref kept by name. Present under the
   * same conditions as {@link collapsedPrettyType}, except for signatures.
   */
  collapsedType?: string
  deprecated?: boolean
  /**
   * If the type is a function, this will contain the resolved types of the function
   * arguments, including comments.
   */
  functionArgs?: SerializedParameters[]
  /**
   * For function signatures, the parameters as full prop declarations with
   * comments, anchors, and nested args support.
   *
   * @since 1.0.5
   */
  functionParameters?: QuiPropDeclaration[]
  /**
   * For function declarations, the return value as a prop declaration. Its
   * type is printed as written in source, and the members of a returned
   * documented interface are listed in `args`.
   */
  functionReturn?: QuiPropDeclaration
  /**
   * The small object types considered for inlining, in the order they appear
   * in {@link prettyType}. Offsets index into {@link prettyType}.
   */
  inlineRefs?: InlineRefDecision[]
  parameters?: SerializedParameters[]
  properties?: SerializedTypeBase[]
  rawType?: string
  reference?: string
  referenceLink?: string
  /**
   * For functions, this will be the return type.
   */
  returnType?: string
  typeArgs?: SerializedType[] | undefined
  url?: string

  /**
   * For function parameters, the {@link prettyType} as written in source, with
   * aliases and type arguments kept by name, such as `ValueOrFn<unknown>` in
   * place of `unknown`. Only present when it differs from
   * {@link collapsedPrettyType}, or from {@link prettyType} when that is absent.
   */
  writtenPrettyType?: string
}

export interface QuiPropDeclaration {
  /**
   * Nested parameters for function option objects (e.g., destructured params).
   *
   * @since 1.0.5
   */
  args?: QuiPropDeclaration[]
  comment?: QuiComment
  decorators?: string[]
  defaultValue?: string
  docLink?: string
  name: string
  resolvedType: SerializedType
  /**
   * Whether this is a rest parameter (...args).
   *
   * @since 1.0.5
   */
  rest?: boolean
  sourceUrls?: string[]
  /** @deprecated no longer emitted */
  type?: string | undefined
}

export interface AngularInstanceProperties {
  /**
   * `@Input()` decorators or signal inputs.
   */
  input?: QuiPropDeclaration[]

  /**
   * `@Output()` decorators or signal outputs.
   */
  output?: QuiPropDeclaration[]

  /**
   * public component/directive methods with an `@public` jsdoc tag.
   */
  publicMethods?: QuiPropDeclaration[]
}

export interface QuiPropTypes
  extends Omit<QuiPropDeclaration, "resolvedType">, AngularInstanceProperties {
  /**
   * For function declarations, the formatted declaration with its type
   * parameters, such as `function useList<T>(props: ListProps<T>): List<T>`.
   * Referenced types keep their names.
   */
  declaration?: string

  /**
   * Props for all other cases. This may be undefined if the entity is an Angular
   * component, directive, or service.
   */
  props?: QuiPropDeclaration[]

  resolvedType?: SerializedType

  /**
   * The type parameters of a generic interface or function, such as `Key` in
   * `FacetIndexConfig<Key extends string = 'id'>`.
   */
  typeParameters?: SerializedParameters[]
}

/**
 * A named type that the displayed types reference by name, such as
 * `AutoUpdateOptions` in `boolean | AutoUpdateOptions`.
 */
export interface SerializedRef {
  /**
   * The declaration of the type, formatted with the JSDoc summary of each
   * member, such as `interface AutoUpdateOptions {...}`. Classes only show
   * their declaration line.
   */
  prettyType: string

  /**
   * The JSDoc summary of the type itself.
   */
  summary?: QuiCommentDisplayPart[]
}
