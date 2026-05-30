# Build Spec — "Chief of Staff" Immersive 3D Web Experience

**Prepared for:** Claude Code (implementation agent)
**Prepared by:** Founder's Office, SpeakX
**Version:** 1.0 · May 2026
**Source content:** `Jaya_Todi_Role_and_Responsibilities` (role & responsibilities document)

---

## 0. How to use this document

This is a complete build specification. You (Claude Code) are to implement the website described here end-to-end. Everything you need is in this doc: the tech stack with versions, the design system with exact tokens, the scene and animation choreography, the full copy, the component architecture, and the acceptance criteria. Where a value is left to your judgment it is marked **(your call)**. Do not deviate from the prescribed stack or the design language without flagging it.

The goal: take a static role document and turn it into a **clean, modern, futuristic, spatial-glass 3D web experience** — interactive, animated, full of tasteful micro-interactions — that feels like a premium product launch page, not a PDF.

---

## 1. Project goal & north star

Build a single-page, immersive web experience that presents the Chief of Staff role at SpeakX. It must feel:

- **Spatial & dimensional** — content lives on floating translucent glass panels in a soft 3D environment, with real depth, parallax, and light.
- **Calm, premium, futuristic** — inspired by Apple's *Liquid Glass* design language and visionOS spatial UI. **NOT** a neon/cyberpunk theme. No grid floors, no glitch effects, no matrix rain, no hot-pink-on-black. Think *light, air, glass, and refraction* — futuristic through restraint and material quality, not sci-fi clichés.
- **Alive** — scroll-driven motion, kinetic typography, and micro-interactions on every interactive element. Motion should feel physical (spring/inertia), never linear or robotic.

The north-star references for *feel*: Apple visionOS spatial panels, Apple's Liquid Glass material, Vercel/Linear-grade product polish, and the motion quality seen in award-winning Codrops/Awwwards scroll experiences.

---

## 2. Recommended technology stack (best-in-class, 2026)

This stack is the current best-in-class for interactive 3D web as of 2026. Use it as specified.

### Core framework
- **Next.js 15** (App Router, React 19, TypeScript, strict mode). Static-export friendly; this is a single marketing-style page so SSG/SSR hybrid is fine. Deploy target: Vercel.
- **TypeScript** throughout. No `any` unless unavoidable.

### 3D / WebGL
- **Three.js r17x** (latest stable, r171+) using the **WebGPURenderer** with **automatic WebGL2 fallback**. WebGPU is now production-ready across Chrome, Edge, Firefox and Safari/iOS and yields 2–10× perf gains in complex scenes; Three.js falls back to WebGL2 automatically on unsupported browsers. Build WebGPU-ready from day one.
- **React Three Fiber (R3F) v9** as the React renderer for Three.js. *Note:* R3F **v10 alpha** adds first-class WebGPU support but is not fully stable in early 2026 — **use v9 stable** and drive the WebGPU renderer through the documented R3F gl-callback pattern. If v10 has reached stable by build time, prefer it. Flag the choice you make.
- **@react-three/drei** (v9/v10 line; **v11 alpha** ships an improved scheduler that removes frame stutter — adopt it only if stable at build time). Use Drei for `<Environment>`, `<Float>`, `<MeshTransmissionMaterial>`, `<Lightformer>`, `<Caustics>`, `<Backdrop>`, loaders, and controls.
- **@react-three/postprocessing** for bloom, depth-of-field, vignette, chromatic aberration (subtle), and N8AO ambient occlusion.
- **TSL (Three Shading Language)** for any custom node materials (e.g., the glass refraction, gradient mesh background). TSL is the forward-compatible way to author shaders for both WebGPU and WebGL2.

### Animation & motion
- **GSAP 3.12+** with **ScrollTrigger** for all scroll-driven choreography (now fully free, including ScrollTrigger and ScrollSmoother). Use the official **`@gsap/react` `useGSAP()`** hook for React-safe setup/cleanup.
- **Lenis** (`lenis/react`, v1.x from Darkroom Engineering) for smooth/inertial scrolling, synced to GSAP's ticker and R3F's frame loop. ~3 kB, the de-facto standard.
- **Motion** (the successor to Framer Motion, `motion` package) for DOM/UI micro-interactions, layout animations, and enter/exit transitions on HTML elements (nav, buttons, panels that are HTML overlays).

