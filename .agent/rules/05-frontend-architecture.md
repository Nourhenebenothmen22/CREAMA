# 05 — Frontend Architecture

## Stack Specifications
- **Framework**: Next.js 14+ (App Router, Server & Client Components).
- **Language**: TypeScript (`strict: true`, no `any`).
- **Styling**: Tailwind CSS configured with custom brand color tokens, typography, and utility classes.
- **Motion & Interaction**: GSAP 3 + ScrollTrigger, Lenis for inertia smooth scrolling, Framer Motion for micro-state transitions.
- **Graphics & 3D / Shaders**: React Three Fiber / Three.js / HTML5 2D Canvas for atmospheric particle simulation, steam, and interactive bean physics.

## Architecture & Directory Conventions
```
src/
├── app/
│   ├── layout.tsx         # Root layout, fonts, metadata, smooth scroll provider
│   ├── page.tsx           # Assembled page experience
│   └── globals.css        # Tailored design tokens and base styles
├── components/
│   ├── common/            # Custom cursor, noise grain, buttons, badges
│   ├── hero/              # Full-screen cinematic hero with steam & particle canvas
│   ├── storytelling/      # ScrollTrigger 6-scene coffee creation journey
│   │   ├── StoryContainer.tsx
│   │   ├── SceneBeans.tsx
│   │   ├── SceneGrinding.tsx
│   │   ├── SceneExtraction.tsx
│   │   ├── SceneMilk.tsx
│   │   ├── SceneLatteArt.tsx
│   │   └── ScenePerfectCup.tsx
│   ├── collection/        # Interactive 12-item catalog, filter pills, modal detail view
│   ├── preparation/       # Interactive brewing timeline and ratio breakdown
│   ├── craftsmanship/     # Roasting curve, terroir origin, bean anatomy
│   └── layout/            # Navbar, footer, audio toggle, chapter indicator
├── data/
│   └── coffeeCatalog.ts   # Centralized coffee data, prices (TND), ratios, steps
├── hooks/
│   ├── useSmoothScroll.ts
│   └── usePrefersReducedMotion.ts
└── types/
    └── coffee.ts          # Strongly typed coffee item, step, category definitions
```

## Content & Code Separation
- **No hardcoded content in presentation components**:
  - All drink names, descriptions, ingredients, preparation steps, ratios, caffeine content, and prices must reside in `src/data/coffeeCatalog.ts`.
  - All scene text and stage descriptions must be declared in structured data constants.
- **Client vs. Server Boundaries**:
  - Keep root layout and static text server-rendered where feasible for SEO and initial load.
  - Mark animated, interactive, and canvas components as `'use client'`.
