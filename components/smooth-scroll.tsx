"use client"

import { useEffect, type ReactNode } from "react"
import Lenis from "lenis"

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)")
    let lenis: Lenis | undefined
    const sync = () => {
      lenis?.destroy()
      lenis = preference.matches ? new Lenis({ autoRaf: true, anchors: true, duration: 1.05 }) : undefined
    }
    sync()
    preference.addEventListener("change", sync)
    return () => {
      lenis?.destroy()
      preference.removeEventListener("change", sync)
    }
  }, [])

  return children
}