### Styling & UI
- **Tailwind CSS v4** (CSS-first config, native CSS variables) for layout and DOM styling.
- **CSS `backdrop-filter`** + layered gradients + SVG/Canvas noise for the HTML-side glass panels (those not rendered in WebGL).
- **Radix UI primitives** (optional, **your call**) for any accessible interactive primitives (e.g., a dialog/drawer for expanded mandate detail).

### Typography
- **Variable fonts**, self-hosted via `next/font/local` for performance and zero layout shift. See §4.3 for the exact pairing.

### Assets / tooling
- **GLTF/GLB** for any 3D models, compressed with **Draco** + **KTX2/Basis** textures; load via Drei's `useGLTF`/`useTexture` with `<Suspense>`.
- **Spline** (optional, **your call**) only if a no-code 3D object speeds you up — but prefer hand-authored R3F so the scene stays code-controlled and performant.
- **Leva** (dev-only) for tuning material/light params during development; strip from production.

### Why this stack
R3F + Three.js (WebGPU) is the highest-ceiling, most maintainable way to build bespoke 3D on the web; GSAP+Lenis is the proven, jank-free scroll-animation pairing used across 2026 award sites; Motion covers DOM micro-interactions that don't belong in the WebGL canvas; Tailwind v4 + variable fonts keep the DOM layer fast and consistent.

### Alternatives considered (do not use unless blocked)
- *Pure Three.js (no R3F):* more control, far more boilerplate — rejected for maintainability.
- *react-spring instead of GSAP:* great for physics UI, but GSAP+ScrollTrigger is stronger for scroll choreography. You may use react-spring for isolated spring interactions if preferred **(your call)**.
- *Spline-only / no-code:* not flexible or performant enough for the full experience.

---

## 3. Experience structure (hybrid)

A single continuously-scrolling page with a persistent 3D canvas behind/within the content, **plus** an interactive 3D hub. Order:

1. **Hero** — interactive 3D centerpiece + kinetic title.
2. **The Mandate** — intro statement; camera settles.
3. **Mandate Hub (interactive)** — three floating glass objects (Zivon, GTM, Product) the user can hover/click to explore.
4. **Mandate 1 · Zivon** — scroll-driven detail panel.
5. **Mandate 2 · GTM** — scroll-driven detail panel.
6. **Mandate 3 · Product** — scroll-driven detail panel.
7. **How You'll Operate** — four principle cards.
8. **First 90 Days — Targets** — animated timeline / target counters.
9. **Close** — footer statement + subtle ambient scene.

**Dual interaction model:**
- **Scroll-driven journey** carries the narrative; the 3D scene transforms continuously as the user scrolls (camera moves, objects assemble, panels glide in).
- **Interactive hub:** at the Mandate Hub section, the three mandate objects are clickable. Clicking smoothly flies the camera to that mandate's detail (and updates scroll position / opens a spatial panel). Provide both: scrolling reveals everything linearly, and the hub offers non-linear exploration.

---

## 4. Visual design system

### 4.1 Aesthetic principles (Liquid-Glass / spatial)
1. **Glass floats above content.** Use translucent material for panels, nav, and controls — never as a flat solid block. Content (text) leads; chrome recedes. Layer glass sparingly; do not stack many blurred panels (it muddies hierarchy).
2. **Real depth & light.** Every panel has subtle z-depth, parallax on scroll/mouse, soft contact shadows, a thin gradient/specular border, and a faint refractive edge. Light responds to motion (specular highlights shift slightly with pointer/scroll).
3. **Air & restraint.** Generous negative space. Few elements on screen at once. Futurism comes from material quality and motion, not ornament.
4. **Soft, not neon.** Luminous but low-saturation palette; light-mode-leaning "frosted daylight" with an optional dark variant. Avoid pure black backgrounds and saturated neon.

### 4.2 Color tokens
Define as CSS variables + a JS theme object. Default theme is **"Frosted Daylight"** (light, airy). Provide a **"Deep Atmosphere"** dark variant toggled by a control and `prefers-color-scheme`.

