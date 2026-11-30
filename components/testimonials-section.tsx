// Replace these sample entries with approved client testimonials.
const placeholderTestimonials = [
  { name: "Sample client A", initials: "A", role: "Product Lead", company: "Example company", text: "Placeholder for a client’s experience taking a product from discovery to launch." },
  { name: "Sample client B", initials: "B", role: "Operations Lead", company: "Example company", text: "Placeholder for a client’s perspective on improving an internal workflow." },
  { name: "Sample client C", initials: "C", role: "Founder", company: "Example company", text: "Placeholder for a client’s feedback on the design and engineering process." },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="testimonials-band" aria-labelledby="testimonials-title">
      <div className="section-shell">
        <div className="section-heading" data-reveal>
          <h2 id="testimonials-title">Testimonials</h2>
          <p>Placeholder testimonials</p>
        </div>
        <div className="testimonial-layout">
          {placeholderTestimonials.map(({ name, initials, role, company, text }) => (
            <figure className="testimonial-quote" key={name} data-reveal>
              <span className="testimonial-mark" aria-hidden="true">“</span>
              <blockquote>{text}</blockquote>
              <figcaption>
                <span className="initials" aria-hidden="true">{initials}</span>
                <div><strong>{name}</strong><span>{role} · {company}</span></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
