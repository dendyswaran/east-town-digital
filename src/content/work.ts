export interface WorkItem {
  id: string
  name: string
  blurb: string
  sector: string
  href: string | null
  image?: string
  featured?: boolean
}

export const work: WorkItem[] = [
  {
    id: 'koki',
    name: 'Koki',
    blurb: 'Project finance for the field: budgets, invoicing, and expense capture in one live system.',
    sector: 'Construction',
    href: 'https://koki.easttowndigital.com',
    image: '/work/koki.png',
    featured: true,
  },
  {
    id: 'cinelight',
    name: 'Cinelight',
    blurb: 'Quotation, delivery orders, invoices, and inventory for equipment rental.',
    sector: 'Operations',
    href: null,
    image: '/work/cinelight.png',
  },
  {
    id: 'amari-travel',
    name: 'Amari Travel',
    blurb: 'A travel brand site for umroh and leisure, rebuilt as a fast marketing surface.',
    sector: 'Travel',
    href: 'https://amaritravel.co.id',
    image: '/work/amari-travel.png',
  },
  {
    id: 'gov-finance',
    name: 'Government finance platform',
    blurb: 'On-prem financial monitoring that replaced spreadsheets for a government education body.',
    sector: 'Public sector',
    href: null,
    image: '/work/gov-finance.png',
  },
]

export const featuredWork = work.find((w) => w.featured)!
export const otherWork = work.filter((w) => !w.featured)

export const sectorPillClass: Record<string, string> = {
  Construction: 'bg-[#2A2418] text-[#E8D5A3]',
  Operations: 'bg-[#1A2A28] text-[#A8D4CC]',
  Travel: 'bg-[#2A1E1A] text-[#E0B8A8]',
  'Public sector': 'bg-[#222428] text-[#C4C8D0]',
}
