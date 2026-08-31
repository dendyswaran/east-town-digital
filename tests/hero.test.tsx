import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Hero } from '@/components/Hero'
import { site } from '@/content/site'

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
})
