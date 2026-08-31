import { sectorPillClass, WorkItem } from '@/content/work'

interface WorkCardProps {
  item: WorkItem
  featured?: boolean
}

export function WorkCard({ item, featured }: WorkCardProps) {
  const content = (
    <article className="group rounded-3xl bg-panel overflow-hidden" data-motion="work-card">
      {featured && item.image && (
        <div className="aspect-[16/10] overflow-hidden bg-raised">
          <img
            src={item.image}
            alt={`${item.name} screenshot`}
            className="h-full w-full object-cover object-top transition-transform group-hover:scale-[1.02]"
          />
        </div>
      )}
      <div className="p-6">
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-normal ${sectorPillClass[item.sector] ?? 'bg-raised text-eyebrow'}`}
        >
          {item.sector}
        </span>
        <h3 className={`font-light text-headline mt-1 ${featured ? 'text-2xl' : 'text-lg'}`}>
          {item.name}
        </h3>
        <p className="text-sm text-body mt-2">{item.blurb}</p>
      </div>
    </article>
  )

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block transition-opacity hover:opacity-90"
      >
        {content}
      </a>
    )
  }

  return content
}
