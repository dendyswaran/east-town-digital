import { sectorPillClass, WorkItem } from '@/content/work'

interface WorkCardProps {
  item: WorkItem
  featured?: boolean
}

export function WorkCard({ item, featured }: WorkCardProps) {
  const showImage = Boolean(featured && item.image)

  const content = (
    <article
      className="group overflow-hidden rounded-[28px] border border-hairline bg-panel shadow-[0_0_0_0_transparent] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)]"
      data-motion="work-card"
    >
      {showImage && item.image && (
        <div className="aspect-[16/10] overflow-hidden bg-raised">
          <img
            src={item.image}
            alt={`${item.name} screenshot`}
            data-motion="work-card-image"
            className="h-full w-full origin-center object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] will-change-transform"
          />
        </div>
      )}
      <div className={`p-6 ${featured ? 'md:p-8' : ''}`}>
        <span
          className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-normal ${sectorPillClass[item.sector] ?? 'bg-raised text-eyebrow'}`}
        >
          {item.sector}
        </span>
        <h3 className={`mt-2 font-light text-headline ${featured ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
          {item.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-body md:text-[15px]">{item.blurb}</p>
      </div>
    </article>
  )

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block transition-opacity hover:opacity-95"
      >
        {content}
      </a>
    )
  }

  return content
}
