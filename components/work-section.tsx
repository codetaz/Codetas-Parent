import Link from "next/link"
import { servicePages } from "@/lib/service-pages"
import { Bot, Globe2, Layers3, Smartphone, UsersRound } from "lucide-react"

export const services = [
  {
    title: "AI-ready Websites",
    id: "ai-ready-websites",
    medium: "Websites",
    description: "High-trust websites, landing pages, portfolio sites, and company websites built for performance, SEO, clarity, and conversion.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "SEO"],
    icon: Globe2,
  },
  {
    title: "Product Engineering",
    id: "product-engineering",
    medium: "Platforms",
    description: "Custom web apps, SaaS platforms, dashboards, portals, and internal tools designed and engineered for real business use.",
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    icon: Layers3,
  },
  {
    title: "Mobile Applications",
    id: "mobile-applications",
    medium: "iOS / Android",
    description: "Mobile applications with smooth onboarding, practical workflows, notifications, and scalable release foundations.",
    technologies: ["Flutter", "SwiftUI", "Kotlin", "Firebase", "iOS / Android"],
    icon: Smartphone,
  },
  {
    title: "CRM Systems",
    id: "crm-systems",
    medium: "Sales Ops",
    description: "Custom CRM platforms for lead capture, follow-ups, pipelines, account history, sales activity, and business reporting.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "CRM APIs", "Analytics"],
    icon: Layers3,
  },
  {
    title: "HRMS Platforms",
    id: "hrms-platforms",
    medium: "People Ops",
    description: "HR software for employee records, attendance, leave management, payroll workflows, approvals, and team administration.",
    technologies: ["React", "PostgreSQL", "Role-based Access", "Payroll", "Reports"],
    icon: UsersRound,
  },
  {
    title: "Automation Systems",
    id: "automation-systems",
    medium: "AI / Integrations",
    description: "AI-assisted workflows, integrations, admin tools, and internal automations that reduce repetitive manual work.",
    technologies: ["OpenAI", "Python", "Webhooks", "n8n", "APIs"],
    icon: Bot,
  },
]

export function WorkSection() {
  return (
    <section className="services-band" id="work" aria-labelledby="services-title">
      <div className="section-shell services-showcase">
        <div className="section-heading" data-reveal>
          <span className="eyebrow">What we build</span>
          <h2 id="services-title">Software designed around how your business actually works.</h2>
          <p>Thoughtful digital products for teams that want to launch faster, operate smarter, and grow with confidence.</p>
        </div>
        <div className="services-tiles">
          {services.map(({ id, title, medium, description, technologies, icon: Icon }) => {
            const page = servicePages.find((item) => item.tile === id)
            return (
              <article id={id} className="service-cell" key={id} data-reveal>
                <div className="service-cell-top">
                  <Icon size={25} strokeWidth={1.4} aria-hidden="true" />
                  <span>{medium}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="tech-list" aria-label="Technologies">
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                {page && (
                  <Link className="service-page-link" href={`/services/${page.slug}`} aria-label={`View service details for ${title}`}>
                    View service details
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
