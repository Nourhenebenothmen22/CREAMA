# 02 — Design System & Tokens

## Color Palette Tokens
All components and styles MUST strictly adhere to the following color palette. Do not introduce neon, synthetic blues, pure saturated primaries, or unrelated hues.

```css
:root {
  --espresso: #250F0C;        /* Dominant deep base, darkness, rich roast */
  --chocolate: #491C12;       /* Secondary base, deep container surfaces */
  --roasted-coffee: #662C18;  /* Elevated surface, card borders, subtle accents */
  --coffee-brown: #914B25;    /* Mid-tone brown, active states, outlines */
  --burnt-caramel: #B16E3B;   /* Warm mid-tone, highlight borders, badge fills */
  --golden-caramel: #CC975E;  /* Primary accent, interactive highlights, CTA gradient */
  --warm-crema: #DFBB87;      /* Primary text highlight, delicate headlines, crema swirl */
  --milk-foam: #EEDDB7;       /* Primary text high-contrast, pure steam, clean labels */
}
```

### Gradients
- **Crema Flow**: `linear-gradient(135deg, #250F0C 0%, #491C12 40%, #914B25 80%, #CC975E 100%)`
- **Espresso Horizon**: `linear-gradient(180deg, rgba(37, 15, 12, 0.95) 0%, rgba(37, 15, 12, 0.6) 50%, rgba(37, 15, 12, 1) 100%)`
- **Golden Glow**: `radial-gradient(circle at 50% 50%, rgba(204, 151, 94, 0.15) 0%, rgba(37, 15, 12, 0) 70%)`
- **Amber Rim**: `linear-gradient(90deg, #B16E3B, #CC975E, #DFBB87)`

## Typography
- **Editorial Headlines**: `Cormorant Garamond` (weights: 400, 600, 700 italic/roman) and `Playfair Display` (weights: 600, 700). High contrast, elegant tracking, regal presence.
- **Interface & Body Text**: `Inter` or `Manrope` (weights: 300, 400, 500, 600). Crisp legibility, generous line-height (`1.6`–`1.8`), uppercase tracked micro-copy (`letter-spacing: 0.15em` to `0.25em`).
- **Scale**:
  - `Display 1`: `clamp(3rem, 7vw, 6.5rem)` with tight line-height `1.05`
  - `Display 2`: `clamp(2.25rem, 4.5vw, 4rem)` with line-height `1.15`
  - `Heading 1`: `clamp(1.75rem, 3vw, 2.75rem)`
  - `Heading 2`: `1.5rem` / `24px`
  - `Body Large`: `1.125rem` / `18px`
  - `Body Regular`: `1rem` / `16px`
  - `Caption / Eyebrow`: `0.75rem` / `12px` (uppercase, `letter-spacing: 0.2em`)

## Surfaces & Textures
- **Grain & Atmosphere**: Subtle procedural SVG film grain overlay (`opacity: 0.035` - `0.05`) over deep espresso backgrounds to prevent color banding and add tactile organic depth.
- **Glass & Depth**: High-blur low-opacity frosted surfaces: `background: rgba(37, 15, 12, 0.7)`, `backdrop-filter: blur(16px)`, border: `1px solid rgba(204, 151, 94, 0.15)`.
- **Shadows**: Warm deep amber drop shadows: `0 20px 40px -15px rgba(18, 7, 5, 0.8)`.
