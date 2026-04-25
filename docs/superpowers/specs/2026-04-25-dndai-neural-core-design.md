---
name: d&d.ai — Neural Core Design Spec
date: 2026-04-25
status: approved (auto-mode execution)
---

# d&d.ai — Neural Core Website Design

## Positioning Summary

**Brand:** d&d.ai
**Category:** The AI-native Operating System for your business.
**One-liner:** Ένα σύστημα. Άπειροι AI agents. Συνδέεται με ό,τι ήδη έχεις — μέχρι να μην το χρειάζεσαι πια.

**Audience:** CEO/Owner (vision + ROI) + IT Director/CTO (architecture, security, integrations). Futuristic tone targets early adopters.

**Stage:** Pre-launch. No production product yet. Site is **manifesto + design-partner pitch**, not a sales page. Visual proof = AI-generated videos (Sora/Veo/Runway), not screenshots.

**Antagonist:** Symptoms of the old world (5 disconnected systems, slow reports, data silos). Never named brands. Entersoft/Softone/SAP shown as **partners we integrate with** — never as enemies.

**CTA:** "Apply to be a design partner" + "Book a strategic 30' conversation". Never "Sign up" / "Buy".

---

## Design Configuration (award-design dials)

- **DESIGN_VARIANCE = 10** — Avant-garde. Awwwards SOTD target.
- **MOTION_INTENSITY = 9** — Full GSAP + ScrollTrigger + Three.js + Lenis.
- **CONVERSION_FOCUS = 5** — Vision-first; conversion = qualified design-partner applications, not volume.

## Anti-Slop Compliance

**Banned (will NOT appear):**
- Inter, Roboto, Space Grotesk, Poppins, system stacks
- Purple-to-blue gradient (the AI cliché)
- Pure black `#000`
- Centered hero with H1 + subtitle + 2 buttons
- 3-column feature cards with identical padding
- Stock photos
- Generic headlines ("Build the future", "All-in-one platform")

**Required:**
- Distinctive typography pairing
- Strict 60/30/10 color hierarchy
- Asymmetric hero
- At least 1 grid-breaking element per section
- Atmospheric depth (mesh gradients, blur, shaders)
- Tinted shadows (no pure gray)
- `prefers-reduced-motion` honored

## Typography

| Role | Font | Source |
|---|---|---|
| Display (hero, section H1) | **Editorial New** (Italic for drama) | Pangram Pangram (free) |
| Body / UI | **Satoshi** (Variable) | Fontshare (free) |
| Mono / data / agents / terminal | **JetBrains Mono** | Open source |

Weight contrast: Editorial New 200 vs 800. Size ratio 5x+ between display and body.

## Color System (60/30/10)

```
--space-void:       #06070D   /* 60% — deep space midnight, blue-tinted */
--space-deep:       #0B0E1A   /* surfaces, cards */
--space-elevated:   #131726   /* hover, raised */

--plasma-mint:      #5EEAD4   /* 30% — primary glow, links, key accents */
--plasma-mint-dim:  #2DD4BF   /* secondary state */

--magenta-hot:      #FF3D7F   /* 10% — CTAs, urgent, accent contrast */
--magenta-deep:     #BE185D   /* hover */

--violet-glow:      #7C3AED   /* atmospheric only — never as text/CTA */
--amber-warn:       #FFB627   /* status indicators only */

--text-primary:     #F4F4F8
--text-muted:       #8A8FA8
--text-subtle:      #4A4F66
```

CTA contrast: `--magenta-hot` on `--space-void` = 8.4:1 ✅

## Tech Stack

| Layer | Library | Notes |
|---|---|---|
| Framework | Next.js 16 + React 19 | already in repo |
| Styling | Tailwind v4 + CSS variables | already in repo |
| Smooth scroll | **Lenis** | new install |
| Heavy animation | **GSAP + ScrollTrigger** | new install (commercial-OK license needed if monetized) |
| 3D | **Three.js + @react-three/fiber + @react-three/drei** | new install |
| Shaders | Inline GLSL via `shaderMaterial` from drei | — |
| Micro-interactions | framer-motion | keep |
| Fonts | next/font/local for Editorial New + Satoshi; google for JetBrains Mono | — |

## Site Architecture

