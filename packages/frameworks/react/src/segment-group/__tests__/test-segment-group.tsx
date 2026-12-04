import type {ReactNode} from "react"

import {type Locator, page} from "vitest/browser"

import {
  SegmentGroup,
  type SegmentGroupItemRootProps,
  type SegmentGroupRootProps,
} from "@qualcomm-ui/react/segment-group"

export const groupLabel = "Calendar view"

export const items = [
  {text: "Day", value: "day"},
  {text: "Week", value: "week"},
  {text: "Month", value: "month"},
] as const

type ItemPropsMap = Partial<
  Record<string, Omit<SegmentGroupItemRootProps, "children" | "value">>
>

export interface TestSegmentGroupProps extends SegmentGroupRootProps {
  /**
   * Extra props spread onto individual items, keyed by item value.
   */
  itemProps?: ItemPropsMap

  /**
   * Replaces the visible text of individual items, keyed by item value.
   */
  itemText?: Partial<Record<string, string>>
}

export function SimpleSegmentGroup({
  children,
  itemProps,
  itemText,
  ...props
}: TestSegmentGroupProps): ReactNode {
  return (
    <SegmentGroup.Root aria-label={groupLabel} {...props}>
      {items.map(({text, value}) => (
        <SegmentGroup.Item key={value} value={value} {...itemProps?.[value]}>
          {itemText?.[value] ?? text}
        </SegmentGroup.Item>
      ))}
      {children}
    </SegmentGroup.Root>
  )
}

export function CompositeSegmentGroup({
  children,
  itemProps,
  itemText,
  ...props
}: TestSegmentGroupProps): ReactNode {
  return (
    <SegmentGroup.Root aria-label={groupLabel} {...props}>
      {items.map(({text, value}) => (
        <SegmentGroup.ItemRoot
          key={value}
          value={value}
          {...itemProps?.[value]}
        >
          <SegmentGroup.ItemText>
            {itemText?.[value] ?? text}
          </SegmentGroup.ItemText>
          <SegmentGroup.HiddenInput />
        </SegmentGroup.ItemRoot>
      ))}
      {children}
    </SegmentGroup.Root>
  )
}

export function getRadio(name: string): Locator {
  return page.getByRole("radio", {exact: true, name})
}

export function getItemText(text: string): Locator {
  return page.getByText(text, {exact: true})
}
