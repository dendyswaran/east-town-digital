export interface Capability {
  id: string
  title: string
  description: string
}

export const capabilities: Capability[] = [
  {
    id: 'product-engineering',
    title: 'Product engineering',
    description: 'Web, mobile, and back-office products: quote-to-cash, field PWAs, and brand sites.',
  },
  {
    id: 'data-ai',
    title: 'Data and AI',
    description: 'Speech, scoring, anonymization, and analytics on real operations data — including a national HealthTech anonymization platform and field-agent quality scoring.',
  },
  {
    id: 'platforms',
    title: 'Platforms',
    description: 'Identity, cloud, and on-prem systems that stay up.',
  },
]
