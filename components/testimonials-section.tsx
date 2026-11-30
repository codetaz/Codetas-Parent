"use client"

import { useRef, useState } from "react"

const testimonials = [
  {
    service: "Website Development",
    name: "Aarav Mehta",
    role: "Founder · Digital Startup",
    text: "Codetaz understood exactly what we wanted to achieve. They transformed our ideas into a clean, modern website that communicates our brand much better. The entire process was smooth, organized, and professional.",
  },
  {
    service: "Custom Software",
    name: "Rohan Kapoor",
    role: "Co-Founder · Technology Company",
    text: "We needed more than just another dashboard. We needed a system that actually understood our operations. Codetaz helped us streamline our workflows with a solution that is practical, scalable, and easy for our team to use.",
  },
  {
    service: "CRM Development",
    name: "Priya Sharma",
    role: "Operations Manager · Sales & Marketing",
    text: "Managing leads and tracking follow-ups used to involve too many manual steps. Codetaz helped us bring everything into one place. The improved visibility and automation have made a real difference to our daily operations.",
  },
  {
    service: "Mobile Application",
    name: "Ishaan Verma",
    role: "Founder · Consumer Startup",
    text: "From the initial concept to the final application, the team was thoughtful about every detail. The interface feels intuitive, the experience is smooth, and the development process was handled with great attention.",
  },
  {
    service: "HRMS Platform",
    name: "Neha Agarwal",
    role: "HR Lead · Growing Business",
    text: "We wanted to simplify employee management without introducing unnecessary complexity. Codetaz helped us build a structured platform for attendance, employee records, and internal workflows. Exactly the kind of practical solution we needed.",
  },
  {
    service: "Automation & Integrations",
    name: "Aditya Nair",
    role: "Business Owner · Technology & Services",
    text: "What stood out was their ability to understand the bigger picture. They connected different tools and automated repetitive processes that previously consumed a lot of our team's time. Great technical thinking and execution.",
  },
]

export function TestimonialsSection() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function goTo(index: number) {
    const node = track.current
    if (!node) return
    const next = (index + testimonials.length) % testimonials.length
    node.scrollTo({
      left: next * node.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    })
  }

  return (
    <section id="testimonials" className="testimonials-band" aria-labelledby="testimonials-title">
      <div className="section-shell">
        <div className="section-heading" data-reveal>
          <h2 id="testimonials-title">Client testimonials</h2>
        </div>
        <div className="testimonial-carousel">
          <div
            id="testimonial-slides"
            className="testimonial-track"
            ref={track}
            tabIndex={0}
            aria-label="Client testimonials"
            onScroll={(event) => {
              const node = event.currentTarget
              if (node.clientWidth) setActive(Math.round(node.scrollLeft / node.clientWidth))
            }}
          >
            {testimonials.map(({ service, name, role, text }) => (
              <figure className="testimonial-quote" key={name}>
                <span className="eyebrow testimonial-service">{service}</span>
                <span className="testimonial-mark" aria-hidden="true">“</span>
                <blockquote>{text}</blockquote>
                <figcaption>
                  <strong>{name}</strong>
                  <span>{role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="testimonial-controls">
            <button type="button" aria-label="Previous testimonial" aria-controls="testimonial-slides" onClick={() => goTo(active - 1)}>←</button>
            <span aria-live="polite">{active + 1} / {testimonials.length}</span>
            <button type="button" aria-label="Next testimonial" aria-controls="testimonial-slides" onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
      </div>
    </section>
  )
}
