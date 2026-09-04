'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { site } from '@/content/site'

const INTERVAL_MS = 4500
const TRANSITION_MS = 700

type Visual = (typeof site.hero.visuals)[number]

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

export function HeroVisual() {
  const visuals = site.hero.visuals as readonly Visual[]
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    clearTimer()
    if (reducedMotion || paused || visuals.length <= 1) return

    timerRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % visuals.length)
    }, INTERVAL_MS)

    return clearTimer
  }, [reducedMotion, paused, visuals.length, clearTimer])

  const active = visuals[index] ?? visuals[0]
  const showDots = !reducedMotion && visuals.length > 1

  return (
    <figure
      className="relative overflow-hidden rounded-[28px] border border-hairline bg-panel shadow-[0_24px_60px_-32px_rgba(0,0,0,0.25)] md:rounded-[32px]"
      data-motion="hero-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Product visuals"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden" data-motion="hero-visual-scrub">
        {visuals.map((visual, i) => {
          const isActive = reducedMotion ? i === 0 : i === index
          return (
            <img
              key={visual.src}
              src={visual.src}
              alt={visual.alt}
              className="absolute inset-0 h-full w-full object-cover object-top transition-opacity ease-out"
              style={{
                opacity: isActive ? 1 : 0,
                transitionDuration: `${TRANSITION_MS}ms`,
                pointerEvents: isActive ? 'auto' : 'none',
              }}
              aria-hidden={!isActive}
            />
          )
        })}
      </div>

      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-6 pb-6 pt-16 md:px-8 md:pb-8">
        <div
          key={active.title}
          className="transition-opacity duration-500 ease-out"
          role="status"
          aria-live="polite"
        >
          <p className="text-[13px] text-white/80">{active.title}</p>
          <p className="mt-1 text-sm font-light text-white md:text-base">{active.caption}</p>
        </div>
      </figcaption>

      {showDots && (
        <div
          className="absolute bottom-3 right-4 z-10 flex gap-1.5 md:bottom-5 md:right-6"
          role="tablist"
          aria-label="Visual slides"
        >
          {visuals.map((visual, i) => (
            <button
              key={visual.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show ${visual.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-4 bg-white/90' : 'w-1.5 bg-white/40 hover:bg-white/60'
              }`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </figure>
  )
}
