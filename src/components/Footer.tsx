import Image from "next/image"
import { site } from "@/content/site"

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-hairline bg-canvas py-16">
      <div className="mx-auto max-w-page px-6 lg:px-16">
        <div className="grid gap-10 sm:grid-cols-3">
          <div data-motion="footer-item">
            <Image
              src="/brand/etd-logo-dark.png"
              alt="East Town Digital"
              width={220}
              height={50}
              className="h-8 w-auto"
            />
            <p className="mt-3 text-sm text-eyebrow">{site.location}</p>
          </div>
          <div data-motion="footer-item">
            <p className="mb-4 text-caption text-eyebrow">Studio</p>
            <nav className="flex flex-col gap-2">
              <a href="#process" className="text-sm text-body transition-colors hover:text-headline">
                Process
              </a>
              <a
                href="#capabilities"
                className="text-sm text-body transition-colors hover:text-headline"
              >
                Capabilities
              </a>
            </nav>
          </div>
          <div data-motion="footer-item">
            <p className="mb-4 text-caption text-eyebrow">Contact</p>
            <nav className="flex flex-col gap-2">
              <a href="#contact" className="text-sm text-body transition-colors hover:text-headline">
                Contact
              </a>
              <a
                href={site.email.href}
                className="text-sm text-body transition-colors hover:text-headline"
              >
                {site.email.label}
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-body transition-colors hover:text-headline"
              >
                {site.whatsapp.label}
              </a>
            </nav>
          </div>
        </div>
        <div className="mt-12 border-t border-hairline pt-8" data-motion="footer-item">
          <p className="text-xs text-eyebrow">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
