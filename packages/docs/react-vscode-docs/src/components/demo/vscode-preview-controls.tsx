import type {ReactElement} from "react"

import {NumberInput} from "@qualcomm-ui/react/number-input"

import {VscodeThemeSelector} from "./vscode-theme-selector"

interface Props {
  fontSize?: string
  fontSizeLabel?: string
  onFontSizeChange?: (fontSize: string) => void
  onThemeChange?: (theme: string) => void
  theme?: string
}

export function getPreviewFontSize(value: string): number {
  const fontSize = Number(value)
  return Number.isFinite(fontSize) && fontSize > 0 ? fontSize : 13
}

export function VscodePreviewControls({
  fontSize,
  fontSizeLabel = "Base font size (px)",
  onFontSizeChange,
  onThemeChange,
  theme,
}: Props): ReactElement {
  return (
    <>
      {theme !== undefined && onThemeChange ? (
        <VscodeThemeSelector onThemeChange={onThemeChange} theme={theme} />
      ) : null}
      {fontSize !== undefined && onFontSizeChange ? (
        <NumberInput
          allowOverflow={false}
          className="w-auto flex-row items-center gap-2"
          inputGroupProps={{className: "w-20"}}
          inputProps={{maxLength: 2}}
          label={fontSizeLabel}
          labelProps={{className: "whitespace-nowrap"}}
          max={99}
          min={1}
          onValueChange={({value}) => onFontSizeChange(value)}
          size="sm"
          value={fontSize}
        />
      ) : null}
    </>
  )
}
