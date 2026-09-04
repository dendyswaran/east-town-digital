import type { MetadataRoute } from 'next'
import { seo } from '@/content/seo'

export default function robots(): MetadataRoute.Robots {
  const host = new URL(seo.siteUrl).host
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${seo.siteUrl}/sitemap.xml`,
    host,
  }
}
