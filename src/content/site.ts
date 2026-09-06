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
    support: 'From what happens on the ground to software that holds up in production.',
    steps: [
      {
        id: 'listen',
        index: '01',
        kicker: 'Listen',
        title: 'Listen in the field',
        blurb:
          'We start with how work really happens: calls, queues, site visits, spreadsheets, and the exceptions that break tidy process maps.',
        caption: 'Signal from the field before we draw a system.',
        visual: {
          src: '/showcase/listen.png',
          alt: 'White particle field on black with a thin pink tuning curve — listening for signal',
          title: 'Listen',
          caption: 'Signal from the field before we draw a system.',
        },
      },
      {
        id: 'model',
        index: '02',
        kicker: 'Model',
        title: 'Model the operation',
        blurb:
          'Then we shape the workflow into software: roles, handoffs, money movement, and the screens people will actually use day to day.',
        caption: 'Operations become a system people can run.',
        visual: {
          src: '/showcase/model.png',
          alt: 'Particle nebula with pink nodes linking into an emerging structure',
          title: 'Model',
          caption: 'Operations become a system people can run.',
        },
      },
      {
        id: 'ship',
        index: '03',
        kicker: 'Ship',
        title: 'Ship and harden',
        blurb:
          'We put it live with identity, environments, and monitoring so the product stays up after the launch week energy fades.',
        caption: 'Live systems that stay connected under load.',
        visual: {
          src: '/showcase/ship.png',
          alt: 'Dense particle core with a pink constellation network — a hardened platform',
          title: 'Ship',
          caption: 'Live systems that stay connected under load.',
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
      alt: 'Subtle textured accent for the dark contact section',
    },
  },
} as const
