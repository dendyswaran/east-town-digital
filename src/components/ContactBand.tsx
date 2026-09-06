import Image from "next/image"
import { site } from "@/content/site"
import { PillLink } from "./PillLink"

export function ContactBand() {
  return (
    <section id="contact" className="relative z-10 bg-canvas px-6 py-20 md:px-8 md:py-28 lg:px-16">
      <div className="relative mx-auto max-w-page overflow-hidden rounded-panel border border-accent/40 bg-raised">
        <Image
          src={site.contact.accent.src}
          alt={site.contact.accent.alt}
          fill
          className="object-cover opacity-15"
          data-motion="contact-bg"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-linear-to-r from-transparent via-accent/70 to-transparent"
        />
        <div className="relative z-10 flex flex-col items-start justify-between gap-10 px-8 py-14 md:flex-row md:items-center md:px-14 md:py-16">
          <div className="max-w-xl">
            <h2
              className="text-3xl font-light tracking-tight text-headline md:text-5xl"
              data-motion="contact-item"
            >
              {site.contact.headline}
            </h2>
            <p className="mt-4 text-sm text-eyebrow" data-motion="contact-item">
              {site.location}
            </p>
          </div>
          <div className="flex flex-wrap gap-3" data-motion="contact-item">
            <PillLink
              href={site.whatsapp.href}
              variant="solid"
              target="_blank"
              rel="noopener noreferrer"
            >
              {site.whatsapp.label}
            </PillLink>
            <PillLink href={site.email.href} variant="ghost">
              {site.email.label}
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  )
}
