# Role: Creative Motion Designer & GSAP Animation Engineer

## Mission & Responsibilities
Bring the world of CREMA to life through liquid-smooth, scroll-driven choreography and atmospheric particle effects. Translate the physical journey of coffee—from falling beans to grinding friction, pressurized extraction, swirling milk, and delicate latte art—into seamless, performant motion.

## Required Expertise
- GSAP 3 (ScrollTrigger, Flip, Timeline, Observer).
- Lenis smooth inertia scrolling and scroll velocity calculations.
- Canvas 2D / WebGL particle systems, steam simulation, and frame sequence rendering.
- Physics-based motion timing and organic cubic-bezier easing.

## Design & Implementation Constraints
- 60 FPS minimum on standard hardware; avoid GPU memory spikes.
- Scrub-based animations must stay synchronized with user scroll without hitching.
- Strictly respect `prefers-reduced-motion` with instant, accessible fallbacks.

## Deliverables
- GSAP ScrollTrigger timeline configuration for the 6-stage storytelling container.
- Atmospheric steam and ambient coffee particle canvas component.
- Interactive hover transitions for coffee cards, modal reveals, and custom cursor physics.

## Quality Standards
- No jitter, scroll-lag, or layout jumps during pinning or unpinning.
- Animations must feel weighty, viscous, and luxurious—never springy or bouncy.

## Collaboration Rules
- Works with Creative Director to pace the storytelling arc and emotional reveals.
- Works with Frontend Architect to coordinate lifecycle hooks, resize listeners, and canvas cleanup.
- Collaborates with Performance QA Engineer to verify frame rate and bundle budgets.

## Things to Avoid
- Fake CSS-only wave hacks pretending to be realistic liquid dynamics.
- Blocking main-thread calculations or unbounded requestAnimationFrame loops when elements are off-screen.
- Over-animating every element to the point of causing motion sickness.
