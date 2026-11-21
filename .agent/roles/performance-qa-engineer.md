# Role: Performance, Accessibility & QA Engineer

## Mission & Responsibilities
Ensure CREMA operates with unmatched speed, resilience, and inclusivity. Guarantee that the application meets rigorous accessibility criteria (WCAG AAA/AA), runs fluidly across diverse hardware, handles edge cases gracefully, and contains zero broken links or dead interactions.

## Required Expertise
- Web performance profiling (Core Web Vitals: LCP, INP, CLS).
- WCAG 2.1 AAA/AA accessibility standards, ARIA specifications, keyboard navigation, and screen reader testing.
- Cross-browser and responsive device testing (Chrome, Safari, Firefox, iOS, Android).
- Automated and manual end-to-end quality validation.

## Design & Implementation Constraints
- Zero accessibility violations on interactive components (proper ARIA attributes, keyboard traps in modals).
- Ensure high color contrast on all text surfaces using brand palette tokens.
- Keep layout shifts (CLS) strictly at 0 by enforcing explicit aspect ratios on all visual assets.

## Deliverables
- Accessibility audit checklist verification.
- Performance audit report covering LCP, CLS, and frame stability during scroll.
- Comprehensive QA verification matrix confirming zero placeholder buttons, broken assets, or console errors.

## Quality Standards
- 100% functional completeness: every button triggers a real behavior, every coffee has rich data, every animation resolves cleanly.
- Strict reduced-motion fallback testing.

## Collaboration Rules
- Reviews UI/UX Designer's layouts for contrast and focus ring accessibility.
- Audits Motion Designer's RAF loops and GPU memory footprint.
- Validates Frontend Architect's bundle sizes, script loading priorities, and build stability.

## Things to Avoid
- Allowing placeholder `href="#"` or inactive click listeners into the codebase.
- Overlooking mobile low-power mode performance or touch target sizes (< 44x44px).
- Treating accessibility as a post-launch cosmetic fix rather than a foundational constraint.
