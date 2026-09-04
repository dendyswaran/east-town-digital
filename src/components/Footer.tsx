import Image from 'next/image'
import { site } from '@/content/site'

export function Footer() {
  return (
    <footer className="py-16 bg-canvas border-t border-hairline">
      <div className="mx-auto max-w-[1180px] px-6 lg:px-16">
        <div className="grid gap-10 sm:grid-cols-3">
          <div data-motion="footer-item">
            <Image
              src="/brand/etd-logo-light.png"
              alt="East Town Digital"
              width={220}
              height={50}
              className="h-8 w-auto"
            />
            <p className="text-sm text-eyebrow mt-2">{site.location}</p>
          </div>
          
          <div data-motion="footer-item">
            <p className="text-[13px] text-eyebrow mb-4">Work</p>
            <nav className="flex flex-col gap-2">
              <a href="#work" className="text-sm text-body hover:text-headline transition-colors">
                Work
              </a>
              <a href="#capabilities" className="text-sm text-body hover:text-headline transition-colors">
                Capabilities
              </a>
            </nav>
          </div>
          
          <div data-motion="footer-item">
            <p className="text-[13px] text-eyebrow mb-4">Contact</p>
            <nav className="flex flex-col gap-2">
              <a href="#contact" className="text-sm text-body hover:text-headline transition-colors">
                Contact
              </a>
              <a
                href={site.email.href}
                className="text-sm text-body hover:text-headline transition-colors"
              >
                {site.email.label}
              </a>
              <a
                href={site.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-body hover:text-headline transition-colors"
              >
                {site.whatsapp.label}
              </a>
            </nav>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-hairline" data-motion="footer-item">
          <p className="text-xs text-eyebrow">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
