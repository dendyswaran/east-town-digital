"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { site } from "@/content/site"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { useScrollState, type StoryChapter } from "@/lib/scroll-state"

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function ScrollStory() {
  const root = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()
  const steps = site.showcase.steps

  useGSAP(
    () => {
      const rootEl = root.current
      const pinEl = pin.current
      if (!rootEl || !pinEl) return

      const chapters = gsap.utils.toArray<HTMLElement>("[data-story-chapter]")
      const mm = gsap.matchMedia()

      const applyChapter = (progress: number) => {
        const chapter = Math.min(2, Math.floor(progress * 3)) as StoryChapter
        useScrollState.getState().setStory(progress, chapter)
        chapters.forEach((el, index) => {
          const active = index === chapter
          gsap.set(el, {
            autoAlpha: active ? 1 : 0,
            y: active ? 0 : 16,
          })
        })
        const dots = gsap.utils.toArray<HTMLElement>("[data-story-dot]")
        dots.forEach((dot, index) => {
          const active = index === chapter
          gsap.to(dot, {
            backgroundColor: active ? "#C45B6A" : "#2A2A2A",
            width: active ? 40 : 16,
            duration: 0.25,
            overwrite: true,
          })
        })
      }

      mm.add("(prefers-reduced-motion: reduce)", () => {
        applyChapter(0)
        gsap.set(chapters, { clearProps: "all" })
        chapters.forEach((el) => {
          gsap.set(el, { autoAlpha: 1, position: "relative", y: 0 })
        })
      })

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        applyChapter(0)
        ScrollTrigger.create({
          trigger: rootEl,
          start: "top top",
          end: "+=280%",
          pin: pinEl,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyChapter(self.progress),
        })
      })

      mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.set(chapters, { autoAlpha: 1, y: 0, position: "relative" })
        ScrollTrigger.create({
          trigger: rootEl,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 0.5,
          onUpdate: (self) => {
            const chapter = Math.min(2, Math.floor(self.progress * 3)) as StoryChapter
            useScrollState.getState().setStory(self.progress, chapter)
          },
        })
      })

      return () => mm.revert()
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section ref={root} id="process" className="relative z-10" aria-labelledby="process-heading">
      <div ref={pin} data-showcase-pin className="relative flex min-h-svh items-center">
        <div className="vignette opacity-80" />
        <div className="relative z-10 mx-auto grid w-full max-w-page gap-10 px-6 py-24 lg:grid-cols-12 lg:px-16 lg:py-0">
          <div className="lg:col-span-6">
            <p
              className="mb-4 text-caption tracking-[0.22em] text-eyebrow uppercase"
              data-motion="showcase-heading"
            >
              {site.showcase.headline}
            </p>
            <h2 id="process-heading" className="sr-only">
              {site.showcase.headline}
            </h2>
            <p className="mb-10 max-w-md text-base text-body lg:mb-14">{site.showcase.support}</p>

            <div className="relative">
              {steps.map((step, index) => (
                <article
                  key={step.id}
                  data-story-chapter={step.id}
                  data-motion="showcase-panel"
                  className={`lg:absolute lg:inset-x-0 lg:top-0 ${index === 0 ? "lg:opacity-100" : "lg:opacity-0"} ${index > 0 ? "mt-16 lg:mt-0" : ""}`}
                >
                  <p className="text-caption tabular-nums tracking-[0.2em] text-accent uppercase">
                    {step.index} — {step.kicker}
                  </p>
                  <h3 className="mt-3 text-3xl font-light tracking-tight text-headline md:text-5xl">
                    {step.title}
                  </h3>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-body md:text-lg">
                    {step.blurb}
                  </p>
                  <p className="mt-6 max-w-sm text-sm text-eyebrow">{step.caption}</p>
                </article>
              ))}
            </div>

            <ol className="mt-16 hidden gap-3 lg:flex" aria-hidden>
              {steps.map((step, index) => (
                <li key={step.id} data-story-dot={index} className="h-px w-10 bg-hairline" />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