```
/* Frosted Daylight (default) */
--bg-base:        #EaEef5;   /* soft cool off-white */
--bg-grad-a:      #F4F7FC;   /* gradient mesh light */
--bg-grad-b:      #DfE7F4;   /* gradient mesh mid */
--bg-grad-c:      #E9E3F6;   /* gradient mesh violet hint */
--glass-tint:     rgba(255,255,255,0.55);
--glass-border:   rgba(255,255,255,0.7);
--glass-shadow:   rgba(40,60,110,0.12);

--ink-primary:    #16294D;   /* deep navy — headings */
--ink-body:       #2A3550;   /* body text */
--ink-muted:      #5B6472;   /* captions/labels */

--accent:         #2563EB;   /* primary blue */
--accent-soft:    #6C8CF5;   /* lighter blue */
--accent-violet:  #7C5CFF;   /* secondary accent for gradients */
--accent-aqua:    #34D6C8;   /* tertiary accent (use sparingly) */

/* Per-mandate accent identity */
--zivon:          #2563EB;   /* intelligence — blue */
--gtm:            #34D6C8;   /* expansion — aqua/teal */
--product:        #7C5CFF;   /* growth — violet */
```

```
/* Deep Atmosphere (dark variant) */
--bg-base:        #0B1020;
--bg-grad-a:      #10162B;
--bg-grad-b:      #161E3A;
--bg-grad-c:      #1B1740;
--glass-tint:     rgba(255,255,255,0.06);
--glass-border:   rgba(255,255,255,0.14);
--ink-primary:    #F2F5FC;
--ink-body:       #C7D0E4;
--ink-muted:      #8A94AD;
/* accents unchanged, slightly brightened */
```

Gradients should be **animated, slow-moving mesh gradients** (aurora-like fields), authored in TSL/shader on a backdrop plane — soft, never busy.

### 4.3 Typography
**Pairing (variable fonts, self-hosted):**
- **Display / headings:** **Geist** (variable) — minimalist, optically refined, reads as "futuristic + familiar." Use for the hero title, section headings, and large numerals. *Alt if licensing prefers a paid neo-grotesque: Aeonik or Satoshi.*
- **Body / UI:** **Inter** (variable) — tall x-height, exceptional screen legibility, for paragraphs, labels, captions.
- **Numerals/data accents:** Geist or Geist Mono for the 90-day targets and percentages.

**Type scale (fluid, `clamp()`-based, rem):**
```
Hero title:      clamp(3.5rem, 8vw, 7rem)   weight 600, tracking -0.03em
H2 (section):    clamp(2rem, 4vw, 3rem)     weight 600, tracking -0.02em
H3 / panel head: 1.5rem                       weight 600
Lead paragraph:  1.25rem                       weight 400, line-height 1.6
Body:            1.0625rem                      weight 400, line-height 1.65
Label/eyebrow:   0.8125rem  uppercase, tracking 0.16em, weight 600, muted
Big numeral:     clamp(3rem, 7vw, 6rem)       weight 600, tabular-nums
```
Use **kinetic typography** in the hero and section intros (see §6.1). Headings use **variable-weight animation** on entrance (weight 300→600) where tasteful.

### 4.4 Glass material spec
**For HTML panels (overlay UI):**
```
background: var(--glass-tint);
backdrop-filter: blur(24px) saturate(140%);
border: 1px solid var(--glass-border);
border-radius: 24px;            /* large, continuous Apple-style radii */
box-shadow:
  0 20px 60px var(--glass-shadow),
  inset 0 1px 0 rgba(255,255,255,0.6);  /* top inner highlight */
+ a faint 1px gradient border (conic/linear) for the refractive edge
+ subtle film-grain noise overlay at ~3% opacity to avoid banding
```
**For WebGL/3D glass objects:** use Drei `<MeshTransmissionMaterial>` (transmission ~1, thickness, roughness ~0.1, chromaticAberration subtle, distortion low) with an `<Environment>` HDRI for realistic refraction, plus `<Caustics>` for soft light pooling under objects. Keep IOR ~1.2–1.4. Add `<Float>` for gentle idle motion.

