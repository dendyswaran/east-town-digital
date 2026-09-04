'use client'

import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const EASE = 'power3.out'
const DURATION = 0.6
const STAGGER = 0.07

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
          { autoAlpha: 0, y: -10 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE },
        )

        gsap.fromTo(
          '[data-motion="hero-item"]',
          { autoAlpha: 0, y: 20 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION,
            ease: EASE,
            stagger: STAGGER,
            delay: 0.1,
          },
        )

        gsap.fromTo(
          '[data-motion="hero-visual"]',
          { autoAlpha: 0, scale: 0.985 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.75,
            ease: EASE,
            delay: 0.18,
          },
        )

        // Subtle scrubbed scale on the hero visual — restrained Overview-feel.
        gsap.fromTo(
          '[data-motion="hero-visual-scrub"]',
          { scale: 1 },
          {
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-motion="hero-visual"]',
              start: 'top 40%',
              end: 'bottom top',
              scrub: 0.55,
            },
          },
        )

        const showcaseTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#showcase',
            start: 'top 84%',
            once: true,
          },
        })

        showcaseTl
          .fromTo(
            '[data-motion="showcase-heading"]',
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE, immediateRender: false },
          )
          .fromTo(
            '[data-motion="showcase-steps"]',
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE, immediateRender: false },
            '-=0.3',
          )
          .fromTo(
            '[data-motion="showcase-panel"]',
            { autoAlpha: 0, y: 18, scale: 0.99 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: EASE,
              immediateRender: false,
            },
            '-=0.35',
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
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE, immediateRender: false },
          )
          .fromTo(
            '[data-motion="work-rule"]',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.5, ease: EASE, immediateRender: false },
            '-=0.4',
          )
          .fromTo(
            '[data-motion="work-support"]',
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE, immediateRender: false },
            '-=0.3',
          )
          .fromTo(
            '[data-motion="work-card"]',
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: STAGGER,
              immediateRender: false,
            },
            '-=0.22',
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
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE, immediateRender: false },
          )
          .fromTo(
            '[data-motion="capabilities-rule"]',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.5, ease: EASE, immediateRender: false },
            '-=0.4',
          )
          .fromTo(
            '[data-motion="capabilities-card"]',
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: STAGGER,
              immediateRender: false,
            },
            '-=0.22',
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
            { scale: 1.03 },
            { scale: 1, duration: 1, ease: 'power2.out', immediateRender: false },
          )
          .fromTo(
            '[data-motion="contact-item"]',
            { autoAlpha: 0, y: 16 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: STAGGER,
              immediateRender: false,
            },
            '-=0.7',
          )

        gsap.fromTo(
          '[data-motion="footer-item"]',
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION,
            ease: EASE,
            stagger: STAGGER,
            immediateRender: false,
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
