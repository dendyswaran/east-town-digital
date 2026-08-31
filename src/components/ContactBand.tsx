import { site } from '@/content/site'

export function ContactBand() {
  return (
    <section id="contact" className="bg-headline py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16 text-center">
        <h2 className="text-3xl font-light tracking-tight text-white md:text-4xl mb-10">
          {site.contact.headline}
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a
            href={site.email.href}
            className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-normal bg-white text-headline hover:bg-white/90 transition-colors"
          >
            {site.email.label}
          </a>
          <a
            href={site.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-normal border border-white/30 text-white hover:bg-white/10 transition-colors"
          >
            {site.whatsapp.label}
          </a>
        </div>
        
        <p className="text-sm text-white/60">{site.location}</p>
      </div>
    </section>
  )
}