### 4.5 Depth, light & spacing
- **Lighting:** soft studio HDRI environment (Drei `<Lightformer>` rigs or a light-studio HDRI), one key + soft fill, gentle rim light. Specular highlights subtly track the pointer.
- **Spacing:** 8px base grid. Section vertical rhythm: `min(14vh, 160px)` between major blocks. Content max-width ~1080px, centered, generous gutters.
- **Shadows:** soft, large-radius, low-opacity, cool-tinted (navy), never hard black.
- **Corner radius:** 24px panels, 16px sub-elements, 999px pills.

---

## 5. The 3D scene

A single persistent R3F `<Canvas>` (WebGPU, fallback WebGL2) fixed behind the DOM content, with a `<Suspense>` loader. The DOM content scrolls over/with it; the camera and 3D objects are driven by Lenis scroll progress via GSAP ScrollTrigger.

**Environment:**
- Animated mesh-gradient backdrop plane (TSL shader) — slow aurora drift in palette colors.
- HDRI environment for reflections/refraction (Drei `<Environment preset>` or custom lightformers).
- Soft volumetric/atmospheric haze (light fog) for depth.
- Optional drifting **frosted-glass shards / lenses** and tiny light particles floating in parallax layers — sparse, elegant, not a particle storm.

**Hero centerpiece (your call on exact form, must be glass/spatial):**
A central refractive glass object that reads as "intelligence / a lens on the company." Recommended: a slowly rotating cluster of **frosted glass panels/lenses** orbiting a luminous core, or a single morphing rounded-glass form. It refracts the gradient background. On pointer move it parallaxes and its specular highlight shifts.

**Mandate Hub objects:** three distinct floating glass forms, each tinted with its mandate accent (Zivon=blue lens/cube, GTM=aqua globe/ring suggesting international, Product=violet interlocking-loops suggesting referral/return). Hover: object lifts, glows softly, label panel fades in. Click: camera flies to it, detail panel opens.

---

## 6. Section-by-section spec (with full copy)

> All copy below is final. Use it verbatim. Eyebrow labels are in CAPS.

### 6.0 Persistent UI
- **Top nav (glass pill):** left = "SpeakX · Founder's Office" wordmark; right = anchor links (Mandate, Zivon, GTM, Product, Operate, 90 Days) + theme toggle. Glass pill that shrinks/condenses on scroll. Active-section indicator slides between links (Motion layout animation).
- **Scroll progress:** a thin luminous progress line (top edge or right edge), accent-colored, tracking Lenis progress.
- **Reduced-motion + sound:** respect `prefers-reduced-motion`; no audio.

### 6.1 Hero
- **Eyebrow:** `FOUNDER'S OFFICE`
- **Title:** `Chief of Staff` (kinetic — letters rise/blur-in with variable-weight animation, slight 3D tilt)
- **Subtitle:** `Role & Responsibilities`
- **Meta row (glass chips):** `Jaya Todi` · `Reports to Founder` · `SpeakX`
- **Scroll cue:** subtle animated chevron / "Scroll to explore."
- **Motion:** title staggers in (chars), hero glass object assembles from dispersed shards into form, gradient backdrop blooms. Pointer parallax on object + title.

### 6.2 The Mandate
- **Eyebrow:** `THE MANDATE`
- **Body (1):** "As Chief of Staff in the Founder's Office, you are a force multiplier for the founder and the company. You will work across three high-leverage mandates in parallel — building the company's central intelligence on Zivon, partnering on international expansion (GTM), and owning two core growth levers in product (Referrals & Winback)."
- **Body (2):** "You are expected to operate with high ownership, move fast, and bring clarity where there is ambiguity. These are not advisory roles — you own outcomes end-to-end. You will work directly with the founder, with success measured against the objectives set together for each mandate."
- **Motion:** text reveals line-by-line (mask-up reveal) tied to scroll; the three mandate keywords (Zivon, GTM, Referrals & Winback) are highlighted in their accent colors and gently pulse, foreshadowing the hub.

