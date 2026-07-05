"use client"

import { useRef, useEffect } from "react"
import { HighlightText } from "@/components/highlight-text"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function PrinciplesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const principlesRef = useRef<HTMLDivElement>(null)

  const principles = [
    {
      number: "01",
      titleParts: [
        { text: "DISCOVER", highlight: true },
      ],
      description: "We understand your business model, users, workflows, pain points, risks, and success goals.",
      align: "left",
    },
    {
      number: "02",
      titleParts: [
        { text: "ARCHITECT", highlight: true },
      ],
      description: "We define product structure, technical approach, integrations, release scope, and delivery milestones.",
      align: "right",
    },
    {
      number: "03",
      titleParts: [
        { text: "DESIGN", highlight: true },
      ],
      description: "We create user journeys and interface systems that are clear, polished, and practical for repeated use.",
      align: "left",
    },
    {
      number: "04",
      titleParts: [
        { text: "BUILD", highlight: true },
      ],
      description: "We develop in structured iterations with review points, clean code, and production-focused quality checks.",
      align: "right",
    },
    {
      number: "05",
      titleParts: [
        { text: "LAUNCH", highlight: true },
      ],
      description: "We prepare deployment, analytics, documentation, handover, and post-launch support so the product is ready for real users.",
      align: "left",
    },
  ]

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !principlesRef.current) return

    const ctx = gsap.context(() => {
      // Header slide in
      gsap.from(headerRef.current, {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      // Each principle slides in from its aligned side
      const articles = principlesRef.current?.querySelectorAll("article")
      articles?.forEach((article, index) => {
        const isRight = principles[index].align === "right"
        gsap.from(article, {
          x: isRight ? 80 : -80,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: article,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="principles" className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12">
      {/* Section header */}
      <div ref={headerRef} className="mb-24">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">03 / Process</span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">CLEAR STAGES</h2>
        <p className="mt-6 max-w-2xl font-mono text-sm text-muted-foreground leading-relaxed">
          We keep discovery, product decisions, design, development, testing, and launch preparation connected from
          the first call to production.
        </p>
      </div>

      {/* Staggered principles */}
      <div ref={principlesRef} className="space-y-24 md:space-y-32">
        {principles.map((principle, index) => (
          <article
            key={index}
            className={`flex flex-col ${
              principle.align === "right" ? "items-end text-right" : "items-start text-left"
            }`}
          >
            {/* Annotation label */}
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              {principle.number} / {principle.titleParts[0].text.split(" ")[0]}
            </span>

            <h3 className="font-[var(--font-bebas)] text-4xl md:text-6xl lg:text-8xl tracking-tight leading-none">
              {principle.titleParts.map((part, i) =>
                part.highlight ? (
                  <HighlightText key={i} parallaxSpeed={0.6}>
                    {part.text}
                  </HighlightText>
                ) : (
                  <span key={i}>{part.text}</span>
                ),
              )}
            </h3>

            {/* Description */}
            <p className="mt-6 max-w-md font-mono text-sm text-muted-foreground leading-relaxed">
              {principle.description}
            </p>

            {/* Decorative line */}
            <div className={`mt-8 h-[1px] bg-border w-24 md:w-48 ${principle.align === "right" ? "mr-0" : "ml-0"}`} />
          </article>
        ))}
      </div>

      <div className="mt-24 border-t border-border/30 pt-10">
        <h3 className="font-[var(--font-bebas)] text-4xl tracking-tight">Production quality starts before launch day.</h3>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            "Requirements are translated into workflows, not just feature lists.",
            "Interfaces are designed for scanning, decision-making, and daily use.",
            "Architecture accounts for roles, permissions, data ownership, and integrations.",
            "Launch includes performance checks, deployment readiness, documentation, and handover.",
          ].map((item) => (
            <p key={item} className="border-l border-accent/60 pl-4 font-mono text-xs text-muted-foreground leading-relaxed">
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
