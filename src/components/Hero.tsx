import { site } from '@/content/site'
import { PillLink } from './PillLink'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  return (
    <section className="py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 text-[13px] text-eyebrow" data-motion="hero-item">
            {site.hero.eyebrow}
          </p>
          <h1
            className="text-5xl font-light tracking-tight text-headline md:text-6xl lg:text-7xl"
            data-motion="hero-item"
          >
            {site.hero.headline}
          </h1>
          <p
            className="mx-auto mt-7 max-w-2xl text-lg text-body md:text-xl"
            data-motion="hero-item"
          >
            {site.hero.support}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4" data-motion="hero-item">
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

        <div className="mx-auto mt-14 max-w-4xl md:mt-20">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
