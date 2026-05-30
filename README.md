# Zivon Interface — Chief of Staff (SpeakX Founder's Office)

A clean, **dark & premium** single-page presentation of the SpeakX **Chief of
Staff** role & responsibilities. Built for clarity and robustness first: content
is fully readable with zero JavaScript, the page scrolls natively, and the
glass / depth / glow aesthetic is done in pure CSS — no WebGL.

> **v2 rebuild.** The original spec called for an immersive WebGL/R3F + GSAP +
> Lenis experience. That version had its content gated behind scroll-triggered
> animations (so it rendered blank/unreadable) and crashed on WebGPU-capable
> browsers. It was scrapped in favor of this approach: **readable by default,
> motion as enhancement only, native scroll, dependency-light.**

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS v4** (CSS-first: `@import "tailwindcss"`, `@theme` tokens)
- Fonts: **Geist** (display) + **Inter** (body) via `next/font/google`
- **No runtime UI dependencies** beyond React/Next — all motion is CSS +
  `IntersectionObserver`. No WebGL, no GSAP, no Lenis, no animation libraries.

## Design principles (why it can't break the way v1 did)

1. **Readable by default.** Every element is visible in CSS by default. Entrance
   animations only apply when `<html>` carries the `js` class (set synchronously
   before paint in `app/layout.tsx`). If JS is disabled — or anything fails —
   the full document is still there and legible. See the reveal rules in
   `app/globals.css` and `components/Reveal.tsx`.
2. **Native scroll.** No scroll hijacking. CSS `scroll-behavior: smooth` +
   `scroll-padding-top` for the fixed nav. Anchor links just work.
3. **Motion never gates content.** `Reveal` and `CountUp` enhance; they render
   their final, readable state if `IntersectionObserver` or motion is
   unavailable, and honor `prefers-reduced-motion`.
4. **Dark & premium aesthetic.** Deep background ramp with soft accent glows,
   CSS glass surfaces (`backdrop-filter`), per-mandate accent identity
   (Zivon = blue, GTM = aqua, Product = violet).

## Structure

```
app/
  layout.tsx        fonts, metadata, ambient background, pre-paint `js` flag
  page.tsx          assembles nav + progress + the nine sections
  globals.css       theme tokens, glass, type scale, reveal system
components/
  Nav.tsx           fixed glass pill, native anchors, active-section tracking
  ScrollProgress.tsx top progress line from native scroll
  Reveal.tsx        IntersectionObserver entrance (readability-safe)
  CountUp.tsx       count-up numerals (final value rendered by default)
  FeatureCard.tsx   glass card: index + bold lead-in + body
  SuccessCallout.tsx accent-bordered "what success looks like" strip
  RevenueStat.tsx   Product's 5% + 5% = 10% visual
sections/
  Hero · Mandate · Hub · MandateSection (Zivon/GTM/Product) · Operate ·
  Targets · Close
lib/
  content.ts        SINGLE SOURCE OF TRUTH for all copy (edit here)
```

## Scripts

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
npm run lint
```

## Editing

- **Copy:** all text lives in `lib/content.ts` (typed). No hardcoded strings in
  components.
- **Theme:** colors, glass, spacing, and type live as CSS variables at the top
  of `app/globals.css`.

## Status (verified)

`npm run typecheck`, `npm run lint`, and `npm run build` all pass on
**Next.js 15 / React 19**. The `/` route is static; First Load JS is ~107 kB.
Verified in a running dev server: content is readable by default, native scroll
works, scroll reveals fire, and there are no console/hydration errors.

A full visual smoke test on real hardware (Chrome/Safari) is still recommended —
the headless preview used during development renders into a reduced capture
surface, so exact desktop layout was confirmed via the DOM rather than pixels.