| # | Section | Purpose | Motion |
|---|---|---|---|
| 0 | **BootSequence** | Loading screen as terminal boot — "INITIALIZING d&d.ai" | Type-on text, neural core builds in 3D |
| 1 | **Hero** | Vision statement | Asymmetric. 3D Neural Core right (R3F). Editorial italic headline left. Stats anchored bottom-left. |
| 2 | **ManifestoMarquee** | Punchy statements scroll | Infinite horizontal marquee, two rows opposite directions, hot magenta accents |
| 3 | **ThePain** | Pain-first symptoms | Pinned ScrollTrigger. 4 pains, one at a time. Split-screen with abstract WebGL visuals. |
| 4 | **WhatIsIt** | Manifesto / vision | AI-video background (placeholder `<video>` tag). Editorial italic copy overlay. |
| 5 | **TheCore** | Architecture explanation | Pinned 3D scene. Scroll rotates camera around the Neural Core. Modules light up sequentially. |
| 6 | **Modules** | 6 AI agents as cards | Bento grid (asymmetric). Hover = AI-video preview plays. JetBrains Mono for agent names. |
| 7 | **Connectors** | Integration ecosystem | Logo strip with subtle connector lines drawn to a central dot |
| 8 | **TheFuture** | Manifesto closer | Full-bleed type. "In 2030, businesses won't have software. They'll have intelligence." |
| 9 | **DesignPartner** | CTA + form | Application form (3 questions). Magenta CTA. Mono labels. |
| 10 | **Footer** | System-status aesthetic | Mono. Live "system status" indicators. Minimal. |

## The Neural Core (centerpiece component)

A 3D animated icosahedron / sphere built with React Three Fiber:
- Wireframe geometry with custom GLSL distortion shader
- Particle field orbiting (instanced mesh, ~2000 points)
- Color: plasma-mint emissive + violet-glow rim light
- Reacts to scroll progress (rotation speed, distortion amplitude, camera zoom)
- Reacts to mouse position (subtle parallax tilt)
- Replaces the current `Hero` particles + grid

## Modules (the 6 agents shown)

1. **Sales Agent** — quotes, follow-ups, lead scoring
2. **Operations Agent** — inventory, replenishment, order routing
3. **Finance Agent** — cash flow, invoicing, collections
4. **Insights Agent** — conversational BI ("ask your business")
5. **Workflow Agent** — no-code automation across systems
6. **Compliance Agent** — audit trails, anomaly detection

Each card = name (mono) + 1-line promise (Editorial italic) + AI-video placeholder (16:9 with poster frame).

## Performance Budget

- LCP < 2.5s
- 60fps target on mid-range laptop
- Three.js scene capped at 60fps with frame limiter
- Lazy-mount 3D + heavy scenes below the fold
- Respect `prefers-reduced-motion`: disable Lenis, freeze 3D rotation, skip ScrollTriggers

## Out of Scope (this iteration)

- Multi-language switcher (site is GR-first; copy mostly Greek with English headlines)
- Auth / dashboard / actual product UI
- Backend for the design-partner form (placeholder `mailto:` or simple endpoint TBD)
- Blog / case studies (no real cases yet)
- Analytics dashboard (Vercel Analytics already wired)

## Files to Replace / Create

**Replace:**
- `app/page.tsx` — new section composition
- `app/layout.tsx` — new fonts, lenis provider
- `app/globals.css` — new color tokens, font definitions
- `components/loading-screen.tsx` → boot-sequence
- `components/hero.tsx` → asymmetric + 3D core
- `components/about.tsx` → ThePain (pain-first)
- `components/services.tsx` → Modules (bento)
- `components/case-studies.tsx` → DELETE (no real cases)
- `components/tech-stack.tsx` → Connectors
- `components/process-timeline.tsx` → TheCore (3D pinned)
- `components/testimonials.tsx` → DELETE (no testimonials)
- `components/cta-section.tsx` → DesignPartner
- `components/marquee-strip.tsx` → ManifestoMarquee
- `components/footer.tsx` → SystemStatus footer
- `components/navigation.tsx` → updated to new section IDs

**Create:**
- `components/neural-core.tsx` — R3F component
- `components/what-is-it.tsx` — manifesto with video bg
- `components/the-future.tsx` — closer manifesto
- `components/lenis-provider.tsx` — smooth scroll provider
- `lib/copy.ts` — centralized copy (GR + EN headlines)
