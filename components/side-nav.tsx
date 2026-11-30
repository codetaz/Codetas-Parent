"use client"

import { SectionLink } from "@/components/section-link"
import { SplitFlapText } from "@/components/split-flap-text"
import { useEffect, useRef, useState } from "react"

const sections = [
  { id: "signals", label: "About" },
  { id: "work", label: "Services" },
  { id: "principles", label: "Process" },
  { id: "testimonials", label: "Testimonials" },
  { id: "colophon", label: "Contact" },
] as const

export function SideNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  return (
    <header className="portfolio-header">
      <SectionLink className="portfolio-brand" section="hero" aria-label="Codetaz home" onClick={() => setMenuOpen(false)}>
        <SplitFlapText delay={1450} />
      </SectionLink>
      <button
        ref={menuButton}
        type="button"
        className="portfolio-menu"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav id="primary-navigation" aria-label="Primary navigation" data-open={menuOpen}>
        {sections.map(({ id, label }) => (
          <SectionLink key={id} section={id} onClick={() => setMenuOpen(false)}>{label}</SectionLink>
        ))}
      </nav>
    </header>
  )
}
