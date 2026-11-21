# 03 — UI / UX Guidelines

## Narrative Flow & Page Architecture
1. **Hero Immersion**: Uncluttered, breathtaking visual hook. Cinematic typography with dual CTA pathways ("Explore the Experience" which anchors down to the journey, and "Discover Our Coffee" which navigates to the collection).
2. **Scroll-Driven Storytelling (The Journey)**: Six chronological stages:
   - Scene 01: The Beans (Roasted origin, tactile single origin selection)
   - Scene 02: The Grinding (Micro-particle friction, aroma release)
   - Scene 03: The Extraction (9-bar pressure, golden liquid flow, crema formation)
   - Scene 04: The Milk (Steaming microfoam, velvety velvet integration)
   - Scene 05: The Latte Art (Precision pouring, tulip/heart/rosetta geometry)
   - Scene 06: The Perfect Cup (Masterpiece demitasse, "Crafted with Passion. Served with Perfection.")
3. **The Coffee Collection**: Interactive curation of 12 distinct coffee drinks with categorical filters (Espresso-based, Milk-based, Iced coffee, Specialty coffee).
4. **Interactive Preparation Experience**: Step-by-step interactive preparation timeline and coffee-to-milk composition visualizer for selected drinks.
5. **Craftsmanship & Roastery Roots**: Terroir, sourcing ethics, roasting curve details.
6. **Footer / Epilogue**: Editorial closing, opening hours, location / boutique atelier details, newsletter / reservation touchpoint.

## Component Interaction Rules
- **Interactive Coffee Cards**:
  - Unfurled or expanded drawer/modal view on selection.
  - Displays high-resolution imagery, origin notes, ingredients list, cup composition ratio bar, caffeine content, extraction temperature, brew time, and price in TND (labeled as illustrative demo pricing).
  - Smooth FLIP-like expansion or backdrop transition without jarring reflows.
- **Custom Cursor & Micro-Interactions**:
  - Soft magnetic cursor on desktop with subtle trailing amber glow or expand-on-hover effect.
  - Graceful hover reveals with smooth scale and border glow transitions.
- **Progress Indicator**:
  - Discreet, elegant timeline or chapter indicator along the screen margin showing progress through the 6-stage coffee story.
- **Prohibited UI Anti-Patterns**:
  - No generic Bootstrap button pills or bright blue links.
  - No low-contrast gray text on dark brown backgrounds (maintain WCAG AAA/AA compliance with `#EEDDB7` and `#DFBB87`).
  - No abrupt pop-up overlays that disrupt the scroll continuity.
  - No placeholder "Coming Soon" or unlinked demo buttons.
