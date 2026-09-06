'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MutableRefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '@/content/site'

gsap.registerPlugin(ScrollTrigger)

type ShowcaseStep = (typeof site.showcase.steps)[number]

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return reduced
}

function NebulaAccent() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute -right-2 top-0 hidden h-28 w-48 opacity-95 md:block lg:h-32 lg:w-56"
      viewBox="0 0 192 112"
      fill="none"
    >
      <path
        d="M8 78 C 48 28, 88 92, 128 42 S 176 18, 188 36"
        stroke="var(--accent-soft)"
        strokeWidth="2.75"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M8 78 C 48 28, 88 92, 128 42 S 176 18, 188 36"
        stroke="var(--accent)"
        strokeWidth="2.15"
        strokeLinecap="round"
      />
      <circle
        cx="128"
        cy="42"
        r="6.5"
        stroke="var(--accent-soft)"
        strokeWidth="2.25"
        opacity="0.85"
      />
      <circle cx="128" cy="42" r="6" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="128" cy="42" r="2.4" fill="var(--accent)" />
    </svg>
  )
}

function DemoPanel({
  step,
  imageRefs,
}: {
  step: ShowcaseStep
  imageRefs?: MutableRefObject<(HTMLImageElement | null)[]>
}) {
  return (
    <figure
      className="relative overflow-hidden rounded-[28px] border border-hairline bg-panel shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]"
      data-motion="showcase-panel"
      aria-live="polite"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-raised">
        {site.showcase.steps.map((s, i) => {
          const isActive = s.id === step.id
          return (
            <img
              key={s.id}
              ref={(el) => {
                if (imageRefs) imageRefs.current[i] = el
              }}
              src={s.visual.src}
              alt={s.visual.alt}
              className="absolute inset-0 h-full w-full object-cover object-top"
              style={{
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? 'auto' : 'none',
              }}
              aria-hidden={!isActive}
            />
          )
        })}
      </div>
      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-6 pb-6 pt-16">
        <p className="text-[13px] text-white/80">{step.visual.title}</p>
        <p className="mt-1 text-sm font-light text-white">{step.visual.caption}</p>
      </figcaption>
    </figure>
  )
}

