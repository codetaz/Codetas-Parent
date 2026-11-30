import { SplitFlapText } from "@/components/split-flap-text"
import { HeroSection } from "@/components/hero-section"
import { SignalsSection } from "@/components/signals-section"
import { WorkSection } from "@/components/work-section"
import { PrinciplesSection } from "@/components/principles-section"
import { ColophonSection } from "@/components/colophon-section"
import { SideNav } from "@/components/side-nav"

import { SiteMotion } from "@/components/site-motion"
import { SiteFooter } from "@/components/site-footer"
import { TestimonialsSection } from "@/components/testimonials-section"

export default function Page() {
  const emailJsConfig = {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "",
    contactTemplateId: process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID ?? "",
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "",
  }

  return (
    <>
      <div className="page-loader" aria-hidden="true">
        <div className="page-loader-inner"><SplitFlapText /></div>
      </div>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SideNav />
      <main id="main-content">
        <HeroSection />
        <WorkSection />
        <PrinciplesSection />
        <SignalsSection />
        <TestimonialsSection />
        <ColophonSection emailJsConfig={emailJsConfig} />
      </main>
      <SiteFooter />
      <SiteMotion />
    </>
  )
}
