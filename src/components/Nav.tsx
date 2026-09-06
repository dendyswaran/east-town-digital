"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { site } from "@/content/site"
import { PillLink } from "./PillLink"

const links = [
  { href: "#process", label: "Process" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#contact", label: "Contact" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      data-motion="nav"
      data-scrolled={scrolled ? "true" : "false"}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        scrolled
          ? "border-b border-hairline/80 bg-canvas/75 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-page items-center justify-between px-6 py-4 lg:px-16">
        <div className="flex items-center gap-10">
          <a href="/" className="inline-flex items-center gap-2.5" aria-label="East Town Digital">
            <Image
              src="/brand/etd-mark-icon.png"
              alt=""
              width={32}
              height={32}
              className="h-7 w-7 shrink-0"
              priority
              aria-hidden
            />
            <span className="text-sm font-medium tracking-tight text-headline" aria-hidden>
              {site.name}
            </span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-body transition-colors duration-150 hover:text-headline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <PillLink href={site.email.href} variant="ghost" className="hidden sm:inline-flex">
            {site.email.label}
          </PillLink>
          <PillLink
            href={site.whatsapp.href}
            variant="solid"
            target="_blank"
            rel="noopener noreferrer"
          >
            {site.whatsapp.label}
          </PillLink>
        </div>
      </nav>
    </header>
  )
}
