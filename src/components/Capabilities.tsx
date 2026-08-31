import { site } from '@/content/site'
import { capabilities } from '@/content/capabilities'

export function Capabilities() {
  return (
    <section id="capabilities" className="py-24 md:py-32 bg-panel">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <p className="text-xs uppercase tracking-wide text-eyebrow mb-12">
          {site.capabilities.eyebrow}
        </p>
        
        <div className="grid gap-6 md:grid-cols-3">
          {capabilities.map((cap) => (
            <article key={cap.id} className="rounded-3xl bg-raised p-8">
              <h3 className="text-xl font-light text-headline mb-4">
                {cap.title}
              </h3>
              <p className="text-sm text-body leading-relaxed">
                {cap.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
