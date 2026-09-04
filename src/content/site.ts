const heroVisuals = [
  {
    src: '/hero/field-agent-qa.jpg',
    alt: 'Field-agent quality scoring visual',
    title: 'Field-agent QA',
    caption: 'Audio in. Transcript, scorecard, and coaching out.',
  },
  {
    src: '/work/koki.png',
    alt: 'Koki construction finance product visual',
    title: 'Koki',
    caption: 'Construction finance for the field.',
  },
  {
    src: '/work/cinelight.png',
    alt: 'Cinelight rental operations product visual',
    title: 'Cinelight',
    caption: 'Rental operations.',
  },
] as const

export const site = {
  name: 'East Town Digital',
  location: 'Jakarta, Indonesia',
  whatsapp: {
    href: 'https://wa.me/62817131366?text=Hello%20East%20Town%20Digital%20%E2%80%94%20I%27d%20like%20to%20talk%20about%20a%20project.',
    label: 'WhatsApp',
  },
  email: {
    href: 'mailto:dendyswaran@gmail.com',
    label: 'Email',
  },
  hero: {
    eyebrow: 'East Town Digital',
    headline: 'Bringing operations to life',
    support: 'We design and build the operational software companies run on.',
    visuals: heroVisuals,
    /** First visual — kept for backward-compatible consumers. */
    visual: heroVisuals[0],
  },
  showcase: {
    headline: 'How we ship',
    support: 'Capabilities that turn field reality into software companies can run.',
    steps: [
      {
        id: 'product-engineering',
        title: 'Product engineering',
        blurb:
          'Web, mobile, and back-office products: quote-to-cash, field PWAs, and brand sites.',
        visual: {
          src: '/showcase/product-engineering.png',
          alt: 'Abstract forms assembling into operational structure',
          title: 'Product engineering',
          caption: 'Products assembled for how work actually runs.',
        },
      },
      {
        id: 'data-ai',
        title: 'Data and AI',
        blurb:
          'Speech, scoring, anonymization, and analytics on real operations data — including a national HealthTech anonymization platform and field-agent quality scoring.',
        visual: {
          src: '/showcase/data-ai.png',
          alt: 'Abstract voice and insight filaments suggesting speech intelligence',
          title: 'Data and AI',
          caption: 'Signal in. Understanding and coaching out.',
        },
      },
      {
        id: 'platforms',
        title: 'Platforms',
        blurb: 'Identity, cloud, and on-prem systems that stay up.',
        visual: {
          src: '/showcase/platforms.png',
          alt: 'Abstract network of luminous nodes suggesting reliable platforms',
          title: 'Platforms',
          caption: 'Identity, cloud, and systems that stay connected.',
        },
      },
    ],
  },
  work: {
    headline: 'Selected work',
    support: 'Four systems in production.',
  },
  capabilities: {
    headline: 'What we do',
  },
  contact: {
    headline: 'Start a project.',
    accent: {
      src: '/hero/contact-accent.jpg',
      alt: 'Warm textured background for the contact section',
    },
  },
} as const
