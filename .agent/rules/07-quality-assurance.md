# 07 — Quality Assurance & Testing Standards

## Zero Defect Policy
1. **Zero Placeholder Buttons**: Every button must perform an action (smooth scroll, filter update, modal reveal, or toast message). No dead `href="#"` or empty `onClick={() => {}}`.
2. **Zero TypeScript Errors**: The project must pass `npm run build` and `tsc --noEmit` cleanly without suppressions or unchecked casts.
3. **Zero Console Warnings / Errors**: No React hydration mismatches, missing key props, or unhandled promise rejections.

## Testing Dimensions
- **Visual Polish Verification**:
  - Test on 320px (compact mobile), 768px (tablet portrait), 1024px (tablet landscape), 1440px (standard desktop), and 1920px (widescreen).
  - Verify that typography scales fluidly without overflow or awkward line breaks.
- **Scroll Synchronization Verification**:
  - Verify that GSAP ScrollTrigger pins and unpins cleanly at all viewport widths.
  - Verify that resizing the browser updates ScrollTrigger dimensions via `ScrollTrigger.refresh()`.
- **Interactive Verification**:
  - Verify all 12 coffee cards can be opened, inspected, and closed.
  - Verify category filters correctly isolate items without layout glitches.
  - Verify preparation timeline allows stepping through stages.
