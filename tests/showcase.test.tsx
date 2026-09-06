import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { StickyShowcase } from '@/components/StickyShowcase'
import { site } from '@/content/site'
import { FORBIDDEN_NAMES } from '@/content/forbidden'

describe('StickyShowcase', () => {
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

  it('renders the showcase headline and support', () => {
    render(<StickyShowcase />)
    expect(
      screen.getByRole('heading', { level: 2, name: site.showcase.headline }),
    ).toBeInTheDocument()
    expect(screen.getByText(site.showcase.support)).toBeInTheDocument()
  })

  it('renders all three how-we-ship steps', () => {
    render(<StickyShowcase />)
    for (const step of site.showcase.steps) {
      expect(screen.getAllByText(step.title).length).toBeGreaterThan(0)
    }
  })

  it('shows the first step visual by default', () => {
    render(<StickyShowcase />)
    const images = screen.getAllByAltText(site.showcase.steps[0].visual.alt)
    expect(images.length).toBeGreaterThan(0)
    expect(images[0]).toHaveAttribute('src', site.showcase.steps[0].visual.src)
  })

  it('switches the active panel when a mobile tab is selected', () => {
    render(<StickyShowcase />)
    const tabs = screen.getAllByRole('tab')
    expect(tabs.length).toBeGreaterThanOrEqual(3)
    fireEvent.click(tabs[1])
    expect(screen.getAllByText(site.showcase.steps[1].visual.caption).length).toBeGreaterThan(0)
  })

  it('exposes motion hooks for heading and panel', () => {
    render(<StickyShowcase />)
    expect(document.querySelector('[data-motion="showcase-heading"]')).toBeInTheDocument()
    expect(document.querySelectorAll('[data-motion="showcase-panel"]').length).toBeGreaterThan(0)
  })

  it('exposes a pin target for desktop ScrollTrigger', () => {
    render(<StickyShowcase />)
    expect(document.querySelector('[data-showcase-pin]')).toBeInTheDocument()
  })

  it('does not use overflow-hidden on the showcase section', () => {
    render(<StickyShowcase />)
    const section = document.getElementById('showcase')
    expect(section).toBeTruthy()
    expect(section?.className).not.toMatch(/overflow-hidden/)
  })

  it('showcase copy does not contain forbidden names', () => {
    const blob = [
      site.showcase.headline,
      site.showcase.support,
      ...site.showcase.steps.map(
        (s) => `${s.title} ${s.blurb} ${s.visual.alt} ${s.visual.title} ${s.visual.caption}`,
      ),
    ]
      .join(' ')
      .toLowerCase()
    for (const forbidden of FORBIDDEN_NAMES) {
      expect(blob).not.toContain(forbidden.toLowerCase())
    }
  })
})
