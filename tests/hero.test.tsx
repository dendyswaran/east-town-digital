import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import { Hero } from '@/components/Hero'
import { site } from '@/content/site'
import { FORBIDDEN_NAMES } from '@/content/forbidden'

describe('Hero', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    })
  })

  afterEach(() => {
    vi.useRealTimers()
  })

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

  it('renders the first hero visual with a public-safe alt', () => {
    render(<Hero />)
    const image = screen.getByRole('img', { name: site.hero.visual.alt })
    expect(image).toHaveAttribute('src', site.hero.visual.src)
  })

  it('renders the public-safe visual caption for the first slide', () => {
    render(<Hero />)
    expect(screen.getByText('Field-agent QA')).toBeInTheDocument()
    expect(screen.getByText('Audio in. Transcript, scorecard, and coaching out.')).toBeInTheDocument()
  })

  it('exposes a live status region for the active visual caption', () => {
    render(<Hero />)
    expect(screen.getByRole('status')).toHaveTextContent('Field-agent QA')
  })

  it('rotates to the next visual after the interval', () => {
    render(<Hero />)
    expect(screen.getByRole('status')).toHaveTextContent('Field-agent QA')

    act(() => {
      vi.advanceTimersByTime(4500)
    })

    expect(screen.getByRole('status')).toHaveTextContent('Koki')
    expect(screen.getByRole('status')).toHaveTextContent('Construction finance for the field.')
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
