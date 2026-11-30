import { HomeSectionNavigation, ScrollButton } from "@/components/section-link"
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

import { emailJsConfig } from "@/lib/emailjs-config"
import { site } from "@/lib/site"

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": site.url + "/#website", url: site.url + "/", name: site.name, publisher: { "@id": site.url + "/#organization" } },
    {
      "@type": "Organization",
      "@id": site.url + "/#organization",
      name: site.name,
      url: site.url + "/",
      description: site.description,
      logo: site.url + "/codetaz-apple-icon.png",
      email: "codetaz.dev@gmail.com",
    },
  ],
}

export function HomePage({ showLoader = true }: { showLoader?: boolean }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      {showLoader && (
        <div className="page-loader" aria-hidden="true">
          <div className="page-loader-inner"><SplitFlapText /></div>
        </div>
      )}
      <ScrollButton className="skip-link" target="main-content">Skip to content</ScrollButton>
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
      <HomeSectionNavigation />
    </>
  )
}
