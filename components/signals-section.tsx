import { SectionLink } from "@/components/section-link"

const signals = [
  {
    label: "About",
    title: "A digital studio focused on outcomes, not just deliverables.",
    note: "We work directly with founders, startups, and growing businesses to turn ideas into practical digital systems. From strategy and UI design to development and launch, every decision supports your users, workflows, and growth.",
  },
  {
    label: "Who we are",
    title: "We build software that respects the way real teams work.",
    note: "Codetaz builds dependable websites, web apps, mobile apps, CRM systems, HRMS platforms, dashboards, portals, and custom software that simplify work instead of creating more complexity.",
  },
  {
    label: "Values",
    title: "Strategic, organized, reliable.",
    note: "We connect decisions to business goals, define scope and delivery stages clearly, and build with clean structure, performance, maintainability, and launch readiness in mind.",
  },
  {
    label: "Clients",
    title: "What clients say about Codetaz.",
    note: "Codetaz helped turn our rough idea into a clean product with clear structure and smooth execution. Communication was direct, timelines were clear, and the final product felt polished from day one.",
  },
  {
    label: "FAQ",
    title: "Frequently asked questions.",
    note: "Have an idea, workflow, or business problem you want to turn into software? We can discuss the best way to shape, design, build, launch, and improve it.",
  },
]

export function SignalsSection() {
  return (
    <section id="signals" className="section-shell" aria-labelledby="about-title">
      <div className="section-heading" data-reveal>
        <span className="eyebrow">About</span>
        <h2 id="about-title">INDEPENDENT BUILDERS</h2>
        <p>Codetaz combines product strategy, interface design, and full-stack development to help businesses launch websites, applications, and software systems that are practical, scalable, and easy to use.</p>
      </div>
      <div className="about-grid">
        {signals.map((signal) => (
          <article className="tile about-tile" key={signal.label} data-reveal>
            <span className="eyebrow">{signal.label}</span>
            <h3>{signal.title}</h3>
            {signal.note && <p>{signal.note}</p>}
            {signal.label === "Clients" && <SectionLink className="about-link" section="testimonials">Read client feedback</SectionLink>}
            {signal.label === "FAQ" && <SectionLink className="about-link" section="colophon">Book a Call</SectionLink>}
          </article>
        ))}
      </div>
    </section>
  )
}
