import { ScrollButton, SectionLink } from "@/components/section-link"
import { sectionForPath } from "@/lib/home-sections"
import Link from "next/link"
import { servicePages } from "@/lib/service-pages"
import { SplitFlapText } from "@/components/split-flap-text"
import { services } from "@/components/work-section"

const navigation = [
  ["Services", "work"],
  ["Process", "principles"],
  ["About", "signals"],
  ["Contact", "colophon"],
] as const

export function SiteFooter({ standalone = false }: { standalone?: boolean }) {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-grid">
          <div className="footer-brand-copy">
            <p>Whether you need a website, app, CRM, HRMS, dashboard, automation system, or custom software, Codetaz can help you plan, design, build, and launch it with clarity.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h3>Pages</h3>
            {navigation.map(([label, section]) => <SectionLink key={section} section={section}>{label}</SectionLink>)}
          </nav>
          <nav aria-label="Services">
            <h3>Services</h3>
            {services.map(({ id, title }) => {
              const page = servicePages.find((item) => item.tile === id)
              return page
                ? <Link key={id} href={`/services/${page.slug}`}>{title}</Link>
                : <SectionLink key={id} section={sectionForPath(`/work/${id}`) ?? "work"}>{title}</SectionLink>
            })}
          </nav>
          <div>
            <h3>Contact</h3>
            <a href="mailto:codetaz.dev@gmail.com">Book a Call</a>
            <a href="mailto:codetaz.dev@gmail.com">codetaz.dev@gmail.com</a>
            <a href="tel:+916393755232">+91 639-375-5232</a>
            <a href="tel:+919369488728">+91 936-948-8728</a>
          </div>
        </div>
        {standalone ? (
          <ScrollButton className="footer-wordmark" target="main-content" aria-label="Back to top">
            <SplitFlapText trigger="visible" />
          </ScrollButton>
        ) : (
          <SectionLink className="footer-wordmark" section="hero" aria-label="Codetaz, back to top">
            <SplitFlapText trigger="visible" />
          </SectionLink>
        )}
        <p className="footer-copyright">(c) 2026 Codetaz. All rights reserved.</p>
      </div>
    </footer>
  )
}
