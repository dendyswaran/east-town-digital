import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Nav } from '@/components/Nav'
import { site } from '@/content/site'

describe('Nav', () => {
  it('renders the brand mark and wordmark link', () => {
    render(<Nav />)
    const homeLink = screen.getByRole('link', { name: 'East Town Digital' })
    expect(homeLink).toHaveAttribute('href', '/')
    const mark = homeLink.querySelector('img')
    expect(mark).toBeTruthy()
    expect(mark).toHaveAttribute('src', expect.stringContaining('etd-mark-icon'))
  })

  it('links the logo to home', () => {
    render(<Nav />)
    const homeLink = screen.getByRole('link', { name: 'East Town Digital' })
    expect(homeLink).toHaveAttribute('href', '/')
  })

  it('renders Process link with correct href', () => {
    render(<Nav />)
    const processLink = screen.getByRole('link', { name: /^process$/i })
    expect(processLink).toHaveAttribute('href', '#process')
  })

  it('renders Capabilities link with correct href', () => {
    render(<Nav />)
    const capabilitiesLink = screen.getByRole('link', { name: /capabilities/i })
    expect(capabilitiesLink).toHaveAttribute('href', '#capabilities')
  })

  it('renders Contact link with correct href', () => {
    render(<Nav />)
    const contactLink = screen.getByRole('link', { name: /^contact$/i })
    expect(contactLink).toHaveAttribute('href', '#contact')
  })

  it('renders WhatsApp pill with correct href', () => {
    render(<Nav />)
    const whatsappLink = screen.getByRole('link', { name: /whatsapp/i })
    expect(whatsappLink).toHaveAttribute('href', site.whatsapp.href)
  })

  it('renders Email pill with correct href', () => {
    render(<Nav />)
    const emailLink = screen.getByRole('link', { name: /email/i })
    expect(emailLink).toHaveAttribute('href', site.email.href)
  })
})
