# SORA Platforms, Inc. — Website

A production-quality, cinematic 3D marketing site for SORA Platforms, Inc., the
operating infrastructure for modern beverage commerce across three companies:
**Perfect Pour** (autonomous dispensing), **Pour AI & ARIA** (intelligence), and
**easySIP** (consumer delivery).

Built with Next.js (App Router), TypeScript, Tailwind CSS, React Three Fiber,
GSAP, Framer Motion, and Lenis smooth scrolling.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

### Scripts

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Local development server         |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | ESLint (next/core-web-vitals)    |
| `npm run typecheck` | Strict TypeScript type checking  |

Requires Node.js 18.18+ (Node 20 LTS recommended).

---

## Deployment

The project is a standard Next.js app and deploys to any Next-compatible host.

**Vercel (recommended)**

1. Push the repository to your Git provider.
2. Import the project in Vercel — framework preset is auto-detected.
3. Set `site.url` in `config/site.ts` to your production domain (used for
   canonical URLs, Open Graph, sitemap, and robots).
4. Deploy.

**Self-hosted**

```bash
npm run build
npm run start   # defaults to port 3000
```

---

## Architecture

```
app/
  layout.tsx        Root layout, fonts, metadata, JSON-LD
  page.tsx          Section composition
  globals.css       Design tokens + base styles
  robots.ts         robots.txt
  sitemap.ts        sitemap.xml

components/
  Providers.tsx     Client shell (scroll state, smooth scroll, nav, 3D canvas)
  navigation/       Sticky navbar + accessible mobile drawer
  sections/         One component per site section (Hero … Footer)
  three/            Shared 3D scene system (see below)
  motion/           Smooth scroll + scroll-progress store
  ui/               Section, Button, Reveal, CountUp primitives
  accessibility/    Reduced-motion hook, skip link

config/             Typed, central content (edit copy here — not in components)
  site, navigation, companies, metrics, roadmap, team, investor

lib/                motion.ts, three.ts, utils.ts

public/             models/ textures/ images/ icons/
```

### Content configuration

**All editable copy lives in `config/`.** Nothing is hard-coded in components.
Update navigation, hero messaging, company descriptions, market metrics,
capabilities, venue categories, revenue streams, roadmap, team, investor CTA,
footer, and legal disclaimers there.

- Houston origin is shown in the footer **only** when
  `site.origin.confirmed === true`.
- Roadmap statuses live in `config/roadmap.ts` (`planned | in-progress | complete`).
- Team entries are placeholders — do not add unverified credentials.

---

## 3D scene system

A **single shared `<Canvas>`** (`components/three/`) renders one continuous
abstract composition behind every section: translucent architectural layers and
a cobalt pathway representing one connected operating system.

Key design points, mapped to the brief:

- **Scroll-driven states** — `SceneContent.tsx` reads a scroll-progress ref and
  drives the narrative: connected → fragmented → three-layer ecosystem →
  resolved. See the header comment there for the progress → state mapping.
- **On-demand frameloop** — `frameloop="demand"`; frames render only while
  scrolling or moving the pointer (`FrameDriver`). No continuous idle rendering.
- **Controlled DPR** — clamped to `[1, 1.75]` (`lib/three.ts`).
- **Reusable materials** — a small shared material set, created once.
- **Lazy-loaded** — the 3D bundle is a `dynamic()` import, `ssr: false`, with a
  Suspense/loading fallback.
- **Reduced motion** — disables camera/pointer motion and smooth scroll; the
  scene renders as the static `SceneFallback`.
- **Non-WebGL fallback** — `useWebGLSupport` detects WebGL; the static
  `SceneFallback` (CSS/SVG layered composition) is shown when unavailable.
- **Mobile simplification** — `useIsMobileScene` reduces panel/geometry counts.

Interface-level motion uses Framer Motion (`Reveal`, `CountUp`) and honours
reduced motion. GSAP + ScrollTrigger are included in the dependency set for
teams extending the cinematic sequencing further.

---

## Accessibility (WCAG 2.2 AA target)

- Semantic landmarks (`header`, `main`, `nav`, `section`, `footer`) and a
  logical heading hierarchy.
- Skip-to-content link; keyboard-navigable nav and mobile drawer with
  `aria-expanded` / `aria-controls`.
- Visible focus states via `:focus-visible`.
- The 3D canvas is `aria-hidden`; every section conveys its meaning in text.
- Reduced-motion support across CSS, smooth scroll, count-ups, and 3D.
- Status and roadmap states are labelled in text, never colour alone.

---

## Performance notes

- 3D bundle dynamically imported and split from static content.
- On-demand rendering avoids idle GPU/CPU cost.
- DPR clamped; geometry counts reduced on mobile.
- `next/font` self-hosts fonts (no layout shift, no external requests).
- No heavy post-processing or large particle systems by default.
- Fixed-position canvas avoids layout thrash; sections are largely static HTML.

To push Lighthouse ≥ 90 on production builds: run `npm run build`, serve with
`npm run start`, and audit the production output (dev mode is not representative).
Replace placeholder SVG/CSS art with optimised assets as they become available.

---

## Asset replacement guide

Placeholders are used where source files are missing. To replace them:

| Placeholder                                   | Location                                  | Replace with                                    |
| --------------------------------------------- | ----------------------------------------- | ----------------------------------------------- |
| Open Graph cover (`og-cover.svg`)             | `public/images/`                          | 1200×630 branded image (update `layout.tsx`)    |
| Perfect Pour hardware render                  | `components/sections/PerfectPour.tsx`     | A `.glb` model in the 3D scene, or product photo|
| easySIP phone UI                              | `components/sections/EasySip.tsx`         | Real app screenshots via `next/image`           |
| Venue image panels                            | `components/sections/Where.tsx`           | Licensed venue photography via `next/image`     |
| Team avatars                                  | `components/sections/Team.tsx`            | Verified headshots via `next/image`             |
| 3D models / textures                          | `public/models/`, `public/textures/`      | Draco `.glb` + `.ktx2`/`.webp` textures         |

When adding real 3D models, load them with `useGLTF` from `@react-three/drei`
inside a Suspense boundary and keep them behind the `dynamic()` import.

---

## Notes on claims

Metrics, dashboards, and roadmap statuses are illustrative unless explicitly
labelled verified. The site avoids invented company claims, unverified
fundraising terms, and fictional deployments. Compliance workflows are stated as
subject to venue, regulatory, insurance, and legal approval.
