"use client"

import { useRef, useState } from "react"

const samples = [
  { name: "Ananya Rao", initials: "AR", text: "We came in with sketches and a long feature list. The team helped us narrow the first release, and the prototype gave us something we could put in front of users before development started." },
  { name: "Rohan Mehta", initials: "RM", text: "Our team used to track every inquiry in a spreadsheet. Having one place to see who owned each follow-up made our Monday handover much easier." },
  { name: "Emma Wilson", initials: "EW", text: "We could review the website as it came together, which made it easier to give feedback. At handover, I could update the main pages myself without asking a developer." },
]

export function TestimonialsSection() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function goTo(index: number) {
    const node = track.current
    if (!node) return
    const next = (index + samples.length) % samples.length
    node.scrollTo({
      left: next * node.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    })
  }

  return (
    <section id="testimonials" className="testimonials-band" aria-labelledby="testimonials-title">
      <div className="section-shell">
        <div className="section-heading" data-reveal>
          <h2 id="testimonials-title">Testimonials</h2>
          <p>Illustrative examples · Fictional names and experiences</p>
        </div>
        <div className="testimonial-carousel">
          <div
            id="testimonial-slides"
            className="testimonial-track"
            ref={track}
            tabIndex={0}
            aria-label="Sample testimonials"
            onScroll={(event) => {
              const node = event.currentTarget
              if (node.clientWidth) setActive(Math.round(node.scrollLeft / node.clientWidth))
            }}
          >
            {samples.map(({ name, initials, text }) => (
              <figure className="testimonial-quote" key={name}>
                <span className="testimonial-mark" aria-hidden="true">“</span>
                <blockquote>{text}</blockquote>
                <figcaption><span className="initials" aria-hidden="true">{initials}</span>{name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="testimonial-controls">
            <button type="button" aria-label="Previous testimonial" aria-controls="testimonial-slides" onClick={() => goTo(active - 1)}>←</button>
            <span aria-live="polite">{active + 1} / {samples.length}</span>
            <button type="button" aria-label="Next testimonial" aria-controls="testimonial-slides" onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
