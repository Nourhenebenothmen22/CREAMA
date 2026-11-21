# 06 — Performance & Accessibility

## Performance Mandates
1. **Target Frame Rates**:
   - 60 FPS minimum on desktop during scroll-driven animations and canvas rendering.
   - Smooth non-janky scrolling with zero long tasks exceeding 50ms.
2. **Asset Optimization**:
   - Modern image formats (WebP / AVIF) with explicit `width` and `height` to eliminate Cumulative Layout Shift (CLS).
   - Responsive image sizing (`sizes` attribute tailored to viewport breakpoints).
   - Lazy-loading for below-the-fold media; preload critical hero textures.
3. **Canvas & WebGL Hygiene**:
   - Throttle particle counts on mobile devices (e.g., 30% of desktop particle density).
   - Pause requestAnimationFrame render loops when canvas elements are off-screen (using `IntersectionObserver`).
   - Clean up WebGL contexts and GSAP ScrollTrigger instances in React `useEffect` teardown.

## Accessibility (a11y) Standards
1. **Color Contrast**:
   - All body text in `#EEDDB7` (milk foam) or `#DFBB87` (warm crema) on `#250F0C` (espresso) achieves WCAG AAA contrast ratio (> 7:1).
   - Interactive elements must possess clear `:focus-visible` rings with `--golden-caramel`.
2. **Keyboard Traversal**:
   - All interactive cards, modal close buttons, filter tabs, and audio toggles are fully navigable via `Tab`, `Space`, `Enter`, and `Escape`.
   - Modals must trap focus while open and restore focus upon closing.
3. **Screen Readers & Semantic Structure**:
   - Use semantic landmarks: `<header>`, `<main>`, `<section>`, `<article>`, `<footer>`.
   - Provide informative `aria-label` attributes on icon-only buttons (e.g., audio toggle, modal close).
   - Hide purely decorative background particles and canvases with `aria-hidden="true"`.
4. **Reduced Motion**:
   - Always honor `prefers-reduced-motion: reduce` by replacing spatial animations with direct fades.
