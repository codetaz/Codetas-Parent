"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Bot, Globe2, Layers3, Smartphone, UsersRound, type LucideIcon } from "lucide-react"

gsap.registerPlugin(ScrollTrigger)

type Service = {
  title: string
  medium: string
  description: string
  span: string
  technologies: string[]
  icon: LucideIcon
  accentClass: string
  barClass: string
  borderClass: string
  backgroundClass: string
  featured?: boolean
}

const services: Service[] = [
  {
    title: "AI-ready Websites",
    medium: "Websites",
    description: "High-trust websites, landing pages, portfolio sites, and company websites built for performance, SEO, clarity, and conversion.",
    span: "col-span-1 sm:col-span-2 sm:row-span-2",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind", "SEO"],
    icon: Globe2,
    accentClass: "text-orange-400",
    barClass: "bg-orange-400",
    borderClass: "border-orange-500/70",
    backgroundClass: "from-orange-500/[0.06] via-orange-950/[0.03] to-transparent",
    featured: true,
  },
  {
    title: "Product Engineering",
    medium: "Platforms",
    description: "Custom web apps, SaaS platforms, dashboards, portals, and internal tools designed and engineered for real business use.",
    span: "col-span-1 row-span-1",
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    icon: Layers3,
    accentClass: "text-violet-400",
    barClass: "bg-violet-400",
    borderClass: "border-violet-400/40",
    backgroundClass: "from-violet-500/[0.05] via-transparent to-transparent",
  },
  {
    title: "Mobile Applications",
    medium: "iOS / Android",
    description: "Mobile applications with smooth onboarding, practical workflows, notifications, and scalable release foundations.",
    span: "col-span-1 row-span-1",
    technologies: ["Flutter", "SwiftUI", "Kotlin", "Firebase", "iOS / Android"],
    icon: Smartphone,
    accentClass: "text-lime-400",
    barClass: "bg-lime-400",
    borderClass: "border-lime-400/40",
    backgroundClass: "from-lime-500/[0.05] via-transparent to-transparent",
  },
  {
    title: "CRM Systems",
    medium: "Sales Ops",
    description: "Custom CRM platforms for lead capture, follow-ups, pipelines, account history, sales activity, and business reporting.",
    span: "col-span-1 sm:col-span-2",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "CRM APIs", "Analytics"],
    icon: Layers3,
    accentClass: "text-sky-400",
    barClass: "bg-sky-400",
    borderClass: "border-sky-400/40",
    backgroundClass: "from-sky-500/[0.05] via-transparent to-transparent",
  },
  {
    title: "HRMS Platforms",
    medium: "People Ops",
    description: "HR software for employee records, attendance, leave management, payroll workflows, approvals, and team administration.",
    span: "col-span-1 sm:col-span-2",
    technologies: ["React", "PostgreSQL", "Role-based Access", "Payroll", "Reports"],
    icon: UsersRound,
    accentClass: "text-yellow-400",
    barClass: "bg-yellow-400",
    borderClass: "border-yellow-400/40",
    backgroundClass: "from-yellow-500/[0.05] via-transparent to-transparent",
  },
  {
    title: "Automation Systems",
    medium: "AI / Integrations",
    description: "AI-assisted workflows, integrations, admin tools, and internal automations that reduce repetitive manual work.",
    span: "col-span-1 sm:col-span-2",
    technologies: ["OpenAI", "Python", "Webhooks", "n8n", "APIs"],
    icon: Bot,
    accentClass: "text-cyan-400",
    barClass: "bg-cyan-400",
    borderClass: "border-cyan-400/40",
    backgroundClass: "from-cyan-500/[0.05] via-transparent to-transparent",
  },
]

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !gridRef.current) return

    const ctx = gsap.context(() => {
      // Header slide in from left
      gsap.fromTo(
        headerRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      )

      const cards = gridRef.current?.querySelectorAll("article")
      if (cards && cards.length > 0) {
        gsap.set(cards, { y: 60, opacity: 0 })
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12">
      {/* Section header */}
      <div ref={headerRef} className="mb-16 flex items-end justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">02 · What we build</span>
          <h2 className="mt-4 max-w-2xl text-4xl font-medium leading-[0.95] tracking-tight md:text-6xl">Software designed around how your business actually works.</h2>
        </div>
        <p className="hidden md:block max-w-xs font-mono text-xs text-muted-foreground text-right leading-relaxed">
          Thoughtful digital products for teams that want to launch faster, operate smarter, and grow with confidence.
        </p>
      </div>

      {/* Asymmetric grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4 auto-rows-[minmax(250px,auto)] sm:auto-rows-[260px] lg:auto-rows-[260px]"
      >
        {services.map((service, index) => (
          <WorkCard
            key={service.title}
            service={service}
            index={index}
            isActive={hoveredCard === index}
            hasActiveCard={hoveredCard !== null}
            onHoverChange={(isHovered) => setHoveredCard(isHovered ? index : null)}
          />
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          { title: "Discover", body: "Understand the business, users, and requirements before we define the right solution." },
          {
            title: "Build",
            body: "Engineer the product for production with systems that are considered, stable, and maintainable.",
          },
          {
            title: "Grow",
            body: "Launch, measure, improve, and keep the product moving as your business evolves.",
          },
        ].map((item, index) => (
          <div key={item.title} className="border-t border-white/10 pt-5">
            <span className="font-mono text-[10px] text-accent">0{index + 1}</span>
            <h3 className="mt-2 text-xl font-medium tracking-tight">{item.title}</h3>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function WorkCard({
  service,
  index,
  isActive,
  hasActiveCard,
  onHoverChange,
}: {
  service: Service
  index: number
  isActive: boolean
  hasActiveCard: boolean
  onHoverChange: (isHovered: boolean) => void
}) {
  const Icon = service.icon
  return (
    <article
      className={`group relative flex flex-col overflow-hidden border bg-gradient-to-br transition-all duration-500 ease-out ${service.span} ${service.featured ? "p-7 md:p-8 border-orange-500/45 shadow-[0_0_30px_rgba(249,115,22,0.10)]" : "p-5 md:p-6 border-white/10"} ${service.backgroundClass} ${isActive ? `z-20 scale-[1.015] bg-white/[0.025] shadow-2xl ${service.borderClass}` : "z-0"} ${hasActiveCard && !isActive ? "scale-[0.99] opacity-55" : "opacity-100"}`}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
    >
      <div className={`absolute inset-x-0 top-0 h-0.5 ${service.barClass}`} />
      <ServiceIllustration medium={service.medium} accentClass={service.accentClass} />
      <div className="relative z-10 flex flex-1 flex-col">
        <div className="flex items-center gap-4">
          <span className={`grid size-10 place-items-center border border-current/25 bg-background/30 ${service.accentClass}`}>
            <Icon size={20} strokeWidth={1.8} />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{service.medium}</span>
          <span className="ml-auto font-mono text-[10px] text-muted-foreground/70">{String(index + 1).padStart(2, "0")} / 06</span>
        </div>
        <h3 className={`max-w-md font-medium leading-[0.95] tracking-tight ${service.featured ? "mt-6 text-4xl md:text-6xl" : "mt-4 text-3xl md:text-3xl"}`}>
          {service.title.split(" ").map((word, wordIndex) => (
            <span key={wordIndex} className={service.featured && wordIndex === 0 ? service.accentClass : ""}>{word}{" "}</span>
          ))}
        </h3>
        <p className={`max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base ${service.featured ? "mt-5 min-h-24" : "mt-3 min-h-[48px]"}`}>{service.description}</p>
      </div>
      <TechnologyMarquee technologies={service.technologies} accentClass={service.accentClass} />
    </article>
  )
}

function TechnologyMarquee({ technologies, accentClass }: { technologies: string[]; accentClass: string }) {
  const items = [...technologies, ...technologies]

  return (
    <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-white/10 bg-background/70 py-2 backdrop-blur-sm">
      <div className="tech-marquee-track flex w-max items-center whitespace-nowrap will-change-transform">
        {items.map((technology, index) => (
          <span
            key={`${technology}-${index}`}
            aria-hidden={index >= technologies.length}
            className={`flex items-center font-mono text-[9px] uppercase tracking-[0.16em] ${accentClass}`}
          >
            {technology}
            <span className="mx-3 text-muted-foreground/60">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function ServiceIllustration({ medium, accentClass }: { medium: string; accentClass: string }) {
  const lineClass = `border-current/30 ${accentClass}`

  if (medium === "Websites") {
    return <div className={`pointer-events-none absolute right-[-3%] top-[17%] hidden h-64 w-[48%] rounded-sm border ${lineClass} opacity-30 md:block`}>
      <div className="m-3 h-5 border-b border-current/30"><span className="ml-3 inline-block size-1.5 rounded-full bg-current" /></div>
      <div className="m-6 grid grid-cols-3 gap-3"><div className="col-span-2 h-24 border border-current/30" /><div className="h-24 border border-current/30" /><div className="h-16 border border-current/30" /><div className="col-span-2 h-16 border border-current/30" /></div>
    </div>
  }

  if (medium === "Platforms") {
    return <div className={`pointer-events-none absolute right-6 top-12 hidden h-24 w-32 opacity-25 md:block ${accentClass}`}>
      <span className="absolute left-0 top-9 size-3 border border-current" /><span className="absolute right-0 top-0 size-3 border border-current" /><span className="absolute right-0 bottom-0 size-3 border border-current" /><span className="absolute left-3 right-3 top-10 border-t border-current/70" /><span className="absolute right-3 top-3 h-20 border-l border-current/70" />
    </div>
  }

  if (medium === "iOS / Android") {
    return <div className={`pointer-events-none absolute bottom-12 right-8 hidden h-36 w-20 rounded-xl border-2 ${lineClass} opacity-25 md:block`}><span className="absolute left-1/2 top-3 h-1 w-7 -translate-x-1/2 rounded bg-current" /><span className="absolute inset-x-3 top-10 h-10 border border-current/50" /><span className="absolute bottom-4 left-1/2 size-3 -translate-x-1/2 rounded-full border border-current" /></div>
  }

  if (medium === "Sales Ops") {
    return <div className={`pointer-events-none absolute right-10 top-9 hidden gap-2 opacity-25 md:flex ${accentClass}`}>{["h-10", "h-16", "h-8"].map((height, index) => <div key={index} className={`w-10 border border-current/60 ${height}`} />)}</div>
  }

  if (medium === "People Ops") {
    return <div className={`pointer-events-none absolute right-14 top-10 hidden h-20 w-40 opacity-25 md:block ${accentClass}`}><span className="absolute left-1/2 top-0 size-4 -translate-x-1/2 rounded-full border border-current" /><span className="absolute left-1/2 top-4 h-5 border-l border-current" /><span className="absolute left-6 right-6 top-9 border-t border-current" />{["left-4", "left-1/2", "right-4"].map((position) => <span key={position} className={`absolute top-11 size-3 -translate-x-1/2 rounded-full border border-current ${position}`} />)}</div>
  }

  return <div className={`pointer-events-none absolute right-10 top-9 hidden h-20 w-40 opacity-25 md:block ${accentClass}`}><span className="absolute left-0 top-9 size-3 rounded-full border border-current" /><span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 rounded-full border border-current" /><span className="absolute right-0 bottom-0 size-3 rounded-full border border-current" /><span className="absolute left-3 top-10 h-px w-[70px] -rotate-30 bg-current" /><span className="absolute right-3 top-10 h-px w-[70px] rotate-30 bg-current" /></div>
}
