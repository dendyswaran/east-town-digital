"use client"

import { useRef, type ReactNode } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const EASE = "power3.out"
const DURATION = 0.85

export function PageMotion({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-motion]", { clearProps: "all" })
      })

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          '[data-motion="nav"]',
          { autoAlpha: 0, y: -12 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: EASE },
        )

        gsap.fromTo(
          '[data-motion="hero-item"]',
          { autoAlpha: 0, y: 28, filter: "blur(8px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: DURATION,
            ease: EASE,
            stagger: 0.09,
            delay: 0.12,
          },
        )

        gsap.fromTo(
          '[data-motion="scroll-cue"]',
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.8, delay: 1.1, ease: EASE },
        )

        gsap.to('[data-motion="scroll-cue"]', {
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#top",
            start: "20% top",
            end: "55% top",
            scrub: true,
          },
        })

        gsap.to("[data-webgl]", {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "#capabilities",
            start: "top 85%",
            end: "top 35%",
            scrub: true,
          },
        })

        const reveal = (trigger: string, items: string, extra?: gsap.TweenVars) => {
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: 0.1,
              immediateRender: false,
              clearProps: "transform",
              scrollTrigger: {
                trigger,
                start: "top 82%",
                once: true,
              },
              ...extra,
            },
          )
        }

        reveal("#capabilities", '[data-motion="capabilities-heading"]')
        gsap.fromTo(
          '[data-motion="capabilities-rule"]',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.7,
            ease: EASE,
            immediateRender: false,
            scrollTrigger: { trigger: "#capabilities", start: "top 82%", once: true },
          },
        )
        reveal("#capabilities", '[data-motion="capabilities-card"]')
        reveal("#contact", '[data-motion="contact-item"]')
        reveal("footer", '[data-motion="footer-item"]')

        const refresh = () => ScrollTrigger.refresh()
        window.addEventListener("load", refresh)
        if (document.fonts?.ready) void document.fonts.ready.then(refresh)
        const late = window.setTimeout(refresh, 240)

        return () => {
          window.removeEventListener("load", refresh)
          window.clearTimeout(late)
        }
      })

      return () => mm.revert()
    },
    { scope: container },
  )

  return (
    <div ref={container} className="relative z-10">
      {children}
    </div>
  )
}
