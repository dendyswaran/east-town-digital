import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Work } from '@/components/Work'
import { site } from '@/content/site'
import { work, featuredWork } from '@/content/work'

describe('Work section', () => {
  it('renders the section headline', () => {
    render(<Work />)
    expect(
      screen.getByRole('heading', { level: 2, name: site.work.headline }),
    ).toBeInTheDocument()
  })

  it('renders the section support copy', () => {
    render(<Work />)
    expect(screen.getByText(site.work.support)).toBeInTheDocument()
  })

  it('renders Koki featured card with link', () => {
    render(<Work />)
    const kokiLink = screen.getByRole('link', { name: /koki/i })
    expect(kokiLink).toHaveAttribute('href', 'https://koki.easttowndigital.com')
  })

  it('renders all four work items', () => {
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
    expect(screen.queryByAltText('Government finance platform screenshot')).not.toBeInTheDocument()
  })

  it('renders sector tags as distinct colored pills', () => {
    render(<Work />)
    const construction = screen.getByText('Construction')
    const operations = screen.getByText('Operations')
    const travel = screen.getByText('Travel')
    const publicSector = screen.getByText('Public sector')

    expect(construction.className).toContain('rounded-full')
    expect(operations.className).toContain('rounded-full')
    expect(travel.className).toContain('rounded-full')
    expect(publicSector.className).toContain('rounded-full')

    const colors = [construction, operations, travel, publicSector].map((el) => el.className)
    expect(new Set(colors).size).toBe(4)
  })
})
