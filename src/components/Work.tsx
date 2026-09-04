import { site } from '@/content/site'
import { featuredWork, otherWork } from '@/content/work'
import { WorkCard } from './WorkCard'

export function Work() {
  return (
    <section id="work" className="py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <div className="mb-14 md:mb-16">
          <div className="flex items-center gap-6">
            <h2
              className="text-3xl font-light tracking-tight text-headline md:text-5xl"
              data-motion="work-heading"
            >
              {site.work.headline}
            </h2>
            <div aria-hidden="true" className="h-px flex-1 bg-rule" data-motion="work-rule" />
          </div>
          <p className="mt-5 text-lg text-body md:text-xl" data-motion="work-support">
            {site.work.support}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <WorkCard item={featuredWork} featured />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {otherWork.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
