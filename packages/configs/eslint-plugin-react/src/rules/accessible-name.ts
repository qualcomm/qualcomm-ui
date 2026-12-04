// Copyright (c) Qualcomm Technologies, Inc. and/or its subsidiaries.
// SPDX-License-Identifier: BSD-3-Clause-Clear

import {
  createRule,
  hasValidAriaLabel,
  isTrackedQuiComponent,
  trackQuiComponentImports,
} from "./utils.js"

interface LabelTarget {
  component: string
  part?: string
}

const TARGETS_REQUIRING_LABEL: readonly LabelTarget[] = [
  {component: "IconButton"},
  {component: "InlineIconButton"},
  {component: "HeaderBarActionIconButton"},
  {component: "SegmentGroup", part: "Root"},
]

const TRACKED_COMPONENTS = TARGETS_REQUIRING_LABEL.map(
  (target) => target.component,
)

type MessageIds = "missingLabel"

export const accessibleName: ReturnType<typeof createRule<[], MessageIds>> =
  createRule<[], MessageIds>({
    create(context) {
      const importedComponents = new Map<string, string>()
      const namespaceImports = new Set<string>()

      return {
        ImportDeclaration(node) {
          trackQuiComponentImports(
            node,
            TRACKED_COMPONENTS,
            importedComponents,
            namespaceImports,
          )
        },

        JSXOpeningElement(node) {
          const target = TARGETS_REQUIRING_LABEL.find(({component, part}) =>
            isTrackedQuiComponent(
              node.name,
              component,
              importedComponents,
              namespaceImports,
              part,
            ),
          )

          if (!target || hasValidAriaLabel(node.attributes)) {
            return
          }

          context.report({
            data: {
              componentName: target.part
                ? `${target.component}.${target.part}`
                : target.component,
            },
            messageId: "missingLabel",
            node,
          })
        },
      }
    },
    defaultOptions: [],
    meta: {
      docs: {
        description:
          "Enforce that certain QUI components have an aria-label or aria-labelledby attribute for accessibility.",
      },
      messages: {
        missingLabel:
          "{{componentName}} must have an aria-label or aria-labelledby attribute for accessibility.",
      },
      schema: [],
      type: "problem",
    },
    name: "accessible-name",
  })
