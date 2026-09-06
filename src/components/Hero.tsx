import { site } from '@/content/site'
import { PillLink } from './PillLink'
import { HeroVisual } from './HeroVisual'

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
      {/* Soft particle nebula behind copy — decorative only */}
      <div
        className="hero-particles pointer-events-none absolute inset-0 z-0"
        data-motion="hero-particles"
        aria-hidden
      >
        <img
          src="/hero/particles.png"
          alt=""
          className="hero-particles__img absolute left-1/2 top-[12%] h-auto w-[min(1200px,140%)] max-w-none -translate-x-1/2 opacity-[0.22] select-none"
          decoding="async"
          loading="eager"
        />
        <svg
          className="hero-particles__curve absolute left-1/2 top-[38%] hidden h-40 w-[min(720px,90%)] -translate-x-1/2 opacity-45 md:block"
          viewBox="0 0 720 160"
          fill="none"
          aria-hidden
        >
          <path
            d="M40 110 C 160 20, 280 140, 400 70 S 600 30, 680 55"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="400" cy="70" r="5" stroke="var(--accent-soft)" strokeWidth="1.75" />
          <circle cx="400" cy="70" r="2" fill="var(--accent)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1180px] px-6 lg:px-16">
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