### 6.3 Mandate Hub (interactive)
- **Eyebrow:** `THREE MANDATES · IN PARALLEL`
- Three floating glass objects with labels: **Central Intelligence on Zivon** (blue) · **GTM — International Expansion** (aqua) · **Product — Referrals & Winback** (violet).
- **Interaction:** hover lifts + glows + shows a one-line teaser; click flies camera to that mandate and scrolls to / opens its detail section. Keyboard accessible (tab + enter).
- **Motion:** objects drift on `<Float>`; on section enter they spread into a triad; a faint connecting light-arc links them (parallel mandates).

### 6.4 Mandate 1 · Central Intelligence on Zivon  *(accent: blue)*
- **Eyebrow:** `MANDATE 01`
- **Heading:** `Central Intelligence on Zivon`
- **Lead:** "Zivon is the platform; your job is to build the company's central intelligence on it — the single source of truth that answers, at any moment: what is happening across the company, who is doing what, and what needs the founder's attention?"
- **Intro line:** "You are responsible for building this central intelligence from the ground up on Zivon. Your ownership covers:"
- **Four feature cards (glass; icon + bold lead-in + body):**
  1. **Data aggregation.** "Bring together every meaningful data source — product, growth, revenue, and operations — into one unified intelligence layer. The founder should never have to chase numbers across tools."
  2. **Who's-doing-what tracking.** "Build clear visibility into team ownership and accountability — what each function and person is working on, and where things stand."
  3. **Product & feature intelligence.** "Track everything happening in product — launches, experiments, feature status, and outcomes — so the state of the product is always legible."
  4. **Insights & alerts.** "Go beyond dashboards. Surface insights, flag anomalies, and put the decisions that need the founder's attention at the top of the pile."
- **Success callout (highlighted glass strip, accent-bordered):** label `WHAT SUCCESS LOOKS LIKE` — "The central intelligence on Zivon becomes the founder's daily operating system — trusted, accurate, and the first place anyone looks to understand the state of the company."
- **Motion:** cards deal in with staggered depth (translateZ + fade), the Zivon glass object foregrounds, data-stream light motes flow into it (metaphor for aggregation).

### 6.5 Mandate 2 · GTM — International Expansion  *(accent: aqua)*
- **Eyebrow:** `MANDATE 02`
- **Heading:** `GTM — International Expansion`
- **Lead:** "International expansion is owned by Deepanshi. You work alongside her as a partner — bringing additional firepower to research and launch execution, not owning the mandate."
- **Two feature cards:**
  1. **Market identification.** "Partner with Deepanshi to research and assess the 2–3 international markets with the strongest opportunity for SpeakX — market size, competition, demand signals, localization needs, and go-to-market economics."
  2. **Launch support.** "Support the full launch of the SpeakX app in the selected 2–3 markets — across localization, positioning, acquisition, channel setup, and early growth — working closely with Deepanshi to drive execution."
- **Success callout:** `WHAT SUCCESS LOOKS LIKE` — "Working with Deepanshi, SpeakX is fully launched and live in 2–3 new international markets within the first 90 days, with a credible early-traction story and a repeatable playbook for the next markets."
- **Motion:** the aqua object becomes a slowly rotating glass globe/ring; faint arcs connect 2–3 glowing points (markets) across it; a small "partner" visual cue (two linked nodes) signals the collaboration with Deepanshi.

### 6.6 Mandate 3 · Product — Referrals & Winback  *(accent: violet)*
- **Eyebrow:** `MANDATE 03`
- **Heading:** `Product — Referrals & Winback`
- **Lead:** "You are the end-to-end owner of two of SpeakX's most important growth levers."
- **Two feature cards:**
  1. **Referrals.** "Own the strategy, design, and execution of the referral program — turning existing users into a growth engine. Define the mechanics, incentives, and experience, ship them with the product and eng teams, and iterate against measurable targets."
  2. **Winback.** "Own the program to bring churned users back — understanding why they left, designing the right re-engagement and offer strategy, and recovering a meaningful volume of lapsed users."
- **Success callout:** `WHAT SUCCESS LOOKS LIKE` — "Within 90 days, the referral program contributes 5% of revenue and the winback program contributes a further 5% — a combined 10% revenue increment that you own and report against."
- **Motion:** the violet object is interlocking glass loops (referral = outward, winback = return). The success callout features **animated count-up** rings: 5% + 5% → 10%, drawn as two arcs filling to a combined ring.

