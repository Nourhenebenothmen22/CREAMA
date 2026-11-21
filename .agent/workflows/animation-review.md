# Workflow: Animation & Motion Review

## Objective
Assess all animations, transitions, and scroll choreography to ensure cinematic storytelling, fluid 60fps performance, and respectful accessibility.

## Review Steps
1. **Scroll Synchronization**:
   - Verify pinning mechanism in the 6-stage storytelling container.
   - Ensure scrub values are weighted naturally (`0.5` to `1.2`) without scroll-lag or jumpiness.
   - Confirm pin triggers release precisely into the Coffee Collection section.
2. **Atmospheric Nuance**:
   - Verify steam simulation is subtle, ethereal, and organic.
   - Confirm coffee particle and bean movement feels governed by gravity and viscosity.
3. **Hardware Acceleration**:
   - Inspect Chrome DevTools Rendering / Performance tabs.
   - Ensure transforms use `transform: translate3d()` or `opacity` without triggering expensive paint cycles or layout reflows.
4. **Reduced Motion Compliance**:
   - Toggle `prefers-reduced-motion` in browser emulation.
   - Ensure scenes transition smoothly via simple fades with zero jarring pinned movement.
