"use client"

import { useEffect, useRef, useState } from "react"

const wordmark = "CODETAZ"
const glyphs = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const tickMs = 66

type SplitFlapTextProps = {
  trigger?: "load" | "visible"
  delay?: number
}

export function SplitFlapText({ trigger = "load", delay = 0 }: SplitFlapTextProps) {
  const display = useRef<HTMLSpanElement>(null)
  const [frame, setFrame] = useState<number | null>(trigger === "load" && delay === 0 ? 0 : null)

  useEffect(() => {
    const node = display.current
    if (!node) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let observer: IntersectionObserver | undefined
    let timer: number | undefined
    let interval: number | undefined

    function stop() {
      observer?.disconnect()
      window.clearTimeout(timer)
      window.clearInterval(interval)
    }

    function play() {
      observer?.disconnect()
      timer = window.setTimeout(() => {
        let tick = 0
        setFrame(tick)
        interval = window.setInterval(() => {
          tick += 1
          if (tick >= 9 + wordmark.length) {
            window.clearInterval(interval)
            setFrame(null)
          } else {
            setFrame(tick)
          }
        }, tickMs)
      }, delay)
    }

    function setup() {
      stop()
      if (motion.matches) {
        setFrame(null)
        return
      }
      if (trigger === "visible") {
        observer = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) play()
        }, { threshold: .28 })
        if (node) observer.observe(node)
      } else {
        play()
      }
    }

    setup()
    motion.addEventListener("change", setup)
    return () => {
      stop()
      motion.removeEventListener("change", setup)
    }
  }, [delay, trigger])

  return (
    <span ref={display} className="split-flap" aria-hidden="true">
      {Array.from(wordmark, (letter, index) => {
        const moving = frame !== null && frame < 9 + index
        const glyph = moving ? glyphs[(frame * 7 + index * 13) % glyphs.length] : letter
        return (
          <span className="split-flap-tile" key={index} data-moving={moving}>
            <span key={moving ? frame : letter}>{glyph}</span>
          </span>
        )
      })}
    </span>
  )
}
