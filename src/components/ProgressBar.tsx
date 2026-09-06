"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useScrollState } from "@/lib/scroll-state"

gsap.registerPlugin(ScrollTrigger)

export function ProgressBar() {
  const bar = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = bar.current
    if (!el) return

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        el.style.transform = `scaleX(${self.progress})`
        useScrollState.getState().setPageProgress(self.progress)
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-px bg-hairline" aria-hidden>
      <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
    </div>
  )
}