### 6.7 How You'll Operate
- **Eyebrow:** `HOW YOU'LL OPERATE`
- **Four principle cards (glass, equal grid):**
  1. **High ownership.** "You own outcomes, not tasks. When something is ambiguous, you bring a recommendation, not just a question."
  2. **Parallel execution.** "All three mandates run simultaneously. Prioritization and sequencing within them is yours to manage, in sync with the founder."
  3. **Direct line to the founder.** "You work closely with the founder, with objectives and priorities set together and reviewed on a regular cadence."
  4. **Bias to clarity and speed.** "The Founder's Office exists to create leverage. Your job is to make the company faster, sharper, and better-informed."
- **Motion:** cards tilt subtly to pointer (3D tilt, max ~6°), with a moving specular sheen across the glass; stagger-in on scroll.

### 6.8 First 90 Days — Targets
- **Eyebrow:** `FIRST 90 DAYS · TARGETS`
- **Three target blocks (large numerals + glass cards), each accent-coded:**
  1. **Zivon** — "Stand up a working version of the central intelligence — core data sources connected, who's-doing-what visible, and a daily/weekly intelligence view the founder actually uses."
  2. **GTM** — "Partner with Deepanshi to complete full launch of the SpeakX app in 2–3 international markets, live and in-market." *(animated numeral: 2–3 markets)*
  3. **Product** — "Build and ship the referral program (5% of revenue) and the winback program (5% of revenue) — a combined 10% revenue increment by day 90." *(animated count-up: 10%)*
- **Motion:** a horizontal/curved 90-day timeline; numerals count up on enter (`IntersectionObserver` + GSAP); each block's accent glass slides up with depth.

### 6.9 Close
- **Statement (centered, light):** "This document defines the scope and expectations of the role. Specific objectives, metrics, and timelines will be set and reviewed directly with the founder."
- **Footer (glass bar):** "SpeakX · Founder's Office · Confidential" + theme toggle + back-to-top (smooth Lenis scroll).
- **Motion:** scene calms — objects drift to rest, gradient settles, gentle fade.

---

## 7. Motion & animation specification

**Global motion principles:**
- **Easing:** default `cubic-bezier(0.22, 1, 0.36, 1)` (expo-out) for entrances; springs (Motion/`react-spring`) for interactive feedback. Avoid linear easing anywhere except continuous ambient loops.
- **Durations:** entrances 600–900ms; micro-interactions 150–300ms; camera flights 1.2–1.8s.
- **Stagger:** 60–90ms between sibling elements.
- **Scroll choreography:** Lenis drives scroll; GSAP ScrollTrigger pins/scrubs. Use `scrub: true` (or a small smoothing value) so 3D camera + panels are tied to scroll position, not time. Pin the canvas; scrub camera dolly between sections.
- **Frame budget:** keep main-thread work minimal; all heavy motion runs in GSAP ticker / R3F frame loop synced to Lenis (one RAF source of truth).

**Choreography map (scroll progress → scene):**
- 0–10%: hero object assembles, title kinetic-in.
- 10–25%: camera dollies back; mandate keywords highlight.
- 25–40%: hub triad spreads; objects clickable.
- 40–60%: camera moves to Zivon; cards deal in; data motes flow.
- 60–75%: pan to GTM globe; market arcs light.
- 75–90%: pan to Product loops; % rings count up.
- 90–100%: operate cards + 90-day targets; scene calms into close.

---

## 8. Micro-interaction catalog

Implement all of these:

