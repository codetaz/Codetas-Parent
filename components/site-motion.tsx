"use client"

import { useEffect } from "react"
import gsap from "gsap"

export function SiteMotion() {
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const observer = new IntersectionObserver((entries) => {
        let delay = 0
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          target.classList.add("motion-reached")
          gsap.fromTo(target, { opacity: 0.55, y: 16 }, {
            opacity: 1, y: 0, duration: 0.55, delay, ease: "power2.out", clearProps: "transform,opacity",
            onStart: () => {
              if (target.contains(document.activeElement)) gsap.set(target, { opacity: 1, y: 0 })
            },
          })
          delay = Math.min(delay + 0.055, 0.18)
        }
      }, { rootMargin: "0px 0px -40px 0px" })
      const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]")
      targets.forEach((target) => observer.observe(target))
      return () => {
        observer.disconnect()
        targets.forEach((target) => target.classList.remove("motion-reached"))
        gsap.killTweensOf(targets)
        gsap.set(targets, { clearProps: "transform,opacity" })
      }
    })
    return () => media.revert()
  }, [])

  return null
}
