"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: "AI-ready Websites",
    medium: "Websites",
    description: "High-trust websites, landing pages, portfolio sites, and company websites built for performance, SEO, clarity, and conversion.",
    span: "col-span-2 row-span-2",
  },
  {
    title: "Product Engineering",
    medium: "Platforms",
    description: "Custom web apps, SaaS platforms, dashboards, portals, and internal tools designed and engineered for real business use.",
    span: "col-span-1 row-span-1",
  },
  {
    title: "Mobile Applications",
    medium: "iOS / Android",
    description: "Mobile applications with smooth onboarding, practical workflows, notifications, and scalable release foundations.",
    span: "col-span-1 row-span-2",
  },
  {
    title: "CRM Systems",
    medium: "Sales Ops",
    description: "Custom CRM platforms for lead capture, follow-ups, pipelines, account history, sales activity, and business reporting.",
    span: "col-span-1 row-span-1",
  },
  {
    title: "HRMS Platforms",
    medium: "People Ops",
    description: "HR software for employee records, attendance, leave management, payroll workflows, approvals, and team administration.",
    span: "col-span-2 row-span-1",
  },
  {
    title: "Automation Systems",
    medium: "AI / Integrations",
    description: "AI-assisted workflows, integrations, admin tools, and internal automations that reduce repetitive manual work.",
    span: "col-span-1 row-span-1",
  },
]

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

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
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">02 / Services</span>
          <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">END-TO-END SOLUTIONS</h2>
        </div>
        <p className="hidden md:block max-w-xs font-mono text-xs text-muted-foreground text-right leading-relaxed">
          We help you launch faster, operate smarter, and scale with software built around your actual business needs.
        </p>
      </div>

      {/* Asymmetric grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[180px] md:auto-rows-[200px]"
      >
        {services.map((service, index) => (
          <WorkCard key={index} service={service} index={index} persistHover={index === 0} />
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Discovery-first planning",
            body: "We clarify requirements, user journeys, data flows, integrations, and success metrics before development begins.",
          },
          {
            title: "Production-minded engineering",
            body: "We structure code, APIs, components, and deployment environments for long-term maintainability.",
          },
          {
            title: "Launch and growth support",
            body: "We support release preparation, analytics, improvements, handover, and future product iterations.",
          },
        ].map((item) => (
          <div key={item.title} className="border-t border-border/50 pt-5">
            <h3 className="font-[var(--font-bebas)] text-3xl tracking-tight text-accent">{item.title}</h3>
            <p className="mt-3 font-mono text-xs text-muted-foreground leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function WorkCard({
  service,
  index,
  persistHover = false,
}: {
  service: {
    title: string
    medium: string
    description: string
    span: string
  }
  index: number
  persistHover?: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLElement>(null)
  const [isScrollActive, setIsScrollActive] = useState(false)

  useEffect(() => {
    if (!persistHover || !cardRef.current) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top 80%",
        onEnter: () => setIsScrollActive(true),
      })
    }, cardRef)

    return () => ctx.revert()
  }, [persistHover])

  const isActive = isHovered || isScrollActive

  return (
    <article
      ref={cardRef}
      className={cn(
        "group relative border border-border/40 p-5 flex flex-col justify-between transition-all duration-500 cursor-pointer overflow-hidden",
        service.span,
        isActive && "border-accent/60",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background layer */}
      <div
        className={cn(
          "absolute inset-0 bg-accent/5 transition-opacity duration-500",
          isActive ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Content */}
      <div className="relative z-10">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {service.medium}
        </span>
        <h3
          className={cn(
            "mt-3 font-[var(--font-bebas)] text-2xl md:text-4xl tracking-tight transition-colors duration-300",
            isActive ? "text-accent" : "text-foreground",
          )}
        >
          {service.title}
        </h3>
      </div>

      {/* Description - reveals on hover */}
      <div className="relative z-10">
        <p
          className={cn(
            "font-mono text-xs text-muted-foreground leading-relaxed transition-all duration-500 max-w-[280px]",
            isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
          )}
        >
          {service.description}
        </p>
      </div>

      {/* Index marker */}
      <span
        className={cn(
          "absolute bottom-4 right-4 font-mono text-[10px] transition-colors duration-300",
          isActive ? "text-accent" : "text-muted-foreground/40",
        )}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Corner line */}
      <div
        className={cn(
          "absolute top-0 right-0 w-12 h-12 transition-all duration-500",
          isActive ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="absolute top-0 right-0 w-full h-[1px] bg-accent" />
        <div className="absolute top-0 right-0 w-[1px] h-full bg-accent" />
      </div>
    </article>
  )
}
