import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from '@/components/Hero'
import { site } from '@/content/site'
import { FORBIDDEN_NAMES } from '@/content/forbidden'

describe('Hero', () => {
  it('renders the exact headline', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Bringing operations to life')
  })

  it('renders the exact support copy', () => {
    render(<Hero />)
    expect(screen.getByText(site.hero.support)).toBeInTheDocument()
  })

  it('renders the eyebrow', () => {
    render(<Hero />)
    expect(screen.getByText('East Town Digital')).toBeInTheDocument()
  })

  it('renders WhatsApp pill with correct href', () => {
    render(<Hero />)
    const whatsappLink = screen.getByRole('link', { name: /whatsapp/i })
    expect(whatsappLink).toHaveAttribute('href', site.whatsapp.href)
  })

  it('renders Email pill with correct href', () => {
    render(<Hero />)
    const emailLink = screen.getByRole('link', { name: /email/i })
    expect(emailLink).toHaveAttribute('href', site.email.href)
  })

  it('hero visual alt does not contain forbidden names', () => {
    for (const visual of site.hero.visuals) {
      for (const forbidden of FORBIDDEN_NAMES) {
        expect(visual.alt.toLowerCase()).not.toContain(forbidden.toLowerCase())
      }
      expect(visual.alt.toLowerCase()).not.toContain('135')
      expect(visual.alt.toLowerCase()).not.toContain('pgn-qa')
      expect(visual.alt.toLowerCase()).not.toContain('recording-analyzer')
    }
  })

  it('defines three hero visuals including Koki and Cinelight', () => {
    expect(site.hero.visuals).toHaveLength(3)
    expect(site.hero.visuals[1].title).toBe('Koki')
    expect(site.hero.visuals[1].src).toBe('/work/koki.png')
    expect(site.hero.visuals[2].title).toBe('Cinelight')
    expect(site.hero.visuals[2].src).toBe('/work/cinelight.png')
  })
})
