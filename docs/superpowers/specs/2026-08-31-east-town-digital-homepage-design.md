# East Town Digital Homepage Design Spec

East Town Digital is Dendy Swarandanu's software house in Jakarta. v1 is ONE long English homepage. Studio site, not a resume.

Success: visitor understands what the studio does, sees five real deliveries, can start WhatsApp or email in under 30 seconds.

Out of scope: CMS, blog, case-study subpages, language toggle, contact form, auth, scroll-jacking, logo walls, code-hero, 3D orbs, dark theme.

## Visual system

- Canvas #FDFCFC, panels #F5F3F1, raised #FFFFFF, hairlines #E5E5E5
- Headlines #000000, body #3F3F3F (not washed-out grey), eyebrows #6B6B6B
- Headlines geometric sans weight 300, slight negative letter-spacing. Use Inter 300 if a Waldenburg/Neue Montreal webfont is unavailable. Body Inter 400 16-18px. Eyebrows 12-13px sentence case, no caps.
- Buttons: pill 9999px, 14px/400, two variants only: solid black/white text, ghost white + hairline + black text
- Cards 24px radius, fill only, no border
- Inner column ~1180px, 64px gutters, faint full-height vertical rules at gutters
- ~5-6 screenfuls. Color only in screenshots.

## Page sections

1. **Sticky nav**: wordmark East Town Digital; links Work, Capabilities, Contact (smooth-scroll #work #capabilities #contact); ghost Email + solid WhatsApp
2. **Hero**: eyebrow East Town Digital. H1 EXACTLY `Bringing operations to life`. Support EXACTLY `We design and build the operational software companies run on.` Email + WhatsApp pills. No demo widget.
3. **Work**: eyebrow Selected work. h2 `Five systems in production.` One large card Koki + four smaller. Large: screenshot, name, one-line, sector tag. Small: name, one-line, sector, optional thumb.
4. **Capabilities**: eyebrow What we do. Three cards: Product engineering; Data and AI; Platforms.
5. **Contact**: black band. Headline `Start a project.` WhatsApp https://wa.me/62817131366 with prefilled `Hello East Town Digital — I'd like to talk about a project.` Email mailto:dendyswaran@gmail.com. Subline Jakarta, Indonesia.
6. **Footer**: three columns (studio / work anchors / contact). No 60-link matrix.

## Selected work (anonymize big names)

- **Large Koki**: Construction project finance, live. Link https://koki.easttowndigital.com. Blurb: Project finance for the field: budgets, invoicing, and expense capture in one live system. Sector Construction. image /work/koki.png featured true
- **Cinelight**: Equipment rental operations. Blurb: Quotation, delivery orders, invoices, and inventory for equipment rental. Sector Operations. href null
- **Amari Travel**: Travel brand site. Blurb: A travel brand site for umroh and leisure, rebuilt as a fast marketing surface. Sector Travel. Link https://amaritravel.co.id
- **procurite.com**: Procure-to-pay web + Android + iOS. Sector Procurement. Link https://procurite.com
- **Government finance platform**: On-prem financial monitoring that replaced spreadsheets for a government education body. Sector Public sector. href null. NEVER say BP3IP, MONIKA, SAKTI, or the agency name.

## FORBIDDEN on the page

BP3IP, DKPPU, Pertamina, PGN, Synapxe, Healix, Deloitte, Deloitte Lab, MONIKA, SAKTI, PT. Mitra Mandiri Informatika.

## Capabilities copy

- **Product engineering**: Web, mobile, and back-office products: quote-to-cash, field PWAs, and brand sites.
- **Data and AI**: Speech, scoring, anonymization, and analytics on real operations data — including a national HealthTech anonymization platform and field-agent quality scoring.
- **Platforms**: Identity, cloud, and on-prem systems that stay up.

## Stack

Next.js App Router + TypeScript + Tailwind with those tokens. Single route app/page.tsx. Static, no server actions, no DB, no CMS. Content as typed modules content/site.ts and content/work.ts. Components: Nav, Hero, Work, WorkCard, Capabilities, ContactBand, Footer, GridRules, PillLink. Skip link. CSS hover only.

Placeholders: 1600x1000 warm-grey PNGs in public/work/ if live screenshots cannot be captured.

## Voice

Quiet, specific, no agency clichés. Company is East Town Digital. All shown work is studio work.
