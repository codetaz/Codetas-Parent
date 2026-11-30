"use client"

import { type FormEvent, useState } from "react"
import { type EmailJsContactConfig, sendContactEmail } from "@/lib/emailservice"

export function InquiryForm({ emailJsConfig }: { emailJsConfig: EmailJsContactConfig }) {
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [submissionError, setSubmissionError] = useState("")
  const [budgetCurrency, setBudgetCurrency] = useState("USD")
  const [budgetRange, setBudgetRange] = useState("")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget
    if (submissionStatus === "sending") return

    const name = form.elements.namedItem("name") as HTMLInputElement
    const details = form.elements.namedItem("project_details") as HTMLTextAreaElement

    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.")
    details.setCustomValidity(details.value.trim() ? "" : "Enter your project details.")

    if (!form.reportValidity()) return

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
    <form
      id="inquiry-form"
      className="contact-form"
      onSubmit={handleSubmit}
      onInput={(event) => {
        const field = event.target
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
          field.setCustomValidity("")
        }
      }}
      aria-busy={submissionStatus === "sending"}
    >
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
              required={name === "name" || name === "email" || name === "phone"}
              inputMode={name === "phone" ? "numeric" : undefined}
              pattern={name === "phone" ? "[0-9]{10}" : undefined}
              title={name === "phone" ? "Enter exactly 10 digits." : undefined}
              onInput={name === "phone" ? (event) => {
                const field = event.currentTarget
                const digits = field.value.replace(/[^0-9]/g, "").slice(0, 10)
                if (field.value !== digits) field.value = digits
              } : undefined}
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
  )
}
