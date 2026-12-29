import {typographyRoles} from "@qualcomm-ui/vscode-core/tokens"

import type {VscodeTypographyData} from "../components/theming/vscode-typography-table"

function getTypography(
  prefixes: readonly string[],
): readonly VscodeTypographyData[] {
  return typographyRoles
    .filter(({name}) =>
      prefixes.some((prefix) => name.startsWith(`${prefix}-`)),
    )
    .map(({name, size, weight}) => ({
      size,
      utility: `font-${name.replace(/-default$/, "")}`,
      variable: `--font-static-${name}`,
      weight,
    }))
}

export const headingTypography = getTypography(["heading"])
export const bodyTypography = getTypography(["body", "paragraph"])
export const labelTypography = getTypography(["label"])
export const markdownTypography = getTypography(["markdown"])

export const sizeUtilities: readonly VscodeTypographyData[] = [
  {
    size: 11,
    utility: "text-xs",
    variable: "--type-font-size-xs",
  },
  {
    size: 12,
    utility: "text-sm",
    variable: "--type-font-size-sm",
  },
  {
    size: 13,
    utility: "text-base",
    variable: "--type-font-size-md",
  },
]
