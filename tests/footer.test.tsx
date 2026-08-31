import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Footer } from '@/components/Footer'

describe('Footer', () => {
  it('renders studio name', () => {
    render(<Footer />)
    expect(screen.getByText('East Town Digital')).toBeInTheDocument()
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
