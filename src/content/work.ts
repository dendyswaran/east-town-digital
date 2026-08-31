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
  Construction: 'bg-[#F3E6C8] text-[#6B4E16]',
  Operations: 'bg-[#D7E8E4] text-[#1F4D47]',
  Travel: 'bg-[#F3DDD4] text-[#7A3E2E]',
  'Public sector': 'bg-[#E2E4E8] text-[#3A4050]',
}
