import { ScrollButton } from "@/components/section-link"
import { ServiceInquiry } from "@/components/service-inquiry"
import { SideNav } from "@/components/side-nav"
import { SiteFooter } from "@/components/site-footer"
import { emailJsConfig } from "@/lib/emailjs-config"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { servicePages } from "@/lib/service-pages"
import { site } from "@/lib/site"

type ServicePageProps = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = servicePages.find((item) => item.slug === slug)
  if (!service) notFound()

  const title = `${service.title} | ${site.name}`
  const { description } = service
  const url = `/services/${slug}`
  const images = ["/codetaz-social.png"]

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: site.name, url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = servicePages.find((item) => item.slug === slug)
  if (!service) notFound()

  return (
    <>
      <ScrollButton className="skip-link" target="main-content">Skip to content</ScrollButton>
      <SideNav />
      <main id="main-content" className="service-detail">
        <div className="service-detail-hero">
          <div className="section-shell">
            <nav aria-label="Breadcrumb"><Link href="/">Codetaz</Link> <span aria-hidden="true">/</span> <Link href="/work">Services</Link></nav>
            <header className="section-heading">
              <h1>{service.title}</h1>
              <p>{service.intro}</p>
              <ServiceInquiry emailJsConfig={emailJsConfig} />
            </header>
          </div>
        </div>
        <div className="section-shell service-detail-body">
          <section aria-labelledby="service-scope">
            <h2 id="service-scope">What we can help you build</h2>
            <div className="service-detail-grid">
              {service.items.map(({ title, body }) => (
                <article className="tile" key={title}><h3>{title}</h3><p>{body}</p></article>
              ))}
            </div>
          </section>
          <section aria-labelledby="service-brief">
            <h2 id="service-brief">What to share on the first call</h2>
            <p>{service.brief}</p>
          </section>
          <nav aria-label="Related services">
            {servicePages.filter((item) => item.slug !== slug).map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}`}>{item.title}</Link>
            ))}
          </nav>
        </div>
      </main>
      <SiteFooter standalone />
    </>
  )
}
