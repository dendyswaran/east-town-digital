import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ScrollStory } from '@/components/ScrollStory'
import { site } from '@/content/site'
import { FORBIDDEN_NAMES } from '@/content/forbidden'

describe('ScrollStory', () => {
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
  })

  it('renders the showcase headline and support', () => {
    render(<ScrollStory />)
    expect(
      screen.getByRole('heading', { level: 2, name: site.showcase.headline }),
    ).toBeInTheDocument()
    expect(screen.getByText(site.showcase.support)).toBeInTheDocument()
  })

  it('renders all three how-we-ship steps', () => {
    render(<ScrollStory />)
    for (const step of site.showcase.steps) {
      expect(screen.getAllByText(step.title).length).toBeGreaterThan(0)
    }
  })

  it('exposes a pin target for desktop ScrollTrigger', () => {
    render(<ScrollStory />)
    expect(document.querySelector('[data-showcase-pin]')).toBeInTheDocument()
  })

  it('does not use overflow-hidden on the process section', () => {
    render(<ScrollStory />)
    const section = document.getElementById('process')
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
