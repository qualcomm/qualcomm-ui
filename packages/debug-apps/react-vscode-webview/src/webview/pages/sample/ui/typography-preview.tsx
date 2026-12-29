export function TypographyPreview() {
  return (
    <section aria-label="Typography preview">
      <details>
        <summary className="font-heading-xl text-normal">Typography</summary>
        <div className="sample-section-content">
          <h3 style={{font: "var(--font-static-heading-xxl)"}}>
            Heading (CSS variable)
          </h3>
          <h3 className="font-heading-xxl">Heading (Tailwind utility)</h3>
          <p style={{font: "var(--font-static-body-md-default)"}}>
            Body (CSS variable)
          </p>
          <p className="font-body-md">Body (Tailwind utility)</p>
          <p className="font-body-sm">Small body text</p>
          <p className="font-label-md">Label typography</p>
          <p className="font-markdown-xl">Markdown heading</p>
          <code className="font-mono">Editor font family</code>
        </div>
      </details>
    </section>
  )
}
