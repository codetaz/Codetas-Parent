import { HeroSection } from "@/components/hero-section"
import { SignalsSection } from "@/components/signals-section"
import { WorkSection } from "@/components/work-section"
import { PrinciplesSection } from "@/components/principles-section"
import { ColophonSection } from "@/components/colophon-section"
import { SideNav } from "@/components/side-nav"

export default function Page() {
  const emailJsConfig = {
    serviceId: process.env.NEXT_PUBLIC_EMAIL_JS_SERVICE_KEY_GMAIL_SERVICE ?? "",
    contactTemplateId: process.env.NEXT_PUBLIC_EMAIL_JS_TEMPLATE_ID_GMAIL_SERVICE_FOR_CONTACT_US ?? "",
    publicKey: process.env.NEXT_PUBLIC_EMAIL_JS_PUBLIC_KEY ?? "",
  }

  return (
    <main className="relative min-h-screen">
      <SideNav />
      <div className="grid-bg fixed inset-0 opacity-30" aria-hidden="true" />

      <div className="relative z-10">
        <HeroSection />
        <SignalsSection />
        <WorkSection />
        <PrinciplesSection />
        <ColophonSection emailJsConfig={emailJsConfig} />
      </div>
    </main>
  )
}
