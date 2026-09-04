import { site } from '@/content/site'
import { capabilities } from '@/content/capabilities'

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-panel py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <div className="mb-14 flex items-center gap-6 md:mb-16">
          <h2
            className="text-3xl font-light tracking-tight text-headline md:text-5xl"
            data-motion="capabilities-heading"
          >
            {site.capabilities.headline}
          </h2>
          <div aria-hidden="true" className="h-px flex-1 bg-rule" data-motion="capabilities-rule" />
        </div>

        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {capabilities.map((cap) => (
            <article
              key={cap.id}
              className="group relative min-h-[420px] overflow-hidden rounded-[28px] md:min-h-[500px]"
              data-motion="capabilities-card"
            >
              <img
                src={cap.image}
                alt={`${cap.title} capability visual`}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/5" />
              <div className="relative z-10 flex h-full min-h-[420px] flex-col justify-end p-8 md:min-h-[500px] md:p-9">
                <h3 className="text-2xl font-light tracking-tight text-white md:text-3xl">
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-[15px]">
                  {cap.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
