'use client'

import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const EASE = 'power3.out'
const DURATION = 0.75
const STAGGER = 0.1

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
          { autoAlpha: 0, y: -14 },
          { autoAlpha: 1, y: 0, duration: 0.55, ease: EASE },
        )

        gsap.fromTo(
          '[data-motion="hero-item"]',
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION,
            ease: EASE,
            stagger: STAGGER,
            delay: 0.08,
          },
        )

        gsap.fromTo(
          '[data-motion="hero-visual"]',
          { autoAlpha: 0, scale: 0.97 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.9,
            ease: EASE,
            delay: 0.2,
          },
        )

        // Subtle scrubbed scale on the hero visual — restrained Overview-feel.
        gsap.fromTo(
          '[data-motion="hero-visual-scrub"]',
          { scale: 1 },
          {
            scale: 1.045,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-motion="hero-visual"]',
              start: 'top 40%',
              end: 'bottom top',
              scrub: 0.55,
            },
          },
        )

        // Soft parallax on hero particle layer
        const heroParticles = gsap.utils.toArray<HTMLElement>('[data-motion="hero-particles"]')
        heroParticles.forEach((el) => {
          const trigger = el.closest('section') ?? el
          gsap.fromTo(
            el,
            { y: 0 },
            {
              y: 72,
              ease: 'none',
              scrollTrigger: {
                trigger,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.65,
              },
            },
          )
        })

        // Showcase: opacity-only entrance so transforms never linger on the pinned panel
        const showcaseTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#showcase',
            start: 'top 82%',
            once: true,
          },
        })

        showcaseTl
          .fromTo(
            '[data-motion="showcase-heading"]',
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              immediateRender: false,
              clearProps: 'transform',
            },
          )
          .fromTo(
            '[data-motion="showcase-steps"] > *',
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.65,
              ease: EASE,
              stagger: 0.12,
              immediateRender: false,
              clearProps: 'transform',
            },
            '-=0.35',
          )
          .fromTo(
            '[data-motion="showcase-panel"]',
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.8,
              ease: EASE,
              immediateRender: false,
              clearProps: 'transform',
            },
            '-=0.55',
          )

        const workTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#work',
            start: 'top 82%',
            once: true,
          },
        })

        workTl
          .fromTo(
            '[data-motion="work-heading"]',
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              immediateRender: false,
              clearProps: 'transform',
            },
          )
          .fromTo(
            '[data-motion="work-rule"]',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.6, ease: EASE, immediateRender: false },
            '-=0.45',
          )
          .fromTo(
            '[data-motion="work-support"]',
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              immediateRender: false,
              clearProps: 'transform',
            },
            '-=0.35',
          )
          .fromTo(
            '[data-motion="work-card"]',
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: EASE,
              stagger: 0.12,
              immediateRender: false,
              clearProps: 'transform',
            },
            '-=0.25',
          )

        // Optional scrub/parallax on work card images
        gsap.utils.toArray<HTMLElement>('[data-motion="work-card-image"]').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -4, scale: 1.06 },
            {
              yPercent: 4,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('[data-motion="work-card"]') ?? img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.7,
              },
            },
          )
        })

        const capabilitiesTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#capabilities',
            start: 'top 82%',
            once: true,
          },
        })

        capabilitiesTl
          .fromTo(
            '[data-motion="capabilities-heading"]',
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              immediateRender: false,
              clearProps: 'transform',
            },
          )
          .fromTo(
            '[data-motion="capabilities-rule"]',
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.6, ease: EASE, immediateRender: false },
            '-=0.45',
          )
          .fromTo(
            '[data-motion="capabilities-card"]',
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.75,
              ease: EASE,
              stagger: STAGGER,
              immediateRender: false,
              clearProps: 'transform',
            },
            '-=0.25',
          )

        const contactTl = gsap.timeline({
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 82%',
            once: true,
          },
        })

        contactTl
          .fromTo(
            '[data-motion="contact-bg"]',
            { scale: 1.04 },
            { scale: 1, duration: 1.15, ease: 'power2.out', immediateRender: false },
          )
          .fromTo(
            '[data-motion="contact-item"]',
            { autoAlpha: 0, y: 24 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION,
              ease: EASE,
              stagger: STAGGER,
              immediateRender: false,
              clearProps: 'transform',
            },
            '-=0.75',
          )

        gsap.fromTo(
          '[data-motion="footer-item"]',
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION,
            ease: EASE,
            stagger: STAGGER,
            immediateRender: false,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: 'footer',
              start: 'top 92%',
              once: true,
            },
          },
        )

        const refresh = () => ScrollTrigger.refresh()
        const onLoad = () => refresh()
        window.addEventListener('load', onLoad)
        if (document.fonts?.ready) {
          void document.fonts.ready.then(refresh)
        }
        // Late refresh for images / layout after first paint
        const late = window.setTimeout(refresh, 200)

        return () => {
          window.removeEventListener('load', onLoad)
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
