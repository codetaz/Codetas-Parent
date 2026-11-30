export function HeroSection() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Digital Products / Business Systems</p>
          <h1 id="hero-title">
            {["We build digital", "products that drive", "real business results."].map((line) => (
              <span className="headline-line" key={line}><span>{line}</span>{" "}</span>
            ))}
          </h1>
          <p className="hero-description">
            Codetaz creates high-performing websites, web apps, mobile apps, CRM systems, HRMS platforms, and
            automation tools for businesses that need clean design, reliable engineering, and measurable outcomes.
          </p>
          <div className="hero-actions">
            <a className="action action-primary" href="#colophon">Book a Call</a>
            <a className="action action-outline" href="#work">View Services</a>
          </div>
        </div>
      </div>
    </section>
  )
}
