import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Work } from '@/components/Work'
import { site } from '@/content/site'
import { work, featuredWork } from '@/content/work'

describe('Work section', () => {
  it('renders the section eyebrow', () => {
    render(<Work />)
    expect(screen.getByText(site.work.eyebrow)).toBeInTheDocument()
  })

  it('renders the section headline', () => {
    render(<Work />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Five systems in production.')
  })

  it('renders Koki featured card with link', () => {
    render(<Work />)
    const kokiLink = screen.getByRole('link', { name: /koki/i })
    expect(kokiLink).toHaveAttribute('href', 'https://koki.easttowndigital.com')
  })

  it('renders all five work items', () => {
    render(<Work />)
    for (const item of work) {
      expect(screen.getByText(item.name)).toBeInTheDocument()
    }
  })

  it('government finance has no link', () => {
    render(<Work />)
    const govCard = screen.getByText('Government finance platform')
    const cardContainer = govCard.closest('article')
    const links = cardContainer?.querySelectorAll('a')
    expect(links?.length ?? 0).toBe(0)
  })

  it('renders a screenshot only on the featured Koki card', () => {
    render(<Work />)
    expect(screen.getByAltText('Koki screenshot')).toHaveAttribute('src', featuredWork.image)
    expect(screen.queryByAltText('Cinelight screenshot')).not.toBeInTheDocument()
    expect(screen.queryByAltText('Amari Travel screenshot')).not.toBeInTheDocument()
    expect(screen.queryByAltText('procurite.com screenshot')).not.toBeInTheDocument()
    expect(screen.queryByAltText('Government finance platform screenshot')).not.toBeInTheDocument()
  })

  it('renders sector tags', () => {
    render(<Work />)
    expect(screen.getByText('Construction')).toBeInTheDocument()
    expect(screen.getByText('Operations')).toBeInTheDocument()
    expect(screen.getByText('Travel')).toBeInTheDocument()
    expect(screen.getByText('Procurement')).toBeInTheDocument()
    expect(screen.getByText('Public sector')).toBeInTheDocument()
  })
})
