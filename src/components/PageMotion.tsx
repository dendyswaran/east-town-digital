'use client'

import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const EASE = 'power2.out'
const DURATION = 0.7
const STAGGER = 0.08

interface PageMotionProps {
  children: ReactNode
}

export function PageMotion({ children }: PageMotionProps) {
  const container = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-motion]', { clearProps: 'all' })
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-motion="nav"]',
          { autoAlpha: 0, y: -12 },
          { autoAlpha: 1, y: 0, duration: 0.55, ease: EASE },
        )

        gsap.fromTo(
          '[data-motion="hero-item"]',
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION,
            ease: EASE,
            stagger: STAGGER,
            delay: 0.12,
          },
        )

        gsap.fromTo(
          '[data-motion="hero-visual"]',
          { autoAlpha: 0, scale: 0.98 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.85,
            ease: EASE,
            delay: 0.22,
          },
        )

        const workTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#work',
            start: 'top 84%',
            once: true,
          },
        })

        workTl
          .fromTo(
            '[data-motion="work-heading"]',
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE },
          )
          .fromTo(
            '[data-motion="work-rule"]',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.55, ease: EASE },
            '-=0.45',
          )
          .fromTo(
            '[data-motion="work-support"]',
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE },
            '-=0.35',
          )
          .fromTo(
            '[data-motion="work-card"]',
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: STAGGER,
            },
            '-=0.25',
          )

        const capabilitiesTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#capabilities',
            start: 'top 84%',
            once: true,
          },
        })

        capabilitiesTl
          .fromTo(
            '[data-motion="capabilities-heading"]',
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE },
          )
          .fromTo(
            '[data-motion="capabilities-rule"]',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.55, ease: EASE },
            '-=0.45',
          )
          .fromTo(
            '[data-motion="capabilities-card"]',
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: STAGGER,
            },
            '-=0.25',
          )

        const contactTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 84%',
            once: true,
          },
        })

        contactTl
          .fromTo(
            '[data-motion="contact-bg"]',
            { scale: 1.04 },
            { scale: 1, duration: 1.1, ease: 'power1.out' },
          )
          .fromTo(
            '[data-motion="contact-item"]',
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: STAGGER,
            },
            '-=0.75',
          )

        gsap.fromTo(
          '[data-motion="footer-item"]',
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION,
            ease: EASE,
            stagger: STAGGER,
            scrollTrigger: {
              trigger: 'footer',
              start: 'top 90%',
              once: true,
            },
          },
        )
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
