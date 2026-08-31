---
name: gsap-nextjs-motion
description: >-
  Implements restrained GSAP animations in this Next.js App Router project using
  @gsap/react, scoped PageMotion wrappers, data-motion hooks, ScrollTrigger, and
  prefers-reduced-motion. Use when adding or changing homepage motion, GSAP
  timelines, scroll reveals, or animation accessibility in east-town-digital.
---

# GSAP Next.js Motion

## Stack

- `gsap` + `@gsap/react` + `ScrollTrigger`
- One client boundary: [`src/components/PageMotion.tsx`](src/components/PageMotion.tsx)
- Server components keep rendering markup; motion hooks are `data-motion` attributes only

## Rules

1. **Single client wrapper** — Wrap animated page trees in `PageMotion`. Do not sprinkle `'use client'` across content components unless interaction requires it.
2. **Scoped selectors** — All GSAP selector text runs inside `useGSAP(..., { scope: containerRef })`.
3. **Register once** — In `PageMotion.tsx`: `gsap.registerPlugin(useGSAP, ScrollTrigger)`.
4. **Hook naming** — Use semantic `data-motion` values (`hero-item`, `work-card`, `capabilities-rule`). Never tie animation selectors to Tailwind classes.
5. **Compositor-safe only** — Animate `transform`, `opacity`, and `autoAlpha`. Do not animate width, height, margin, or top/left.
6. **Use `fromTo`, never `set` + `from`** — `gsap.from()` records the *current* values as the destination. After `gsap.set({ autoAlpha: 0 })`, a `.from({ autoAlpha: 0 })` tween ends at 0 and the UI stays invisible. Always use `fromTo(el, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0 })`.
7. **Restrained editorial motion** — Short durations (0.5–0.85s), `power2.out`, small y-offsets (12–24px), light stagger (0.08). No pin, scrub, or parallax unless explicitly requested.
8. **ScrollTrigger** — One-time reveals: `start: 'top 84%'` (or similar), `once: true`. Call `ScrollTrigger.refresh()` after layout-affecting DOM changes.
9. **Reduced motion** — Use `gsap.matchMedia()` with `(prefers-reduced-motion: reduce)`; `clearProps: 'all'` on `[data-motion]` and skip ScrollTriggers. Keep `scroll-behavior: auto` under the same media query in `globals.css`.
10. **Cleanup** — Rely on `useGSAP` context revert and `mm.revert()` from matchMedia. Do not leave orphaned triggers.

## Adding motion to a section

1. Add `data-motion="..."` to target elements in the server component.
2. Extend choreography in `PageMotion.tsx` inside the reduced-motion-safe branch.
3. Animate with `fromTo` so the destination is explicitly visible (`autoAlpha: 1`).
4. Add or extend a focused test asserting hooks remain on the intended elements.

## Verification

```bash
npm test
npm run lint
npm run build
```

Manually check: no pre-animation flash, anchor scroll still works, animations fire once, OS reduced-motion shows final state immediately.
