# FLUIDCAR website

Website for **FLUIDCAR** (Fast Liquid-neUral Intelligent Driver for CARs), an EIC Pre-Accelerator
project (Grant Agreement 101297156, 1 Aug 2026 – 31 Jul 2028, lead beneficiary AdaGuzey).

Milestone 1 is the English homepage only. Nothing here is deployed.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS 4 ·
Three.js + React Three Fiber + drei · GSAP (ScrollTrigger, SplitText) · zod

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production preview:

```bash
npm run build
npm run start        # http://localhost:3000
```

Checks:

```bash
npm run lint
npm run typecheck
npm run format:check
BASE_URL=http://localhost:3000 npm test   # smoke test against a running server (needs Playwright + Chromium)
```

## Project structure

```
src/
├─ app/                       layout, global styles/tokens, homepage route
├─ components/
│  ├─ layout/                 header, footer, EU acknowledgement placeholder, wordmark
│  ├─ sections/home/          one folder/file per homepage section
│  └─ ui/                     Container, Eyebrow, SectionHeading, ButtonLink, PendingNote, Reveal
├─ three/                     3D hero (client-only, lazy-loaded)
│  ├─ vehicle/                procedural vehicle body, contour lines, neural graph + simulation
│  └─ scene/                  camera rig, road/perception shader, ground shadow
├─ animation/gsap.ts          GSAP plugin registration and shared media queries
├─ content/                   CMS-agnostic content schema (zod) + English content
├─ lib/cms/                   content adapters: local (active) and WordPress (prepared, inactive)
├─ i18n/config.ts             locale list (English only for now)
└─ hooks/                     reduced-motion and in-view hooks
scripts/smoke.mjs             Playwright smoke test
```

## Content and WordPress

Components never import content directly. They receive typed data from `src/lib/cms`, which
picks an adapter with `CMS_SOURCE` (see `.env.example`):

- `local` (default): `src/content/en/home.ts`, validated against `src/content/schema.ts`.
- `wordpress`: `src/lib/cms/wordpress.ts` reads the WP REST API (news via `/wp/v2/posts`,
  homepage via ACF fields, still to be mapped). Every response is validated with zod. Not
  active yet. Requires `WORDPRESS_API_URL`; public reads need no credentials.

## Languages

English only in this phase. Every content call already takes a `locale`; to add a language, extend
`src/i18n/config.ts`, add content (or serve it from WordPress), and move the route under
`app/[locale]/`. The list of additional languages is still to be confirmed.

## Content rules (from the FLUIDCAR brand guidelines)

- Shadow mode only: the human driver is always in control; the model never controls the vehicle.
- No claims of production autonomy or regulatory approval, no invented results, milestones,
  partners, team members or specifications.
- Shadow-mode chart data is synthetic and labelled as illustrative.
- Anything not yet approved is rendered with the `PendingNote` placeholder (`data-placeholder`).

## Placeholders awaiting approved assets

- Official logo (a typeset wordmark is used) and favicon
- Brand colours and typefaces (neutral tokens in `src/app/globals.css`; Geist as a stand-in)
- EU emblem and official funding acknowledgement/disclaimer
- Intermediate milestones, news, contact channel, legal pages (imprint, privacy, cookies)
- Final reviewed homepage copy (current copy is a draft written from the brand brief)
