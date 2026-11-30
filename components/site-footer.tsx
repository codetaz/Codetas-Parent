import { SplitFlapText } from "@/components/split-flap-text"
import { services } from "@/components/work-section"

const navigation = [
  ["Services", "#work"],
  ["Process", "#principles"],
  ["About", "#signals"],
  ["Contact", "#colophon"],
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-grid">
          <div className="footer-brand-copy">
            <p>Whether you need a website, app, CRM, HRMS, dashboard, automation system, or custom software, Codetaz can help you plan, design, build, and launch it with clarity.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h3>Pages</h3>
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <nav aria-label="Services">
            <h3>Services</h3>
            {services.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
          <div>
            <h3>Contact</h3>
            <a href="mailto:codetaz.dev@gmail.com">Book a Call</a>
            <a href="mailto:codetaz.dev@gmail.com">codetaz.dev@gmail.com</a>
            <a href="tel:+916393755232">+91 639-375-5232</a>
            <a href="tel:+919369488728">+91 936-948-8728</a>
          </div>
        </div>
        <a className="footer-wordmark" href="#hero" aria-label="Codetaz, back to top">
          <SplitFlapText trigger="visible" />
        </a>
        <p className="footer-copyright">(c) 2026 Codetaz. All rights reserved.</p>
      </div>
    </footer>
  )
}
