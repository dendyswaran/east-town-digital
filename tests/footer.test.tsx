import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from '@/components/Footer'

describe('Footer', () => {
  it('renders studio logo', () => {
    render(<Footer />)
    const logo = screen.getByRole('img', { name: 'East Town Digital' })
    expect(logo).toBeInTheDocument()
    expect(logo).toHaveAttribute('src', expect.stringContaining('etd-logo-light'))
  })

  it('renders work anchor link', () => {
    render(<Footer />)
    const workLink = screen.getByRole('link', { name: /^work$/i })
    expect(workLink).toHaveAttribute('href', '#work')
  })

  it('renders capabilities anchor link', () => {
    render(<Footer />)
    const capLink = screen.getByRole('link', { name: /capabilities/i })
    expect(capLink).toHaveAttribute('href', '#capabilities')
  })

  it('renders contact anchor link', () => {
    render(<Footer />)
    const contactLink = screen.getByRole('link', { name: /^contact$/i })
    expect(contactLink).toHaveAttribute('href', '#contact')
  })
})
