import { site } from '@/content/site'
import { PillLink } from './PillLink'

export function Hero() {
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-6 text-[13px] text-eyebrow" data-motion="hero-item">{site.hero.eyebrow}</p>
            <h1 className="text-4xl font-light tracking-tight text-headline md:text-5xl lg:text-6xl" data-motion="hero-item">
              {site.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-body md:text-xl" data-motion="hero-item">{site.hero.support}</p>
            <div className="mt-10 flex flex-wrap gap-4" data-motion="hero-item">
              <PillLink href={site.email.href} variant="ghost">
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
          </div>

          <figure className="relative overflow-hidden rounded-[24px]" data-motion="hero-visual">
            <img
              src={site.hero.visual.src}
              alt={site.hero.visual.alt}
              className="aspect-square h-auto w-full object-cover"
            />
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent px-6 pb-6 pt-16">
              <p className="text-[13px] text-white/80">{site.hero.visual.title}</p>
              <p className="mt-1 text-sm font-light text-white">{site.hero.visual.caption}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