export function StickyShowcase() {
  const steps = site.showcase.steps
  const reducedMotion = usePrefersReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)
  const stepRefs = useRef<(HTMLElement | null)[]>([])
  const desktopImageRefs = useRef<(HTMLImageElement | null)[]>([])
  const mobileImageRefs = useRef<(HTMLImageElement | null)[]>([])
  const pinTargetRef = useRef<HTMLDivElement>(null)
  const desktopRootRef = useRef<HTMLDivElement>(null)
  const prevIndexRef = useRef(0)
  const scrollingToRef = useRef<number | null>(null)

  const setActive = useCallback(
    (index: number) => {
      setActiveIndex(Math.max(0, Math.min(index, steps.length - 1)))
    },
    [steps.length],
  )

  // Track lg breakpoint for pin vs tabs
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // GSAP crossfade when active step changes
  useEffect(() => {
    const refs = isDesktop ? desktopImageRefs : mobileImageRefs
    const images = refs.current.filter(Boolean) as HTMLImageElement[]
    if (!images.length) return

    const prev = prevIndexRef.current
    const next = activeIndex
    prevIndexRef.current = next

    if (reducedMotion || prev === next) {
      images.forEach((img, i) => {
        gsap.set(img, { opacity: i === next ? 1 : 0 })
      })
      return
    }

    const outgoing = images[prev]
    const incoming = images[next]
    if (!outgoing || !incoming) return

    gsap.killTweensOf(images)
    gsap.set(incoming, { opacity: 0, zIndex: 2 })
    gsap.set(outgoing, { zIndex: 1 })
    gsap
      .timeline()
      .to(outgoing, { opacity: 0, duration: 0.38, ease: 'power2.out' }, 0)
      .to(incoming, { opacity: 1, duration: 0.42, ease: 'power2.out' }, 0.05)
  }, [activeIndex, reducedMotion, isDesktop])

  // Desktop: ScrollTrigger pin + step sync (Overview-feel)
  useLayoutEffect(() => {
    if (reducedMotion || !isDesktop) return

    const root = desktopRootRef.current
    const pinTarget = pinTargetRef.current
    const nodes = stepRefs.current.filter(Boolean) as HTMLElement[]
    if (!root || !pinTarget || !nodes.length) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: 'top top+=112',
        end: 'bottom bottom',
        pin: pinTarget,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      })

      nodes.forEach((node, index) => {
        ScrollTrigger.create({
          trigger: node,
          start: 'top center',
          end: 'bottom center',
          onEnter: () => {
            if (scrollingToRef.current === null) setActive(index)
          },
          onEnterBack: () => {
            if (scrollingToRef.current === null) setActive(index)
          },
        })
      })
    }, root)

    // Refresh after layout / fonts settle so pin distances are correct
    const refresh = () => ScrollTrigger.refresh()
    refresh()
    const t = window.setTimeout(refresh, 120)
    if (document.fonts?.ready) {
      void document.fonts.ready.then(refresh)
    }
    window.addEventListener('load', refresh)

    return () => {
      window.clearTimeout(t)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [reducedMotion, isDesktop, setActive, steps.length])

  // Reduced motion / mobile fallback: optional IO for desktop reduced-motion sticky sync
  useEffect(() => {
    if (!reducedMotion || !isDesktop) return

    const nodes = stepRefs.current.filter(Boolean) as HTMLElement[]
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (scrollingToRef.current !== null) return
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const top = visible[0]
        if (!top?.target) return
        const idx = nodes.indexOf(top.target as HTMLElement)
        if (idx >= 0) setActive(idx)
      },
      {
        root: null,
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.15, 0.35, 0.55, 0.75],
      },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [reducedMotion, isDesktop, setActive, steps.length])

  const activateStep = (index: number) => {
    setActive(index)
    const node = stepRefs.current[index]
    if (!node) return

    if (reducedMotion) {
      node.scrollIntoView({ block: 'nearest' })
      return
    }

    scrollingToRef.current = index
    node.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(() => {
      scrollingToRef.current = null
    }, 700)
  }

  const active = steps[activeIndex] ?? steps[0]

  return (
    <section
      id="showcase"
      className="relative border-y border-hairline bg-canvas py-24 md:py-32"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <div className="relative mb-12 max-w-2xl md:mb-16" data-motion="showcase-heading">
          <NebulaAccent />
          <h2
            id="showcase-heading"
            className="text-3xl font-light tracking-tight text-headline md:text-5xl"
          >
            {site.showcase.headline}
          </h2>
          <p className="mt-4 text-lg text-body md:text-xl">{site.showcase.support}</p>
        </div>

        {/* Mobile: stacked tabs + panel */}
        <div className="lg:hidden" data-motion="showcase-mobile">
          <div
            className="mb-6 flex gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="How we ship"
          >
            {steps.map((step, index) => {
              const selected = index === activeIndex
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
                    selected
                      ? 'bg-accent text-white'
                      : 'border border-hairline bg-raised text-body hover:text-headline'
                  }`}
                  onClick={() => setActive(index)}
                >
                  {step.title}
                </button>
              )
            })}
          </div>
          <DemoPanel step={active} imageRefs={mobileImageRefs} />
          <p className="mt-6 text-base leading-relaxed text-body">{active.blurb}</p>
        </div>

        {/* Desktop: narrative + ScrollTrigger-pinned panel (or CSS sticky when reduced motion) */}
        <div
          ref={desktopRootRef}
          className="hidden lg:grid lg:grid-cols-12 lg:gap-14 xl:gap-20"
          data-motion="showcase-desktop"
        >
          <div className="lg:col-span-5">
            <ol className="space-y-2" data-motion="showcase-steps">
              {steps.map((step, index) => {
                const selected = index === activeIndex
                return (
                  <li key={step.id}>
                    <article
                      ref={(el) => {
                        stepRefs.current[index] = el
                      }}
                      data-showcase-step={step.id}
                      data-active={selected ? 'true' : 'false'}
                      className="min-h-[42vh] scroll-mt-32 py-12"
                    >
                      <button
                        type="button"
                        className="group w-full text-left"
                        onClick={() => activateStep(index)}
                        aria-current={selected ? 'true' : undefined}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                              selected
                                ? 'bg-accent shadow-[0_0_0_4px_rgba(196,91,106,0.22)]'
                                : 'bg-rule group-hover:bg-body'
                            }`}
                            aria-hidden
                          />
                          <div>
                            <h3
                              className={`text-2xl font-light tracking-tight transition-colors xl:text-3xl ${
                                selected ? 'text-headline' : 'text-eyebrow group-hover:text-headline'
                              }`}
                            >
                              {step.title}
                            </h3>
                            <p
                              className={`mt-3 max-w-md text-base leading-relaxed transition-opacity ${
                                selected ? 'text-body opacity-100' : 'text-body opacity-65'
                              }`}
                            >
                              {step.blurb}
                            </p>
                          </div>
                        </div>
                      </button>
                    </article>
                  </li>
                )
              })}
            </ol>
          </div>

          <div className="relative lg:col-span-7">
            <div
              ref={pinTargetRef}
              className={reducedMotion ? 'sticky top-28' : 'w-full'}
              data-showcase-pin
            >
              <DemoPanel step={active} imageRefs={desktopImageRefs} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
