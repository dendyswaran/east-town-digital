'use client'

import Image from 'next/image'
import { site } from '@/content/site'
import { PillLink } from './PillLink'

export function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-canvas/95 backdrop-blur-sm" data-motion="nav">
      <nav className="mx-auto flex max-w-[1180px] items-center justify-between px-6 py-4 lg:px-16">
        <div className="flex items-center gap-10">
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
          <div className="hidden items-center gap-8 md:flex">
            <a href="#work" className="text-sm text-body hover:text-headline transition-colors">
              Work
            </a>
            <a href="#capabilities" className="text-sm text-body hover:text-headline transition-colors">
              Capabilities
            </a>
            <a href="#contact" className="text-sm text-body hover:text-headline transition-colors">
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
