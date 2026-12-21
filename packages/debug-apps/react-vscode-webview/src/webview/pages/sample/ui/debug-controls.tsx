import type {HostTheme} from "../../../../shared/messages"

interface DebugControlsProps {
  fontSize: string
  onFontSizeChange: (value: string) => void
  onThemeChange: (theme: string) => void
  previewFontSize: number
  theme: string
  themeDisabled: boolean
  themeError: string
  themeLabel: string
  themes: readonly HostTheme[]
}

export function DebugControls({
  fontSize,
  onFontSizeChange,
  onThemeChange,
  previewFontSize,
  theme,
  themeDisabled,
  themeError,
  themeLabel,
  themes,
}: DebugControlsProps) {
  return (
    <section aria-label="Debug controls" className="sample-controls">
      <h2 className="font-heading-xs">Debug controls</h2>
      <div className="sample-control">
        <label htmlFor="preview-theme">{themeLabel}</label>
        <select
          disabled={themeDisabled}
          id="preview-theme"
          onChange={(event) => onThemeChange(event.target.value)}
          value={theme}
        >
          {themes.map(({id, label}) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="sample-control">
        <label htmlFor="preview-font-size">Base font size (px)</label>
        <input
          id="preview-font-size"
          inputMode="numeric"
          maxLength={2}
          onBlur={() => {
            if (Number(fontSize) < 1) {
              onFontSizeChange(String(previewFontSize))
            }
          }}
          onChange={(event) => {
            const value = event.target.value
            if (/^\d{0,2}$/.test(value)) {
              onFontSizeChange(value)
            }
          }}
          pattern="[0-9]{1,2}"
          type="text"
          value={fontSize}
        />
      </div>
      {themeError ? <p role="alert">{themeError}</p> : null}
    </section>
  )
}
