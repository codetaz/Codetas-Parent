"use client"

import { useRef } from "react"
import { InquiryForm } from "@/components/inquiry-form"
import type { EmailJsContactConfig } from "@/lib/emailservice"

export function ServiceInquiry({ emailJsConfig }: { emailJsConfig: EmailJsContactConfig }) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button type="button" className="action action-primary" aria-haspopup="dialog" aria-controls="service-inquiry" onClick={() => dialog.current?.showModal()}>
        Discuss your project
      </button>
      <dialog ref={dialog} className="service-inquiry-dialog" id="service-inquiry" aria-labelledby="service-inquiry-title" data-lenis-prevent>
        <div className="service-inquiry-heading">
          <h2 id="service-inquiry-title">Discuss your project</h2>
          <button type="button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <InquiryForm emailJsConfig={emailJsConfig} />
      </dialog>
    </>
  )
}
