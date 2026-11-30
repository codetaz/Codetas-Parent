"use client"

import { useEffect, type ComponentPropsWithoutRef } from "react"
import { homeSections, sectionForPath, type HomeSection } from "@/lib/home-sections"

function scrollToTarget(target: HTMLElement, smooth: boolean) {
  if (!target.hasAttribute("tabindex")) target.tabIndex = -1
  target.focus({ preventScroll: true })
  target.scrollIntoView({
    behavior: smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant",
  })
}

type SectionLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & { section: HomeSection }

export function SectionLink({ section, onClick, ...props }: SectionLinkProps) {
  const href = homeSections[section]

  return (
    <a {...props} href={href} onClick={(event) => {
      onClick?.(event)
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const target = document.getElementById(section)
      if (!target) return

      event.preventDefault()
      if (window.location.pathname !== href || window.location.hash || window.location.search) {
        window.history.pushState(null, "", href)
      }
      scrollToTarget(target, true)
    }} />
  )
}

export function HomeSectionNavigation() {
  useEffect(() => {
    function restore() {
      if (window.location.hash) return
      const section = sectionForPath(window.location.pathname)
      const node = section && document.getElementById(section)
      if (node) scrollToTarget(node, false)
    }

    const frame = window.requestAnimationFrame(() => {
      if (window.location.pathname !== "/") restore()
    })
    window.addEventListener("popstate", restore)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener("popstate", restore)
    }
  }, [])

  return null
}

export function ScrollButton({ target, ...props }: ComponentPropsWithoutRef<"button"> & { target: string }) {
  return <button {...props} type="button" onClick={() => {
    const node = document.getElementById(target)
    if (node) scrollToTarget(node, false)
  }} />
}
