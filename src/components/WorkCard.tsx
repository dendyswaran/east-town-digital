import { WorkItem } from '@/content/work'

interface WorkCardProps {
  item: WorkItem
  featured?: boolean
}

export function WorkCard({ item, featured }: WorkCardProps) {
  const content = (
    <article className="group rounded-3xl bg-panel overflow-hidden">
      {item.image && (
        <div
          className={`overflow-hidden bg-raised ${featured ? 'aspect-[16/10]' : 'aspect-[16/9]'}`}
        >
          <img
            src={item.image}
            alt={`${item.name} screenshot`}
            className="h-full w-full object-cover object-top transition-transform group-hover:scale-[1.02]"
          />
        </div>
      )}
      <div className="p-6">
        <span className="text-xs text-eyebrow">{item.sector}</span>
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
