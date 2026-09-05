import { site } from '@/content/site'

export function ContactBand() {
  return (
    <section id="contact" className="px-6 py-20 md:px-8 md:py-28 lg:px-16">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[28px] border border-accent/40 bg-raised md:rounded-[36px]">
        <img
          src={site.contact.accent.src}
          alt={site.contact.accent.alt}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
          data-motion="contact-bg"
        />
        <div className="absolute inset-0 bg-raised/90" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
        />
        <div className="relative z-10 flex flex-col items-start justify-between gap-10 px-8 py-14 sm:px-10 md:flex-row md:items-center md:px-14 md:py-16 lg:px-16">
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
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-headline px-6 py-3 text-sm font-normal text-canvas transition-colors hover:bg-headline/90"
            >
              {site.whatsapp.label}
            </a>
            <a
              href={site.email.href}
              className="inline-flex items-center justify-center rounded-full border border-hairline px-6 py-3 text-sm font-normal text-headline transition-colors hover:bg-panel"
            >
              {site.email.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
