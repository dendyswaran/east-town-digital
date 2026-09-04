import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ContactBand } from '@/components/ContactBand'
import { site } from '@/content/site'

describe('ContactBand', () => {
  it('renders the headline', () => {
    render(<ContactBand />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Start a project.')
  })

  it('renders WhatsApp link with correct href', () => {
    render(<ContactBand />)
    const whatsappLink = screen.getByRole('link', { name: /whatsapp/i })
    expect(whatsappLink).toHaveAttribute('href', site.whatsapp.href)
  })

  it('renders Email link with correct href', () => {
    render(<ContactBand />)
    const emailLink = screen.getByRole('link', { name: /email/i })
    expect(emailLink).toHaveAttribute('href', site.email.href)
  })

  it('renders location', () => {
    render(<ContactBand />)
    expect(screen.getByText('Jakarta, Indonesia')).toBeInTheDocument()
  })

  it('uses the grainy accent as a background with descriptive alt', () => {
    const { container } = render(<ContactBand />)
    const accent = container.querySelector('#contact img')
    expect(accent).toHaveAttribute('src', site.contact.accent.src)
    expect(accent).toHaveAttribute('alt', site.contact.accent.alt)
  })
})
