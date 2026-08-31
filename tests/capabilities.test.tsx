import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Capabilities } from '@/components/Capabilities'
import { site } from '@/content/site'
import { capabilities } from '@/content/capabilities'

describe('Capabilities section', () => {
  it('renders the section eyebrow', () => {
    render(<Capabilities />)
    expect(screen.getByText(site.capabilities.eyebrow)).toBeInTheDocument()
  })

  it('renders all three capability headings', () => {
    render(<Capabilities />)
    expect(screen.getByText('Product engineering')).toBeInTheDocument()
    expect(screen.getByText('Data and AI')).toBeInTheDocument()
    expect(screen.getByText('Platforms')).toBeInTheDocument()
  })

  it('renders capability descriptions', () => {
    render(<Capabilities />)
    for (const cap of capabilities) {
      expect(screen.getByText(cap.description)).toBeInTheDocument()
    }
  })
})
