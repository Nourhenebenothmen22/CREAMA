# 04 — Motion & Animation Guidelines

## Motion Philosophy
Motion in CREMA is cinematic, heavy, and visceral — mimicking the viscosity of espresso, the swirl of microfoam, and the organic descent of roasted coffee beans. Animations must feel analog and physical rather than bouncy or cartoonish.

## Tooling & Choreography
- **GSAP & ScrollTrigger**:
  - The storytelling scenes are pinned and synchronized with user scroll progress.
  - Scrub values should be tuned between `0.5` and `1.2` for fluid deceleration without feeling detached from the scroll wheel.
  - Layer parallax: background elements move at `0.2x` scroll rate, foreground imagery at `1.0x`, and focal text elements at `0.6x`.
- **Easing Curves**:
  - Natural deceleration: `power2.out`, `power3.out`, or custom cubic beziers `cubic-bezier(0.16, 1, 0.3, 1)`.
  - Luxury reveal: slow start, extended glide, gentle resting settle. Never use `bounce` or `elastic` easings.
- **Scene Transition Logic**:
  - Seamless cross-fades and camera depth zooms between scenes.
  - High-quality image sequences / canvas frame rendering or canvas particle systems for bean cascading, ground dispersal, and liquid crema formation.
  - Liquid physics: avoid trivial CSS pseudo-element wave animations. Rely on high-resolution image sequences, WebGL shaders, or crisp video frame scrubbing.

## Reduced Motion & Performance Failsafes
- Check `prefers-reduced-motion: reduce`.
- When active:
  - Disable pin scrubbing and continuous transform shifts.
  - Replace scroll-bound scrubs with clean, immediate fades (`opacity` transitions under 300ms).
  - Stop canvas particle loops and Three.js continuous tick loops.
- Use `will-change: transform, opacity` sparingly and clean up after animations complete to avoid unbounded GPU memory allocation.
