import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { Work } from '@/components/Work'
import { Capabilities } from '@/components/Capabilities'
import { ContactBand } from '@/components/ContactBand'
import { Footer } from '@/components/Footer'
import { StickyShowcase } from '@/components/StickyShowcase'
import { site } from '@/content/site'

describe('Motion hooks', () => {
  beforeEach(() => {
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
    class MockIO {
      observe = vi.fn()
      unobserve = vi.fn()
      disconnect = vi.fn()
      constructor(_cb: IntersectionObserverCallback) {}
    }
    vi.stubGlobal('IntersectionObserver', MockIO)
  })

  it('Nav exposes nav motion hook', () => {
    render(<Nav />)
    expect(document.querySelector('[data-motion="nav"]')).toBeInTheDocument()
  })

  it('Nav exposes scrolled data attribute', () => {
    render(<Nav />)
    const nav = document.querySelector('[data-motion="nav"]')
    expect(nav).toHaveAttribute('data-scrolled')
  })

  it('Hero exposes hero motion hooks', () => {
    render(<Hero />)
    expect(document.querySelectorAll('[data-motion="hero-item"]')).toHaveLength(4)
    expect(document.querySelector('[data-motion="hero-visual"]')).toBeInTheDocument()
    expect(document.querySelector('[data-motion="hero-particles"]')).toBeInTheDocument()
  })

  it('StickyShowcase exposes heading and panel hooks', () => {
    render(<StickyShowcase />)
    expect(document.querySelector('[data-motion="showcase-heading"]')).toBeInTheDocument()
    expect(document.querySelectorAll('[data-motion="showcase-panel"]').length).toBeGreaterThan(0)
    expect(document.querySelector('[data-showcase-pin]')).toBeInTheDocument()
  })

  it('Work exposes heading, rule, support, and card hooks', () => {
    render(<Work />)
    expect(
      screen.getByRole('heading', { level: 2, name: site.work.headline }),
    ).toHaveAttribute('data-motion', 'work-heading')
    expect(document.querySelector('[data-motion="work-rule"]')).toBeInTheDocument()
    expect(document.querySelector('[data-motion="work-support"]')).toHaveTextContent(
      site.work.support,
    )
    expect(document.querySelectorAll('[data-motion="work-card"]')).toHaveLength(4)
    expect(document.querySelectorAll('[data-motion="work-card-image"]').length).toBeGreaterThan(0)
  })

  it('Capabilities exposes heading, rule, and card hooks', () => {
    render(<Capabilities />)
    expect(
      screen.getByRole('heading', { level: 2, name: site.capabilities.headline }),
    ).toHaveAttribute('data-motion', 'capabilities-heading')
    expect(document.querySelector('[data-motion="capabilities-rule"]')).toBeInTheDocument()
    expect(document.querySelectorAll('[data-motion="capabilities-card"]')).toHaveLength(3)
  })

  it('Contact exposes background and item hooks', () => {
    render(<ContactBand />)
    expect(document.querySelector('[data-motion="contact-bg"]')).toBeInTheDocument()
    expect(document.querySelectorAll('[data-motion="contact-item"]')).toHaveLength(3)
  })

  it('Footer exposes footer item hooks', () => {
    render(<Footer />)
    expect(document.querySelectorAll('[data-motion="footer-item"]')).toHaveLength(4)
  })
})
