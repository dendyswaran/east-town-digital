import { site } from '@/content/site'
import { featuredWork, otherWork } from '@/content/work'
import { WorkCard } from './WorkCard'

export function Work() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <p className="text-xs uppercase tracking-wide text-eyebrow mb-4">
          {site.work.eyebrow}
        </p>
        <h2 className="text-3xl font-light tracking-tight text-headline md:text-4xl mb-12">
          {site.work.headline}
        </h2>
        
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <WorkCard item={featuredWork} featured />
          </div>
          
          <div className="lg:col-span-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            {otherWork.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
