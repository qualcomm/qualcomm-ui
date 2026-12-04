import {RuleTester} from "@typescript-eslint/rule-tester"
import tseslint from "typescript-eslint"
import {afterAll, describe, it} from "vitest"

import {accessibleName} from "../src/rules/accessible-name"

RuleTester.afterAll = afterAll
RuleTester.it = it
RuleTester.itOnly = it.only
RuleTester.describe = describe

const ruleTester = new RuleTester({
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: {
      ecmaFeatures: {jsx: true},
      ecmaVersion: "latest",
      sourceType: "module",
    },
  },
})

describe("accessible-name", () => {
  describe("IconButton", () => {
    ruleTester.run("IconButton", accessibleName, {
      invalid: [
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton icon={<Icon />} />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton aria-label="" />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton aria-labelledby="" />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton aria-label={""} />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import {IconButton as IB} from "@qualcomm-ui/react/button"
            const App = () => <IB />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import * as Button from "@qualcomm-ui/react/button"
            const App = () => <Button.IconButton />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react-internal/button"
            const App = () => <IconButton />
          `,
          errors: [{messageId: "missingLabel"}],
        },
      ],
      valid: [
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton aria-label="Close" />
          `,
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton aria-labelledby="close-label" />
          `,
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton aria-label="Delete" icon={<DeleteIcon />} />
          `,
        },
        {
          code: `
            import {IconButton} from "@qualcomm-ui/react/button"
            const App = () => <IconButton aria-label={label} />
          `,
        },
        {
          code: `
            import {IconButton as IB} from "@qualcomm-ui/react/button"
            const App = () => <IB aria-label="Edit" />
          `,
        },
        {
          code: `
            import * as Button from "@qualcomm-ui/react/button"
            const App = () => <Button.IconButton aria-label="Search" />
          `,
        },
      ],
    })
  })

  describe("InlineIconButton", () => {
    ruleTester.run("InlineIconButton", accessibleName, {
      invalid: [
        {
          code: `
            import {InlineIconButton} from "@qualcomm-ui/react/inline-icon-button"
            const App = () => <InlineIconButton icon={Search} />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import * as IIB from "@qualcomm-ui/react/inline-icon-button"
            const App = () => <IIB.InlineIconButton icon={Search} />
          `,
          errors: [{messageId: "missingLabel"}],
        },
      ],
      valid: [
        {
          code: `
            import {InlineIconButton} from "@qualcomm-ui/react/inline-icon-button"
            const App = () => <InlineIconButton icon={Search} aria-label="Search" />
          `,
        },
        {
          code: `
            import {InlineIconButton} from "@qualcomm-ui/react/inline-icon-button"
            const App = () => <InlineIconButton icon={Close} aria-labelledby="close-label" />
          `,
        },
      ],
    })
  })

  describe("HeaderBarActionIconButton", () => {
    ruleTester.run("HeaderBarActionIconButton", accessibleName, {
      invalid: [
        {
          code: `
            import {HeaderBarActionIconButton} from "@qualcomm-ui/react/header-bar"
            const App = () => <HeaderBarActionIconButton icon={Menu} />
          `,
          errors: [{messageId: "missingLabel"}],
        },
      ],
      valid: [
        {
          code: `
            import {HeaderBarActionIconButton} from "@qualcomm-ui/react/header-bar"
            const App = () => <HeaderBarActionIconButton icon={Menu} aria-label="Open menu" />
          `,
        },
      ],
    })
  })

  describe("SegmentGroup.Root", () => {
    ruleTester.run("SegmentGroup.Root", accessibleName, {
      invalid: [
        {
          code: `
            import {SegmentGroup} from "@qualcomm-ui/react/segment-group"
            const App = () => (
              <SegmentGroup.Root defaultValue="list">
                <SegmentGroup.Item value="list" text="List" />
              </SegmentGroup.Root>
            )
          `,
          errors: [
            {
              data: {componentName: "SegmentGroup.Root"},
              messageId: "missingLabel",
            },
          ],
        },
        {
          code: `
            import {SegmentGroup} from "@qualcomm-ui/react/segment-group"
            const App = () => <SegmentGroup.Root aria-label="" />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import {SegmentGroup as SG} from "@qualcomm-ui/react/segment-group"
            const App = () => <SG.Root />
          `,
          errors: [{messageId: "missingLabel"}],
        },
        {
          code: `
            import * as Segments from "@qualcomm-ui/react/segment-group"
            const App = () => <Segments.SegmentGroup.Root />
          `,
          errors: [{messageId: "missingLabel"}],
        },
      ],
      valid: [
        {
          code: `
            import {SegmentGroup} from "@qualcomm-ui/react/segment-group"
            const App = () => <SegmentGroup.Root aria-label="View" />
          `,
        },
        {
          code: `
            import {SegmentGroup} from "@qualcomm-ui/react/segment-group"
            const App = () => <SegmentGroup.Root aria-labelledby="view-label" />
          `,
        },
        {
          code: `
            import {SegmentGroup} from "@qualcomm-ui/react/segment-group"
            const App = () => <SegmentGroup.Root aria-label={label} />
          `,
        },
        {
          code: `
            import * as Segments from "@qualcomm-ui/react/segment-group"
            const App = () => <Segments.SegmentGroup.Root aria-label="View" />
          `,
        },
        {
          code: `
            import {SegmentGroup} from "@qualcomm-ui/react/segment-group"
            const App = () => (
              <SegmentGroup.Root aria-label="View">
                <SegmentGroup.ItemRoot value="list">
                  <SegmentGroup.ItemText>List</SegmentGroup.ItemText>
                  <SegmentGroup.HiddenInput />
                </SegmentGroup.ItemRoot>
              </SegmentGroup.Root>
            )
          `,
        },
        {
          code: `
            import {SegmentGroup} from "other-library"
            const App = () => <SegmentGroup.Root />
          `,
        },
      ],
    })
  })

  describe("non-QUI components", () => {
    ruleTester.run("non-QUI", accessibleName, {
      invalid: [],
      valid: [
        {code: `<IconButton />`},
        {
          code: `
            import {IconButton} from "other-library"
            const App = () => <IconButton />
          `,
        },
        {
          code: `
            const IconButton = () => <button />
            const App = () => <IconButton />
          `,
        },
        {
          code: `
            import {Button} from "@qualcomm-ui/react/button"
            const App = () => <Button>Click me</Button>
          `,
        },
      ],
    })
  })
})