1. **Glass tilt:** cards/objects tilt toward pointer (max 6–8°), with parallax sheen highlight; springs back on leave.
2. **Magnetic buttons/links:** nav links and CTAs subtly attract the cursor within a radius; label nudges toward pointer.
3. **Specular sweep:** a soft light streak sweeps across glass on hover/enter.
4. **Cursor:** custom cursor — a small soft glass dot that scales and shows a label ("Explore", "Open") over interactive objects; blends with reduced-motion fallback to native cursor.
5. **Hub object hover:** lift + glow + teaser panel fade; pointer-out settles with spring.
6. **Count-up numerals:** 90-day targets and % figures animate from 0 on first view (tabular-nums, no layout shift).
7. **Active-nav indicator:** sliding pill that follows the in-view section (Motion `layoutId`).
8. **Scroll progress line:** luminous, accent-colored, eases with Lenis.
9. **Theme toggle:** smooth cross-fade between Frosted Daylight and Deep Atmosphere, including HDRI/gradient/material tints; animate, don't snap.
10. **Text reveals:** headings/paragraphs mask-up and (for headings) variable-weight animate on enter.
11. **Idle ambient motion:** objects gently float/rotate; gradient drifts — so the page is never fully static.
12. **Link/page transitions:** if multiple routes added, use View Transitions API; otherwise in-page anchor scrolls are smooth via Lenis.

Every micro-interaction must have a **reduced-motion fallback** (instant or minimal fade) and be **keyboard/focus** reachable where interactive.

---

## 9. Component architecture

Suggested structure (**adapt as needed**):

```
/app
  layout.tsx                 # fonts, theme provider, Lenis provider
  page.tsx                   # assembles sections
/components
  /three
    Scene.tsx                # <Canvas> (WebGPU+fallback), Suspense, env
    Backdrop.tsx             # TSL animated mesh-gradient plane
    HeroObject.tsx           # central refractive glass centerpiece
    MandateObject.tsx        # reusable glass form (props: accent, variant)
    Particles.tsx            # sparse floating light/glass motes
    CameraRig.tsx            # scroll-driven camera (ScrollTrigger)
    Lighting.tsx             # lightformers / HDRI env
  /ui
    Nav.tsx                  # glass pill nav + active indicator
    ScrollProgress.tsx
    GlassPanel.tsx           # base glass surface (variants)
    FeatureCard.tsx          # icon + lead-in + body
    SuccessCallout.tsx       # accent-bordered success strip
    TargetBlock.tsx          # big numeral + count-up
    CustomCursor.tsx
    ThemeToggle.tsx
    KineticHeading.tsx       # char/word stagger + variable-weight
  /sections
    Hero.tsx  Mandate.tsx  Hub.tsx  Zivon.tsx  Gtm.tsx  Product.tsx
    Operate.tsx  Targets.tsx  Close.tsx
/lib
  lenis.ts                   # Lenis + GSAP ticker sync
  theme.ts                   # tokens (light/dark)
  motion.ts                  # shared easings/variants
  content.ts                 # all copy (from §6) as typed data
/public/fonts                # Geist + Inter variable woff2
/public/hdr                  # environment maps (KTX2)
```

- Centralize **all copy** in `lib/content.ts` (typed), sourced from §6 — no hard-coded strings in components.
- Single Lenis instance in a provider; sync GSAP `ticker` and R3F `useFrame` to it (one RAF).
- Lazy-load the 3D scene; render a lightweight static poster/skeleton first; hydrate canvas after.

---

## 10. Performance budget

- **Target:** 60fps desktop, ≥45fps mid-tier mobile. WebGPU where available, WebGL2 fallback automatic.
- **Initial load:** LCP < 2.5s; ship a static hero (text + poster) before canvas hydrates. Code-split the 3D bundle.
- **Assets:** Draco-compress geometry; KTX2/Basis textures; cap HDRI size; reuse materials/geometries; instance repeated objects.
- **Postprocessing:** keep the chain lean (bloom + AO + subtle DOF). Disable/lighten effects on low-power/mobile (detect via `navigator.gpu`, DPR, and a perf probe; degrade gracefully — fewer particles, simpler material, no DOF).
- **DPR clamp:** `dpr={[1, 2]}`. Pause RAF when tab hidden / canvas off-screen.
- **No layout shift:** self-hosted fonts via `next/font`; reserve space for numerals.

---

## 11. Accessibility

