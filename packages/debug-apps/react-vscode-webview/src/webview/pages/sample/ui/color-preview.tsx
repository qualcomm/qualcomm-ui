export function ColorPreview() {
  return (
    <section aria-label="Color preview">
      <details>
        <summary className="font-heading-xl text-normal">Colors</summary>
        <div className="sample-section-content">
          <p className="text-normal">Normal text</p>
          <p className="text-muted">Muted text</p>
          <p className="text-success">Success text</p>
          <p className="text-warning">Warning text</p>
          <p className="text-error">Error text</p>
          <div className="sample-swatch bg-editor-background text-normal">
            Editor background
          </div>
          <div className="sample-swatch bg-input-background text-input-foreground">
            Input color tokens
          </div>
          <div className="sample-swatch bg-dropdown-background text-dropdown-foreground">
            Dropdown color tokens
          </div>
        </div>
      </details>
    </section>
  )
}
