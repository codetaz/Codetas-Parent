import type { MetadataRoute } from "next"
import { servicePages } from "@/lib/service-pages"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/` }, ...servicePages.map(({ slug }) => ({ url: `${site.url}/services/${slug}` }))]
}