- **Reduced motion:** honor `prefers-reduced-motion: reduce` — disable scroll-scrub camera moves, parallax, kinetic type, and ambient loops; replace with simple fades. Provide a manual "reduce motion" toggle too.
- **Semantics:** real headings (`h1`–`h3`), landmarks, the page must be fully readable and navigable as a normal document with the canvas removed. The 3D is enhancement, not the content.
- **Keyboard:** all interactive hub objects and controls are focusable with visible focus rings and Enter/Space activation.
- **Contrast:** body text meets WCAG AA against its glass backing (test against the blurred backdrop; add a subtle solid scrim behind text if needed).
- **Color independence:** mandate identity is reinforced by label + icon, not color alone.
- **Screen readers:** decorative canvas is `aria-hidden`; provide a visually-hidden text version of the full document.

---

## 12. Responsive behavior

- **Desktop (≥1024px):** full 3D scene, hub interaction, pointer parallax, custom cursor.
- **Tablet:** reduce particle counts and DOF; keep core scene; hub tap-to-open.
- **Mobile (<768px):** stack content vertically; **simplify** the 3D to the hero object + gradient backdrop (or a static/poster fallback if perf-constrained); disable pointer parallax (use device-orientation lightly or none); native scroll momentum + Lenis where smooth; larger touch targets; nav collapses to a glass menu.
- Touch: replace hover micro-interactions with tap/press states.

---

## 13. Deliverables & acceptance criteria

**Deliverables:**
1. A deployable Next.js app (repo) implementing the full experience above.
2. README: stack, scripts, how to run/build/deploy (Vercel), how to edit copy (`lib/content.ts`), how to swap theme tokens.
3. Production build that passes lint/typecheck and deploys cleanly.

**Acceptance criteria (definition of done):**
- [ ] All nine sections present with the exact §6 copy.
- [ ] Spatial-glass aesthetic per §4 (translucent floating panels, depth, light) — **no cyber/neon** clichés.
- [ ] Hybrid model works: full scroll-journey **and** clickable mandate hub with camera flight.
- [ ] WebGPU renderer with automatic WebGL2 fallback; verified in Chrome + Safari.
- [ ] GSAP+Lenis scroll choreography is smooth (no jank), synced to one RAF.
- [ ] All §8 micro-interactions implemented with reduced-motion fallbacks.
- [ ] Three theme: light default + dark variant toggle, animated.
- [ ] 60fps desktop target; graceful mobile degradation; LCP < 2.5s.
- [ ] Fully accessible per §11 (keyboard, semantics, reduced-motion, hidden text version).
- [ ] Responsive per §12.

---

## 14. Suggested build phases

1. **Foundation:** Next.js + TS + Tailwind v4, fonts, theme tokens, Lenis provider + GSAP sync, content model.
2. **DOM layer first:** build all sections as accessible HTML with glass styling and scroll reveals (works with zero WebGL). This is the accessibility/perf baseline.
3. **Canvas layer:** add R3F scene, backdrop gradient, hero object, lighting; tie camera to scroll.
4. **Hub + mandate objects:** interactive triad, hover/click, camera flights.
5. **Motion polish:** kinetic type, count-ups, micro-interactions, custom cursor, theme cross-fade.
6. **Perf + a11y + responsive pass:** degrade gracefully, reduced-motion, mobile fallback, audits (Lighthouse, axe).
7. **Ship:** deploy to Vercel, write README.

---

## 15. References (current best-in-class, 2026)

- Three.js 2026 / WebGPU: utsubo.com/blog/threejs-2026-what-changed
- WebGPU + R3F: react-news.com/webgpu-in-react-why-r3f-v10-actually-matters
- R3F v9 migration: r3f.docs.pmnd.rs/tutorials/v9-migration-guide
- GSAP + Lenis (2026): tympanus.net/codrops (recent scroll-animation tutorials); lenis.dev; gsap.com
- Lenis: github.com/darkroomengineering/lenis
- Apple Liquid Glass (WWDC25): apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design; developer.apple.com/videos/play/wwdc2025/219
- 2026 UI/glassmorphism trends: blog.tubikstudio.com/ui-design-trends-2026; midrocket.com/en/guides/ui-design-trends-2026
- Fonts (Geist, Inter, Aeonik, Satoshi): creativeboom.com/resources/top-50-fonts-in-2026

*End of spec.*
