import { SectionLink } from "@/components/section-link"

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
            <SectionLink className="action action-primary" section="colophon">Book a Call</SectionLink>
            <SectionLink className="action action-outline" section="work">View Services</SectionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
