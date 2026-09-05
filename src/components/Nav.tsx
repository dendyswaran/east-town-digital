'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { site } from '@/content/site'
import { PillLink } from './PillLink'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,backdrop-filter,box-shadow,border-color] duration-300 ${
        scrolled
          ? 'border-b border-hairline/80 bg-canvas/80 shadow-[0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/95 backdrop-blur-sm'
      }`}
      data-motion="nav"
      data-scrolled={scrolled ? 'true' : 'false'}
    >
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-4 md:py-5 lg:px-16">
        <div className="flex items-center gap-10 lg:gap-12">
          <a
            href="/"
            className="inline-flex items-center gap-2.5"
            aria-label="East Town Digital"
          >
            <Image
              src="/brand/etd-mark-icon.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 shrink-0"
              priority
              aria-hidden
            />
            <span className="text-sm font-medium tracking-tight text-headline" aria-hidden>
              {site.name}
            </span>
          </a>
          <div className="hidden items-center gap-8 md:flex lg:gap-10">
            <a href="#work" className="text-sm text-body transition-colors hover:text-headline">
              Work
            </a>
            <a
              href="#capabilities"
              className="text-sm text-body transition-colors hover:text-headline"
            >
              Capabilities
            </a>
            <a href="#contact" className="text-sm text-body transition-colors hover:text-headline">
              Contact
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <PillLink href={site.email.href} variant="ghost" className="hidden sm:inline-flex">
            {site.email.label}
          </PillLink>
          <PillLink href={site.whatsapp.href} variant="solid" target="_blank" rel="noopener noreferrer">
            {site.whatsapp.label}
          </PillLink>
        </div>
      </nav>
    </header>
  )
}
