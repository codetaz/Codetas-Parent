const stages = [
  { number: "01", title: "DISCOVER", description: "We understand your business model, users, workflows, pain points, risks, and success goals." },
  { number: "02", title: "ARCHITECT", description: "We define product structure, technical approach, integrations, release scope, and delivery milestones." },
  { number: "03", title: "DESIGN", description: "We create user journeys and interface systems that are clear, polished, and practical for repeated use." },
  { number: "04", title: "BUILD", description: "We develop in structured iterations with review points, clean code, and production-focused quality checks." },
  { number: "05", title: "LAUNCH", description: "We prepare deployment, analytics, documentation, handover, and post-launch support so the product is ready for real users." },
]

export function PrinciplesSection() {
  return (
    <section className="process-section" id="principles" aria-labelledby="process-title">
      <div className="process-stack">
        <div className="process-panel process-opening">
          <div className="process-panel-copy">
            <span className="eyebrow">Process</span>
            <h2 id="process-title">CLEAR STAGES</h2>
            <p>We keep discovery, product decisions, design, development, testing, and launch preparation connected from the first call to production.</p>
          </div>
        </div>
        <div className="process-hold" aria-hidden="true" />
        <ol className="process-panels" role="list">
          {stages.map(({ number, title, description }, index) => (
            <li className="process-item" key={number}>
              <div className="process-panel process-step">
                <span className="process-glyph" aria-hidden="true">{number}</span>
                <div className="process-panel-copy">
                  <p className="process-index">{number} / 05</p>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="process-meter" aria-hidden="true">
                    {stages.map((stage, position) => <i key={stage.number} data-complete={position <= index} />)}
                  </div>
                </div>
              </div>
              <div className="process-hold" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
