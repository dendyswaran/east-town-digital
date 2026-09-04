import { describe, it, expect } from 'vitest'
import { site } from '@/content/site'
import { work, featuredWork } from '@/content/work'
import { capabilities } from '@/content/capabilities'
import { FORBIDDEN_NAMES } from '@/content/forbidden'

describe('Site content', () => {
  it('has exactly locked hero headline', () => {
    expect(site.hero.headline).toBe('Bringing operations to life')
  })

  it('has exactly locked hero support copy', () => {
    expect(site.hero.support).toBe('We design and build the operational software companies run on.')
  })

  it('has correct WhatsApp href with prefilled message', () => {
    expect(site.whatsapp.href).toBe(
      'https://wa.me/62817131366?text=Hello%20East%20Town%20Digital%20%E2%80%94%20I%27d%20like%20to%20talk%20about%20a%20project.'
    )
  })

  it('has correct email href', () => {
    expect(site.email.href).toBe('mailto:dendyswaran@gmail.com')
  })

  it('work section headline is locked', () => {
    expect(site.work.headline).toBe('Selected work')
  })

  it('work section support copy is locked', () => {
    expect(site.work.support).toBe('Four systems in production.')
  })

  it('contact headline is locked', () => {
    expect(site.contact.headline).toBe('Start a project.')
  })
})

describe('Work items', () => {
  it('has exactly four work items', () => {
    expect(work).toHaveLength(4)
  })

  it('has correct work ids', () => {
    const ids = work.map((w) => w.id)
    expect(ids).toEqual(['koki', 'cinelight', 'amari-travel', 'gov-finance'])
  })

  it('Koki is featured', () => {
    expect(featuredWork.id).toBe('koki')
    expect(featuredWork.featured).toBe(true)
  })

  it('Koki has correct link', () => {
    expect(featuredWork.href).toBe('https://koki.easttowndigital.com')
  })

  it('government finance has no link', () => {
    const govFinance = work.find((w) => w.id === 'gov-finance')
    expect(govFinance?.href).toBeNull()
  })

  it('Amari Travel has correct link', () => {
    const amari = work.find((w) => w.id === 'amari-travel')
    expect(amari?.href).toBe('https://amaritravel.co.id')
  })

})

describe('Capabilities', () => {
  it('has exactly three capabilities', () => {
    expect(capabilities).toHaveLength(3)
  })

  it('has correct capability titles', () => {
    const titles = capabilities.map((c) => c.title)
    expect(titles).toEqual(['Product engineering', 'Data and AI', 'Platforms'])
  })
})


describe('Showcase', () => {
  it('has three how-we-ship steps aligned to capabilities', () => {
    expect(site.showcase.steps).toHaveLength(3)
    expect(site.showcase.steps.map((s) => s.id)).toEqual([
      'product-engineering',
      'data-ai',
      'platforms',
    ])
  })

  it('uses dedicated thematic showcase visuals', () => {
    const srcs = site.showcase.steps.map((s) => s.visual.src)
    expect(srcs).toEqual([
      '/showcase/product-engineering.png',
      '/showcase/data-ai.png',
      '/showcase/platforms.png',
    ])
  })
})

describe('Forbidden names', () => {
  it('FORBIDDEN_NAMES list contains all forbidden names', () => {
    expect(FORBIDDEN_NAMES).toContain('BP3IP')
    expect(FORBIDDEN_NAMES).toContain('DKPPU')
    expect(FORBIDDEN_NAMES).toContain('Pertamina')
    expect(FORBIDDEN_NAMES).toContain('PGN')
    expect(FORBIDDEN_NAMES).toContain('Synapxe')
    expect(FORBIDDEN_NAMES).toContain('Healix')
    expect(FORBIDDEN_NAMES).toContain('Deloitte')
    expect(FORBIDDEN_NAMES).toContain('Deloitte Lab')
    expect(FORBIDDEN_NAMES).toContain('MONIKA')
    expect(FORBIDDEN_NAMES).toContain('SAKTI')
    expect(FORBIDDEN_NAMES).toContain('PT. Mitra Mandiri Informatika')
  })

  it('content does not contain forbidden names', () => {
    const allContent = [
      site.hero.headline,
      site.hero.support,
      site.hero.eyebrow,
      site.hero.visual.alt,
      site.hero.visual.title,
      site.hero.visual.caption,
      ...site.hero.visuals.map((v) => `${v.alt} ${v.title} ${v.caption}`),
      site.work.headline,
      site.work.support,
      site.capabilities.headline,
      site.contact.headline,
      ...work.map((w) => `${w.name} ${w.blurb} ${w.sector}`),
      ...capabilities.map((c) => `${c.title} ${c.description}`),
      site.showcase.headline,
      site.showcase.support,
      ...site.showcase.steps.map(
        (s) => `${s.title} ${s.blurb} ${s.visual.alt} ${s.visual.title} ${s.visual.caption}`,
      ),
    ].join(' ')

    for (const forbidden of FORBIDDEN_NAMES) {
      expect(allContent.toLowerCase()).not.toContain(forbidden.toLowerCase())
    }
    expect(allContent.toLowerCase()).not.toContain('pgn-qa')
    expect(allContent.toLowerCase()).not.toContain('recording-analyzer')
  })
})
