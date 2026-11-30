import { notFound } from "next/navigation"
import { HomePage } from "@/components/home-page"
import { homeSections, sectionForPath } from "@/lib/home-sections"

export const dynamicParams = false

export function generateStaticParams() {
  return Object.values(homeSections)
    .filter((path) => path !== "/")
    .map((path) => ({ section: path.slice(1).split("/") }))
}

export default async function SectionPage({ params }: { params: Promise<{ section: string[] }> }) {
  const { section } = await params
  if (!sectionForPath(`/${section.join("/")}`)) notFound()
  return <HomePage showLoader={false} />
}
