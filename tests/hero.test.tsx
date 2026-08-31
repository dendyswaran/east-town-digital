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

  it('renders the now-shipping product line', () => {
    render(<Hero />)
    expect(screen.getByText(site.hero.nowShipping)).toBeInTheDocument()
  })

  it('renders the hero visual with a public-safe alt', () => {
    render(<Hero />)
    const image = screen.getByRole('img', { name: site.hero.visual.alt })
    expect(image).toHaveAttribute('src', site.hero.visual.src)
  })

  it('renders the public-safe visual caption', () => {
    render(<Hero />)
    expect(screen.getByText('Field-agent QA')).toBeInTheDocument()
    expect(screen.getByText('Audio in. Transcript, scorecard, and coaching out.')).toBeInTheDocument()
  })

  it('hero visual alt does not contain forbidden names', () => {
    const alt = site.hero.visual.alt
    for (const forbidden of FORBIDDEN_NAMES) {
      expect(alt.toLowerCase()).not.toContain(forbidden.toLowerCase())
    }
    expect(alt.toLowerCase()).not.toContain('135')
    expect(alt.toLowerCase()).not.toContain('pgn-qa')
    expect(alt.toLowerCase()).not.toContain('recording-analyzer')
  })
})
