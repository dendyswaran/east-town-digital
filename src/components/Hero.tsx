import { site } from "@/content/site"
import { PillLink } from "./PillLink"

export function Hero() {
  return (
    <section
      id="top"
      className="relative z-10 flex min-h-svh flex-col justify-end overflow-hidden pb-16 pt-28 md:justify-center md:pb-24 md:pt-32"
    >
      <div className="vignette" />
      <div className="relative z-10 mx-auto w-full max-w-page px-6 lg:px-16">
        <p
          className="mb-6 text-caption tracking-[0.22em] text-eyebrow uppercase"
          data-motion="hero-item"
        >
          {site.hero.eyebrow}
        </p>
        <h1 className="hero-title max-w-5xl text-5xl text-headline sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block" data-motion="hero-item">
            Bringing operations{" "}
          </span>
          <span className="block" data-motion="hero-item">
            to life
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-body md:text-xl" data-motion="hero-item">
          {site.hero.support}
        </p>
        <div className="mt-10 flex flex-wrap gap-3" data-motion="hero-item">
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
      <div
        className="relative z-10 mx-auto mt-16 flex w-full max-w-page items-center gap-4 px-6 lg:px-16"
        data-motion="scroll-cue"
      >
        <span className="h-px w-10 bg-accent" />
        <p className="text-caption tracking-[0.18em] text-eyebrow uppercase">Scroll</p>
      </div>
    </section>
  )
}
