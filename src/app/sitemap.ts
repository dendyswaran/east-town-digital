import type { MetadataRoute } from 'next'
import { seo } from '@/content/seo'

/**
 * Single-page marketing site. In-page hash sections (#work, #capabilities,
 * #contact) share this homepage URL — do not emit fake fragment URLs.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: seo.siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
