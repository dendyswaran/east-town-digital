import { work } from '@/content/work'

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://east-town-digital.vercel.app'

export const seo = {
  siteUrl,
  name: 'East Town Digital',
  applicationName: 'East Town Digital',
  title: 'East Town Digital — Bringing operations to life',
  titleTemplate: '%s | East Town Digital',
  description:
    'Operational software studio in Jakarta. We design and build the operational software companies run on — products, data, and platforms for real operations.',
  keywords: [
    'East Town Digital',
    'operational software',
    'operations software studio',
    'Jakarta software studio',
    'product engineering Jakarta',
    'custom software Indonesia',
    'field operations software',
    'quote to cash',
    'Bringing operations to life',
  ],
  email: 'dendyswaran@gmail.com',
  location: {
    locality: 'Jakarta',
    region: 'DKI Jakarta',
    country: 'ID',
    label: 'Jakarta, Indonesia',
  },
  authors: [{ name: 'Dendy Swarandanu', url: 'https://github.com/dendyswaran' }],
  creator: 'Dendy Swarandanu',
  publisher: 'East Town Digital',
  category: 'technology',
  themeColor: '#0A0A0A',
  locale: 'en_US',
  ogImage: {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: 'East Town Digital — Bringing operations to life',
  },
  logoPath: '/brand/etd-mark-icon.png',
  sameAs: [
    'https://github.com/dendyswaran',
    'https://id.linkedin.com/in/dendy-s-91734361',
  ] as const,
  hero: {
    headline: 'Bringing operations to life',
    support: 'We design and build the operational software companies run on.',
  },
} as const

export function absoluteUrl(path = '/'): string {
  if (path.startsWith('http')) return path
  const base = seo.siteUrl.replace(/\/$/, '')
  const p = path.startsWith('/') ? path : `/${path}`
  return `${base}${p === '/' ? '' : p}` || base
}

/** JSON-LD @graph for Organization/ProfessionalService, WebSite, WebPage, optional work ItemList. */
export function buildJsonLd() {
  const orgId = `${seo.siteUrl}/#organization`
  const websiteId = `${seo.siteUrl}/#website`
  const webpageId = `${seo.siteUrl}/#webpage`
  const logoUrl = absoluteUrl(seo.logoPath)

  const organization = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': orgId,
    name: seo.name,
    url: seo.siteUrl,
    email: seo.email,
    description: seo.description,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl,
    },
    image: logoUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: seo.location.locality,
      addressRegion: seo.location.region,
      addressCountry: seo.location.country,
    },
    areaServed: {
      '@type': 'City',
      name: 'Jakarta',
    },
    sameAs: [...seo.sameAs],
  }

  const website = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: seo.siteUrl,
    name: seo.name,
    description: seo.description,
    inLanguage: 'en',
    publisher: { '@id': orgId },
  }

  const webpage = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: seo.siteUrl,
    name: seo.title,
    description: seo.description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    about: { '@id': orgId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: absoluteUrl(seo.ogImage.url),
      width: seo.ogImage.width,
      height: seo.ogImage.height,
    },
  }

  const workList = {
    '@type': 'ItemList',
    '@id': `${seo.siteUrl}/#selected-work`,
    name: 'Selected work',
    description:
      'Public operational software and products from East Town Digital. Hash sections (#work) share this homepage URL.',
    numberOfItems: work.length,
    itemListElement: work.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': item.href ? 'SoftwareApplication' : 'CreativeWork',
        name: item.name,
        description: item.blurb,
        ...(item.href ? { url: item.href } : {}),
      },
    })),
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website, webpage, workList],
  }
}
