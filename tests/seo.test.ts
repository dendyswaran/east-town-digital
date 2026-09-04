import { describe, it, expect } from 'vitest'
import { absoluteUrl, buildJsonLd, seo, siteUrl } from '@/content/seo'
import { work } from '@/content/work'
import { FORBIDDEN_NAMES } from '@/content/forbidden'

describe('SEO config', () => {
  it('defaults site URL to Vercel deployment', () => {
    expect(siteUrl).toBe('https://east-town-digital.vercel.app')
    expect(seo.siteUrl).toBe(siteUrl)
  })

  it('aligns title and description with hero positioning', () => {
    expect(seo.title).toContain('Bringing operations to life')
    expect(seo.title).toContain('East Town Digital')
    expect(seo.description.toLowerCase()).toContain('jakarta')
    expect(seo.description.toLowerCase()).toContain('operational software')
    expect(seo.hero.headline).toBe('Bringing operations to life')
  })

  it('includes keywords covering studio and location', () => {
    const joined = seo.keywords.join(' ').toLowerCase()
    expect(joined).toContain('jakarta')
    expect(joined).toContain('operational software')
  })

  it('exposes theme color matching canvas', () => {
    expect(seo.themeColor).toBe('#FDFCFC')
  })

  it('lists real sameAs profiles only', () => {
    expect(seo.sameAs).toEqual([
      'https://github.com/dendyswaran',
      'https://id.linkedin.com/in/dendy-s-91734361',
    ])
  })

  it('absoluteUrl joins paths against siteUrl', () => {
    expect(absoluteUrl('/og.png')).toBe(`${siteUrl}/og.png`)
    expect(absoluteUrl('/')).toBe(siteUrl)
  })
})

describe('JSON-LD graph', () => {
  const graph = buildJsonLd()
  const nodes = graph['@graph'] as Array<Record<string, unknown>>

  function typeOf(node: Record<string, unknown>): string[] {
    const t = node['@type']
    return Array.isArray(t) ? (t as string[]) : [String(t)]
  }

  it('uses schema.org @graph', () => {
    expect(graph['@context']).toBe('https://schema.org')
    expect(Array.isArray(graph['@graph'])).toBe(true)
  })

  it('includes Organization/ProfessionalService with Jakarta and contacts', () => {
    const org = nodes.find((node) => typeOf(node).includes('Organization'))
    expect(org).toBeTruthy()
    expect(org?.email).toBe('dendyswaran@gmail.com')
    expect(org?.sameAs).toEqual([...seo.sameAs])
    expect((org?.address as { addressLocality: string }).addressLocality).toBe('Jakarta')
    expect((org?.logo as { url: string }).url).toContain('/brand/etd-mark-icon.png')
  })

  it('includes WebSite and WebPage nodes', () => {
    const types = nodes.flatMap((n) => typeOf(n))
    expect(types).toContain('WebSite')
    expect(types).toContain('WebPage')
  })

  it('lists public work as CreativeWork/SoftwareApplication names only', () => {
    const list = nodes.find((n) => typeOf(n).includes('ItemList')) as {
      itemListElement: Array<{ item: { name: string; '@type': string } }>
    }
    expect(list.itemListElement).toHaveLength(work.length)
    const names = list.itemListElement.map((li) => li.item.name)
    expect(names).toEqual(work.map((w) => w.name))
    for (const li of list.itemListElement) {
      expect(['CreativeWork', 'SoftwareApplication']).toContain(li.item['@type'])
    }
  })

  it('does not invent forbidden client names in JSON-LD', () => {
    const blob = JSON.stringify(graph).toLowerCase()
    for (const forbidden of FORBIDDEN_NAMES) {
      expect(blob).not.toContain(forbidden.toLowerCase())
    }
  })
})
