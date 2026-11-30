import { InquiryForm } from "@/components/inquiry-form"
import type { EmailJsContactConfig } from "@/lib/emailservice"

type ColophonSectionProps = {
  emailJsConfig: EmailJsContactConfig
}

export function ColophonSection({ emailJsConfig }: ColophonSectionProps) {
  return (
    <section
      id="colophon"
      className="section-shell contact-section"
      aria-labelledby="contact-title"
    >
      <div className="section-heading" data-reveal>
        <span className="eyebrow">Contact</span>
        <h2 id="contact-title">
          TELL US WHAT YOU WANT TO BUILD
        </h2>
        <p>
          Share your product idea, business goal, timeline, and current challenges. You will hear directly from the
          people who can help plan and build it.
        </p>
      </div>

      <div className="contact-grid">
        <aside className="tile inquiry-tile" data-reveal>
          <h3>Project inquiries</h3>
          <p>
            Codetaz is best suited for businesses that need professional websites, web applications, mobile apps, CRM
            systems, HRMS platforms, dashboards, automation tools, or custom software with clear operational value.
          </p>
          <div className="contact-details">
            <div>
              <p className="eyebrow">Email</p>
              <a href="mailto:codetaz.dev@gmail.com" className="mt-2 block text-foreground hover:text-accent">
                codetaz.dev@gmail.com
              </a>
            </div>
            <div>
              <p className="eyebrow">Phone</p>
              <a href="tel:+916393755232" className="mt-2 block text-foreground hover:text-accent">
                +91 639-375-5232
              </a>
              <a href="tel:+919369488728" className="mt-2 block text-foreground hover:text-accent">
                +91 936-948-8728
              </a>
            </div>
            <div>
              <p className="eyebrow contact-availability">Availability</p>
              <p className="mt-2 text-foreground">New project discovery calls are open this month.</p>
            </div>
          </div>
        </aside>
        <InquiryForm emailJsConfig={emailJsConfig} />
      </div>
    </section>
  )
}
