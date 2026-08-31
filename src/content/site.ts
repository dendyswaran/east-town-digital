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
    nowShipping: 'In production now: field-agent quality scoring from call recordings.',
    visual: {
      src: '/hero/field-agent-qa.jpg',
      alt: 'Field-agent quality scoring visual',
      title: 'Field-agent QA',
      caption: 'Audio in. Transcript, scorecard, and coaching out.',
    },
  },
  work: {
    eyebrow: 'Selected work',
    headline: 'Four systems in production.',
  },
  capabilities: {
    eyebrow: 'What we do',
  },
  contact: {
    headline: 'Start a project.',
    accent: {
      src: '/hero/contact-accent.jpg',
    },
  },
} as const
