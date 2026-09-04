import { site } from '@/content/site'

export function ContactBand() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <img
        src={site.contact.accent.src}
        alt={site.contact.accent.alt}
        className="absolute inset-0 h-full w-full object-cover"
        data-motion="contact-bg"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 mx-auto max-w-[1180px] px-6 text-center lg:px-16">
        <h2
          className="mb-10 text-3xl font-light tracking-tight text-white md:text-4xl"
          data-motion="contact-item"
        >
          {site.contact.headline}
        </h2>

        <div className="mb-8 flex flex-wrap justify-center gap-4" data-motion="contact-item">
          <a
            href={site.email.href}
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-normal text-headline transition-colors hover:bg-white/90"
          >
            {site.email.label}
          </a>
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-normal text-white transition-colors hover:bg-white/10"
          >
            {site.whatsapp.label}
          </a>
        </div>

        <p className="text-sm text-white/70" data-motion="contact-item">{site.location}</p>
      </div>
    </section>
  )
}
