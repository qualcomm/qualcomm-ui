import type {VscodeTypographyData} from "../components/theming/vscode-typography-table"

export const headingTypography: readonly VscodeTypographyData[] = [
  {
    size: 26,
    utility: "font-heading-xxl",
    variable: "--font-static-heading-xxl",
    weight: 600,
  },
  {
    size: 14,
    utility: "font-heading-xl",
    variable: "--font-static-heading-xl",
    weight: 500,
  },
  {
    size: 13,
    utility: "font-heading-lg",
    variable: "--font-static-heading-lg-default",
    weight: 800,
  },
  {
    size: 11,
    utility: "font-heading-md",
    variable: "--font-static-heading-md-default",
    weight: 700,
  },
  {
    size: 11,
    utility: "font-heading-sm",
    variable: "--font-static-heading-sm-default",
    weight: 500,
  },
  {
    size: 11,
    utility: "font-heading-xs",
    variable: "--font-static-heading-xs-default",
    weight: 800,
  },
]

export const bodyTypography: readonly VscodeTypographyData[] = [
  {
    size: 13,
    utility: "font-body-md",
    variable: "--font-static-body-md-default",
    weight: 500,
  },
  {
    size: 12,
    utility: "font-body-sm",
    variable: "--font-static-body-sm-default",
    weight: 500,
  },
  {
    size: 13,
    utility: "font-paragraph-md",
    variable: "--font-static-paragraph-md-default",
    weight: 500,
  },
]

export const labelTypography: readonly VscodeTypographyData[] = [
  {
    size: 14,
    utility: "font-label-lg",
    variable: "--font-static-label-lg-default",
    weight: 500,
  },
  {
    size: 12,
    utility: "font-label-md",
    variable: "--font-static-label-md-default",
    weight: 700,
  },
  {
    size: 11,
    utility: "font-label-sm",
    variable: "--font-static-label-sm-default",
    weight: 500,
  },
  {
    size: 9,
    utility: "font-label-xs",
    variable: "--font-static-label-xs-default",
    weight: 700,
  },
]

export const markdownTypography: readonly VscodeTypographyData[] = [
  {
    size: 26,
    utility: "font-markdown-xxl",
    variable: "--font-static-markdown-xxl",
    weight: 600,
  },
  {
    size: 20,
    utility: "font-markdown-xl",
    variable: "--font-static-markdown-xl",
    weight: 600,
  },
  {
    size: 15,
    utility: "font-markdown-lg",
    variable: "--font-static-markdown-lg-default",
    weight: 600,
  },
  {
    size: 13,
    utility: "font-markdown-md",
    variable: "--font-static-markdown-md-default",
    weight: 800,
  },
  {
    size: 11,
    utility: "font-markdown-sm",
    variable: "--font-static-markdown-sm-default",
    weight: 800,
  },
  {
    size: 8,
    utility: "font-markdown-xs",
    variable: "--font-static-markdown-xs-default",
    weight: 800,
  },
]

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
