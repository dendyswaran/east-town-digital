import { capabilities } from "@/content/capabilities"
import { site } from "@/content/site"

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative z-10 bg-canvas py-24 md:py-32"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-page px-6 lg:px-16">
        <h2
          id="capabilities-heading"
          className="text-3xl font-light tracking-tight text-headline md:text-5xl"
          data-motion="capabilities-heading"
        >
          {site.capabilities.headline}
        </h2>
        <div className="mt-8 h-px origin-left bg-hairline md:mt-10" data-motion="capabilities-rule" />
        <ul className="mt-4">
          {capabilities.map((item, index) => (
            <li
              key={item.id}
              data-motion="capabilities-card"
              className="grid gap-3 border-b border-hairline py-10 md:grid-cols-12 md:gap-8 md:py-14"
            >
              <p className="text-caption tabular-nums tracking-[0.2em] text-accent uppercase md:col-span-2">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="text-2xl font-light tracking-tight text-headline md:col-span-4 md:text-3xl">
                {item.title}
              </h3>
              <p className="text-base leading-relaxed text-body md:col-span-6 md:text-lg">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
