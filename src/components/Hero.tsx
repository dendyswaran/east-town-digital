import { site } from '@/content/site'
import { PillLink } from './PillLink'

export function Hero() {
  return (
    <section className="py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-wide text-eyebrow mb-6">
            {site.hero.eyebrow}
          </p>
          <h1 className="text-4xl font-light tracking-tight text-headline md:text-5xl lg:text-6xl">
            {site.hero.headline}
          </h1>
          <p className="mt-6 text-lg text-body md:text-xl max-w-xl">
            {site.hero.support}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <PillLink href={site.email.href} variant="ghost">
              {site.email.label}
            </PillLink>
            <PillLink href={site.whatsapp.href} variant="solid" target="_blank" rel="noopener noreferrer">
              {site.whatsapp.label}
            </PillLink>
          </div>
        </div>
      </div>
    </section>
  )
}
