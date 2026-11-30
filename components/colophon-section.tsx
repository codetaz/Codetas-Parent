"use client"

import { type FormEvent, useState } from "react"
import { type EmailJsContactConfig, sendContactEmail } from "@/lib/emailservice"

type ColophonSectionProps = {
  emailJsConfig: EmailJsContactConfig
}

export function ColophonSection({ emailJsConfig }: ColophonSectionProps) {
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

  return (
    <section
      id="colophon"
      className="section-shell contact-section"
      aria-labelledby="contact-title"
    >
      <div className="section-heading" data-reveal>
        <span className="eyebrow">Contact</span>
        <h2 id="contact-title">
          TELL US WHAT YOU WANT TO BUILD
        </h2>
        <p>
          Share your product idea, business goal, timeline, and current challenges. You will hear directly from the
          people who can help plan and build it.
        </p>
      </div>

      <div className="contact-grid">
        <aside className="tile inquiry-tile" data-reveal>
          <h3>Project inquiries</h3>
          <p>
            Codetaz is best suited for businesses that need professional websites, web applications, mobile apps, CRM
            systems, HRMS platforms, dashboards, automation tools, or custom software with clear operational value.
          </p>
          <div className="contact-details">
            <div>
              <p className="eyebrow">Email</p>
              <a href="mailto:codetaz.dev@gmail.com" className="mt-2 block text-foreground hover:text-accent">
                codetaz.dev@gmail.com
              </a>
            </div>
            <div>
              <p className="eyebrow">Phone</p>
              <a href="tel:+916393755232" className="mt-2 block text-foreground hover:text-accent">
                +91 639-375-5232
              </a>
              <a href="tel:+919369488728" className="mt-2 block text-foreground hover:text-accent">
                +91 936-948-8728
              </a>
            </div>
            <div>
              <p className="eyebrow contact-availability">Availability</p>
              <p className="mt-2 text-foreground">New project discovery calls are open this month.</p>
            </div>
          </div>
        </aside>
        <form id="inquiry-form" className="contact-form" onSubmit={handleSubmit} aria-busy={submissionStatus === "sending"}>
          <div className="contact-form-fields">
            {[
              ["Name", "name"],
              ["Email", "email"],
              ["Phone", "phone"],
              ["Project Type", "project_type"],
            ].map(([label, name]) => (
              <label key={label}>
                {label}
                <input
                  name={name}
                  type={label === "Email" ? "email" : label === "Phone" ? "tel" : "text"}
                  required={label === "Name" || label === "Email"}
                />
              </label>
            ))}
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                Currency
                <select
                  name="budget_currency"
                  value={budgetCurrency}
                  onChange={(event) => setBudgetCurrency(event.target.value)}
                >
                  <option value="USD">Dollars (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                  <option value="INR">Indian Rupees (INR)</option>
                </select>
              </label>
              <label>
                Budget Range
                <input
                  name="budget_range"
                  type="text"
                  value={budgetRange}
                  onChange={(event) => setBudgetRange(event.target.value)}
                />
              </label>
            </div>
            <input type="hidden" name="budget_with_currency" value={`${budgetCurrency} ${budgetRange}`.trim()} />
            <label>
              Timeline
              <input
                name="timeline"
                type="text"
              />
            </label>
            <label>
              Project Details
              <textarea
                name="project_details"
                required
              />
            </label>
          </div>
          <button
            type="submit"
            disabled={submissionStatus === "sending"}
            className="action action-primary"
          >
            {submissionStatus === "sending" && <span className="form-spinner" aria-hidden="true" />}
            {submissionStatus === "sending" ? "Sending..." : "Send Project Inquiry"}
          </button>
          <div role="status">
            {submissionStatus === "sent" && (
              <div className="form-success">
                <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
                  <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path pathLength="1" d="m14 24 7 7 13-14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <strong>Inquiry sent</strong>
                  <p>Thank you for reaching out. We will review your project details and get back to you soon.</p>
                </div>
              </div>
            )}
          </div>
          {submissionStatus === "error" && (
            <p role="alert" className="text-destructive">
              {submissionError || "Something went wrong. Please email codetaz.dev@gmail.com directly."}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
