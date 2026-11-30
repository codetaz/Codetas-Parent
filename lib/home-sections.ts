export const homeSections = {
  hero: "/",
  signals: "/about",
  work: "/work",
  principles: "/process",
  testimonials: "/testimonials",
  colophon: "/contact",
  "crm-systems": "/work/crm-systems",
  "hrms-platforms": "/work/hrms-platforms",
  "automation-systems": "/work/automation-systems",
} as const

export type HomeSection = keyof typeof homeSections

export function sectionForPath(path: string): HomeSection | undefined {
  return (Object.keys(homeSections) as HomeSection[]).find((id) => homeSections[id] === path)
}
