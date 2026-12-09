import type {VscodeColorData} from "../components/theming/vscode-color-table"

export const textColors: readonly VscodeColorData[] = [
  {
    role: "Default interface text",
    utility: "text-normal",
    variable: "--vscode-foreground",
  },
  {
    role: "Supporting descriptions",
    utility: "text-muted",
    variable: "--vscode-descriptionForeground",
  },
  {
    role: "Success status",
    utility: "text-success",
    variable: "--vscode-testing-iconPassed",
  },
  {
    role: "Warning status",
    utility: "text-warning",
    variable: "--vscode-editorWarning-foreground",
  },
  {
    role: "Error messages",
    utility: "text-error",
    variable: "--vscode-errorForeground",
  },
  {
    role: "Button text",
    utility: "text-button-foreground",
    variable: "--vscode-button-foreground",
  },
  {
    role: "Input text",
    utility: "text-input-foreground",
    variable: "--vscode-input-foreground",
  },
  {
    role: "Links",
    utility: "text-text-link-foreground",
    variable: "--vscode-textLink-foreground",
  },
]

export const backgroundColors: readonly VscodeColorData[] = [
  {
    role: "Editor content",
    utility: "bg-editor-background",
    variable: "--vscode-editor-background",
  },
  {
    role: "Button",
    utility: "bg-button-background",
    variable: "--vscode-button-background",
  },
  {
    role: "Hovered button",
    utility: "hover:bg-button-hover-background",
    variable: "--vscode-button-hoverBackground",
  },
  {
    role: "Input",
    utility: "bg-input-background",
    variable: "--vscode-input-background",
  },
  {
    role: "Dropdown",
    utility: "bg-dropdown-background",
    variable: "--vscode-dropdown-background",
  },
]

export const borderColors: readonly VscodeColorData[] = [
  {
    role: "Input border",
    utility: "border-input-border",
    variable: "--vscode-input-border",
  },
  {
    role: "Dropdown border",
    utility: "border-dropdown-border",
    variable: "--vscode-dropdown-border",
  },
  {
    role: "Widget border",
    utility: "border-widget-border",
    variable: "--vscode-widget-border",
  },
  {
    role: "Focus outline",
    utility: "outline-focus-border",
    variable: "--vscode-focusBorder",
  },
  {
    role: "High-contrast border",
    utility: "border-contrast-border",
    variable: "--vscode-contrastBorder",
  },
]
