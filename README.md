<div align="center">

# CREMA

### The Art of Coffee — Haute Roastery & Sensory Atelier

*Every drop tells a story.*

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-20232A?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-0F172A?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=flat-square&logo=greensock&logoColor=black)](https://gsap.com/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)](https://www.netlify.com/)

</div>

---

## 1. Project Overview & Business Vision

**CREMA** is an ultra-premium, cinematic digital coffee experience built as a single-page immersive web platform. It presents coffee not as a commodity, but as a sensory craft — guiding visitors through the journey from high-altitude bean to the final golden crema.

The platform's positioning, as defined in the project brand identity, is **ultra-premium artisanal coffee culture, sensory exploration, and interactive storytelling**.

> *"Coffee is not just a drink. It's an experience. From the first roasted bean to the final drop of crema. Discover the art behind every cup."*

### Value Proposition (product-led)
- **Immersive brand storytelling:** a scroll-driven, editorial narrative that communicates craft, origin, and precision instead of generic e-commerce layouts.
- **Sensory product education:** each coffee and each production stage is explained with real parameters (temperature, pressure, ratio, dose, time, origin) sourced from structured product data.
- **Premium digital presence:** a luxury visual identity (dark espresso palette, warm crema highlights, macro imagery, motion) designed to build trust and desire for an artisanal coffee brand.

### Target Audience
- Specialty coffee enthusiasts and curious learners who value origin, process, and craft.
- Premium café/roastery customers seeking a refined brand experience.
- Partners, collaborators, and recruiters evaluating product design, frontend craft, and brand execution.

### Business Model (as reflected in the current platform)
The current codebase is a **premium brand experience & product showcase** (no checkout/cart backend). It presents a curated catalog of 12 coffee creations with demo prices in **TND**, origin micro-lots, preparation parameters, and a "Sensory Circle" newsletter signup UI in the footer. It is suited for brand positioning, menu discovery, and lead/interest capture foundations.

---

## 2. Platform Snapshot

Real screenshots captured from the running CREMA application (`next start`, local production build).

| Hero — Cinematic Landing | The Story — Scroll Narrative |
|---|---|
| ![CREMA hero section](docs/screenshots/01-hero.png) | ![CREMA storytelling section](docs/screenshots/02-storytelling.png) |

| The Roastery Archive — Coffee Collection | Coffee Detail Modal |
|---|---|
| ![CREMA coffee collection](docs/screenshots/03-collection.png) | ![CREMA coffee detail modal](docs/screenshots/04-coffee-modal.png) |

| The Sensory Acclaim | The Science of Artisanal Extraction |
|---|---|
| ![CREMA sensory acclaim](docs/screenshots/05-sensory-acclaim.png) | ![CREMA craftsmanship section](docs/screenshots/06-craftsmanship.png) |

<details>
<summary><strong>Mobile view (390px)</strong></summary>

| Mobile Hero | Mobile Collection |
|---|---|
| ![CREMA mobile hero](docs/screenshots/08-mobile-hero.png) | ![CREMA mobile collection](docs/screenshots/09-mobile-collection.png) |

</details>

> Full-page capture: [`docs/screenshots/07-full-page.png`](docs/screenshots/07-full-page.png)

---

## 3. Key Features & Functionalities

| Area | What the platform actually does |
|---|---|
| **Cinematic Hero** | Full-screen editorial hero with macro crema imagery, brand CTAs ("Experience The Magic" / "Taste The Creations"), smooth-scroll navigation, and an atmospheric steam/particle canvas (`SteamParticlesCanvas`). |
| **Cinematic Intro** | A branded entry intro (`CinematicIntro`) with reduced-motion bypass (`prefers-reduced-motion` respected via an early document script). |
| **6-Scene Coffee Journey** | Scroll-driven storytelling section (`FloatingBeansScene` / scene components) covering Beans, Grinding, Extraction, Milk, Latte Art, and The Perfect Cup — each with sensory notes and technical parameters (elevation, micron size, 9-bar extraction, 62°C milk, etc.). |
| **Roastery Archive (12 coffees)** | Interactive catalog of 12 curated drinks (Espresso, Doppio, Americano, Cappuccino, Caffè Latte, Flat White, Macchiato, Cortado, Mocha, Iced Caffè Latte, Slow-Drip Cold Brew, Affogato al Caffè) with category filtering (All / Espresso-based / Milk-based / Iced / Specialty). |
| **Coffee Detail Modal** | Per-drink detail view with image, price (TND), prep time, caffeine, temperature, ratio, flavor notes, ingredients, composition, origin recommendation, and step-by-step preparation parameters. |
| **The Sensory Acclaim** | Auto-rolling (7s) 3-connoisseur carousel with pause-on-hover, previous/next controls, keyboard navigation (Arrow keys), and active-card highlighting. |
| **Craftsmanship / Heritage** | "The Science of Artisanal Extraction" section with three pillars (precision roasting curves, volcanic soil terroirs, crema emulsion standard) and real parameter callouts (208.5°C, 1,850m+, 9.2 Bar). |
| **Premium UI/UX layer** | Custom cursor, film grain overlay, smooth scrolling (Lenis), magnetic/hover micro-interactions, Framer Motion transitions, GSAP/ScrollTrigger-ready motion foundation. |
| **Audio ambiance** | Ambient sound component (`SoundAmbiance`) integrated in the UI layer. |
| **Footer / Brand details** | Atelier hours, origin micro-lots, "Sensory Circle" email capture UI (local client-side validation/state), back-to-top control, brand signature. |
| **SEO & metadata** | App Router metadata, Open Graph/Twitter cards, canonical URL, `robots.ts`, `sitemap.ts`, `manifest.ts`, JSON-LD structured data (WebSite, Organization, ItemList, Product/aggregate rating) in the root layout. |
| **Accessibility & performance** | Semantic landmarks, skip-to-content link, keyboard-operable controls, `focus-visible` styling, reduced-motion handling, optimized `next/image` AVIF/WebP delivery, static prerendering. |

---

## 4. Technology Stack

<div align="center">

### Core

[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js_20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

### Styling & UI

[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?style=for-the-badge&logo=postcss&logoColor=white)](https://postcss.org/)
[![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=for-the-badge&logo=lucide&logoColor=white)](https://lucide.dev/)
[![Google Fonts](https://img.shields.io/badge/next%2Ffont-Google_Fonts-4285F4?style=for-the-badge&logo=googlefonts&logoColor=white)](https://fonts.google.com/)

### Motion & Experience

[![GSAP](https://img.shields.io/badge/GSAP_3-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Lenis](https://img.shields.io/badge/Lenis_Smooth_Scroll-1A1A1A?style=for-the-badge&logo=scrollreveal&logoColor=white)](https://lenis.darkroom.engineering/)

### Deployment & Tooling

[![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)
[![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)

</div>

<br/>

| Layer | Technology | Details (from codebase) |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | `next@^14.2.15`, static prerendered routes, metadata/robots/sitemap/manifest routes |
| **Language** | TypeScript (strict) | `strict: true`, domain models in `src/types/coffee.ts` |
| **UI** | React 18 | Client/server component boundaries (`'use client'` for interactive/motion components) |
| **Styling** | Tailwind CSS 3.4 + PostCSS + Autoprefixer | CREMA design tokens in `tailwind.config.ts` / `globals.css` |
| **Motion** | GSAP 3 + Framer Motion + Lenis | Scroll/motion foundation, smooth scrolling, transitions and micro-interactions |
| **Icons** | Lucide React | Consistent icon system across UI |
| **Fonts** | `next/font/google` | Cormorant Garamond, Inter, JetBrains Mono |
| **Images** | `next/image` | AVIF/WebP, responsive `sizes`, Unsplash remote pattern configured |
| **Deployment** | Netlify | `netlify.toml` with build command and Node 20 pin; Next.js auto-detection |

---

## 5. System Architecture (Concise)

```text
Browser
  └─ Next.js 14 App Router (statically prerendered routes)
       ├─ src/app/layout.tsx        → fonts, metadata/SEO/JSON-LD, global providers, shell
       ├─ src/app/page.tsx          → single-page composition (Hero → Story → Collection → Sensory Acclaim → Craftsmanship)
       ├─ src/components/*          → feature/UI components (client components for interaction/motion)
       ├─ src/data/coffeeCatalog.ts → structured content/data (12 coffees, 6 story scenes)
       ├─ src/types/coffee.ts       → strict TypeScript domain models
       └─ public/                   → images, textures, icons (served as static assets)

Build: `next build` → optimized static output / Next runtime-compatible deployment
Hosting: Netlify (Next.js auto-detection / runtime)
```

**Design choice:** content is separated from presentation (catalog & story data in `src/data/`, types in `src/types/`), keeping the UI components focused and maintainable.

---

## 6. Project Structure

```text
CREMA/
├── docs/
│   └── screenshots/                 # Real captured platform screenshots
├── public/
│   ├── images/
│   │   ├── coffees/                 # 12 product images
│   │   ├── critics/                 # Connoisseur portraits
│   │   └── scenes/                  # Hero/story/craft imagery
│   ├── textures/                    # Grain/texture assets
│   ├── favicon.ico
│   └── icon.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx               # Root layout, metadata, JSON-LD, providers
│   │   ├── page.tsx                 # Home page composition
│   │   ├── globals.css              # Global styles/tokens
│   │   ├── manifest.ts              # Web app manifest
│   │   ├── robots.ts                # Robots directive
│   │   └── sitemap.ts               # Sitemap
│   ├── components/
│   │   ├── common/                  # Intro, cursor, grain, smooth scroll, ambiance, guards
│   │   ├── hero/                    # Hero + steam/particles canvas
│   │   ├── storytelling/            # 6-scene coffee journey
│   │   ├── collection/              # Catalog grid, cards, detail modal
│   │   ├── preparation/             # "Sensory Acclaim" (BrewLab) carousel
│   │   ├── craftsmanship/           # Heritage/science pillars
│   │   └── layout/                  # Navbar, Footer
│   ├── data/
│   │   └── coffeeCatalog.ts         # Coffee catalog + story scene data
│   └── types/
│       └── coffee.ts                # Domain types
├── netlify.toml                     # Netlify build config (Node 20 pinned)
├── next.config.mjs                  # Next.js config (images, headers)
├── tailwind.config.ts               # Tailwind/design tokens
├── tsconfig.json                    # TypeScript strict config
└── package.json
```

---

## 7. Installation & Local Setup

### Prerequisites
- **Node.js** >= 18.17 (Node 20 recommended; Netlify pinned to Node 20)
- **npm** (lockfile: `package-lock.json`)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/Nourhenebenothmen22/CREAMA.git
cd CREAMA

# 2. Install dependencies
npm install

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 8. Environment Variables Configuration (`.env.example`)

The current application **does not require any environment variables** (no `process.env` / `NEXT_PUBLIC_*` usage in source).

For future integrations (analytics, newsletter backend, CMS, etc.), use a local `.env.local` file (already ignored by `.gitignore`) and document new variables in a `.env.example`:

```bash
# .env.example (template for future use — none required today)
# NEXT_PUBLIC_SITE_URL=https://crema.coffee
```

> Never commit `.env` files or secrets.

---

## 9. Running & Deployment Instructions

### Available scripts

```bash
npm run dev     # Start local development server
npm run build   # Create production build
npm run start   # Run production server locally
npm run lint    # Next.js lint command (requires ESLint setup if configured)
```

### Production build (local)

```bash
npm run build
npm run start
```

### Netlify deployment

The repo includes a minimal [`netlify.toml`](netlify.toml):

```toml
[build]
  command = "npm run build"

[build.environment]
  NODE_VERSION = "20"
```

**Recommended (Git integration):**
1. Push the repository to GitHub.
2. In Netlify: **Add new site → Import an existing project** → select the repo.
3. Confirm build command `npm run build` (auto-detected). Leave publish/runtime to Netlify's Next.js auto-detection.
4. No environment variables are required.
5. Deploy and verify `/`, `robots.txt`, `sitemap.xml`, and `manifest.webmanifest`.

> Note: `metadataBase`, canonical, Open Graph, sitemap, and robots URLs are currently set to `https://crema.coffee`. Update them if the production domain differs.

---

## 10. Future Roadmap

The following are **practical next steps** that fit the current architecture (not commitments):
- **Real newsletter integration:** connect the existing "Sensory Circle" form to a validated backend/email provider (double opt-in, server-side validation).
- **Dedicated product pages / deep links:** route-level pages per coffee (`/coffee/[id]`) for shareable product URLs and richer SEO.
- **CMS/data layer:** move catalog/story content to a CMS or structured content source for non-developer updates.
- **E-commerce / ordering (if desired):** cart, checkout, and payment integration (would require backend and security review).
- **Analytics & conversion measurement:** privacy-conscious analytics and event tracking for CTA/filter/modal engagement.
- **Internationalization:** multi-language support (FR/EN/AR) for broader market reach.
- **Automated quality gates:** add CI for build/type checks and visual/a11y regression tests.

---

## Author

**Nourhene Ben Othmen** — Creator & Developer of CREMA.

---

<div align="center">

*Crafted with Passion. Served with Perfection.*

</div>
