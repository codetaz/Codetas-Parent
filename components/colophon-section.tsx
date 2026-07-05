"use client"

import { type FormEvent, useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { type EmailJsContactConfig, sendContactEmail } from "@/lib/emailservice"

gsap.registerPlugin(ScrollTrigger)

type ColophonSectionProps = {
  emailJsConfig: EmailJsContactConfig
}

export function ColophonSection({ emailJsConfig }: ColophonSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [submissionError, setSubmissionError] = useState("")
  const [budgetCurrency, setBudgetCurrency] = useState("USD")
  const [budgetRange, setBudgetRange] = useState("")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    setSubmissionStatus("sending")
    setSubmissionError("")

    try {
      await sendContactEmail(form, emailJsConfig)

      form.reset()
      setBudgetCurrency("USD")
      setBudgetRange("")
      setSubmissionStatus("sent")
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to send project inquiry."

      console.error("EmailJS contact form failed:", error)
      setSubmissionError(message)
      setSubmissionStatus("error")
    }
  }

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (headerRef.current) {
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
      }

      if (gridRef.current) {
        const columns = gridRef.current.querySelectorAll(":scope > *")
        gsap.from(columns, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      }

      if (footerRef.current) {
        gsap.from(footerRef.current, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="colophon"
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12 border-t border-border/30"
    >
      <div ref={headerRef} className="mb-16">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">04 / Contact</span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
          TELL US WHAT YOU WANT TO BUILD
        </h2>
        <p className="mt-6 max-w-2xl font-mono text-sm text-muted-foreground leading-relaxed">
          Share your product idea, business goal, timeline, and current challenges. You will hear directly from the
          people who can help plan and build it.
        </p>
      </div>

      <div ref={gridRef} className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="border-t border-border/50 pt-6">
          <h3 className="font-[var(--font-bebas)] text-4xl tracking-tight">Project inquiries</h3>
          <p className="mt-5 font-mono text-xs text-muted-foreground leading-relaxed">
            Codetaz is best suited for businesses that need professional websites, web applications, mobile apps, CRM
            systems, HRMS platforms, dashboards, automation tools, or custom software with clear operational value.
          </p>
          <div className="mt-8 space-y-5 font-mono text-xs">
            <div>
              <p className="uppercase tracking-[0.3em] text-muted-foreground">Email</p>
              <a href="mailto:codetaz.dev@gmail.com" className="mt-2 block text-foreground hover:text-accent">
                codetaz.dev@gmail.com
              </a>
            </div>
            <div>
              <p className="uppercase tracking-[0.3em] text-muted-foreground">Phone</p>
              <a href="tel:+916393755232" className="mt-2 block text-foreground hover:text-accent">
                +91 639-375-5232
              </a>
              <a href="tel:+919369488728" className="mt-2 block text-foreground hover:text-accent">
                +91 936-948-8728
              </a>
            </div>
            <div>
              <p className="uppercase tracking-[0.3em] text-muted-foreground">Availability</p>
              <p className="mt-2 text-foreground">New project discovery calls are open this month.</p>
            </div>
          </div>
        </aside>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          {[
            ["Name", "name"],
            ["Email", "email"],
            ["Phone", "phone"],
            ["Project Type", "project_type"],
          ].map(([label, name]) => (
            <label
              key={label}
              className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground"
            >
              {label}
              <input
                className="border border-border/60 bg-card px-4 py-3 font-mono text-sm normal-case tracking-normal text-foreground outline-none transition-colors focus:border-accent"
                name={name}
                type={label === "Email" ? "email" : label === "Phone" ? "tel" : "text"}
                required={label === "Name" || label === "Email"}
              />
            </label>
          ))}
          <div className="grid gap-4 sm:grid-cols-[0.45fr_1fr]">
            <label className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Currency
              <select
                className="h-[46px] border border-border/60 bg-card px-4 py-3 font-mono text-sm normal-case tracking-normal text-foreground outline-none transition-colors focus:border-accent"
                name="budget_currency"
                value={budgetCurrency}
                onChange={(event) => setBudgetCurrency(event.target.value)}
              >
                <option value="USD">Dollars (USD)</option>
                <option value="EUR">Euro (EUR)</option>
                <option value="INR">Indian Rupees (INR)</option>
              </select>
            </label>
            <label className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              Budget Range
              <input
                className="h-[46px] border border-border/60 bg-card px-4 py-3 font-mono text-sm normal-case tracking-normal text-foreground outline-none transition-colors focus:border-accent"
                name="budget_range"
                type="text"
                value={budgetRange}
                onChange={(event) => setBudgetRange(event.target.value)}
              />
            </label>
          </div>
          <input type="hidden" name="budget_with_currency" value={`${budgetCurrency} ${budgetRange}`.trim()} />
          <label className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Timeline
            <input
              className="border border-border/60 bg-card px-4 py-3 font-mono text-sm normal-case tracking-normal text-foreground outline-none transition-colors focus:border-accent"
              name="timeline"
              type="text"
            />
          </label>
          <label className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Project Details
            <textarea
              className="min-h-36 resize-y border border-border/60 bg-card px-4 py-3 font-mono text-sm normal-case tracking-normal text-foreground outline-none transition-colors focus:border-accent"
              name="project_details"
              required
            />
          </label>
          <button
            type="submit"
            disabled={submissionStatus === "sending"}
            className="mt-2 border border-foreground/20 px-6 py-4 font-mono text-xs uppercase tracking-widest text-foreground transition-all duration-200 hover:border-accent hover:text-accent"
          >
            {submissionStatus === "sending" ? "Sending..." : "Send Project Inquiry"}
          </button>
          {submissionStatus === "sent" && (
            <p className="font-mono text-xs text-accent">
              Thank you for reaching out. We will review your project details and get back to you soon.
            </p>
          )}
          {submissionStatus === "error" && (
            <p className="font-mono text-xs text-destructive">
              {submissionError || "Something went wrong. Please email codetaz.dev@gmail.com directly."}
            </p>
          )}
        </form>
      </div>

      <div className="mt-24 border-y border-border/30 py-12">
        <h3 className="font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">
          READY TO BUILD YOUR NEXT DIGITAL PRODUCT?
        </h3>
        <p className="mt-5 max-w-2xl font-mono text-sm text-muted-foreground leading-relaxed">
          Whether you need a website, app, CRM, HRMS, dashboard, automation system, or custom software, Codetaz can help
          you plan, design, build, and launch it with clarity.
        </p>
        <a
          href="mailto:codetaz.dev@gmail.com"
          className="mt-8 inline-flex border border-foreground/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-foreground transition-all duration-200 hover:border-accent hover:text-accent"
        >
          Book a Call
        </a>
      </div>

      <div
        ref={footerRef}
        className="mt-24 pt-8 border-t border-border/20 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
          (c) 2026 Codetaz. All rights reserved.
        </p>
        <div className="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {[
            ["Services", "#work"],
            ["Process", "#principles"],
            ["About", "#signals"],
            ["Contact", "#colophon"],
          ].map(([label, href]) => (
            <a key={label} href={href} className="hover:text-accent">
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
