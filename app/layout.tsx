import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SmoothScroll } from "@/components/smooth-scroll"
import "lenis/dist/lenis.css"
import { site } from "@/lib/site"
import "./globals.css"
import "./thread-theme.css"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/",
    title: site.title,
    description: site.description,
    images: [{ url: "/codetaz-social.png", width: 1200, height: 630, alt: "Codetaz Digital Product Studio" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: ["/codetaz-social.png"] },
  icons: {
    icon: [
      { url: "/codetaz-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/codetaz-icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [{ url: "/codetaz-apple-icon.png", sizes: "180x180" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  )
}
