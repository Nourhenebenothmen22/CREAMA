# Workflow: Production Readiness Audit

## Objective
Execute final quality gates before declaring CREMA ready for production deployment.

## Execution Checklist
1. **Build Validation**:
   - Run `npm run build`.
   - Verify 0 compile errors, 0 lint warnings, and 0 missing static imports.
2. **Interactive Component Test**:
   - Click every button, filter pill, modal trigger, and close icon.
   - Verify all 12 coffee items open detailed views with accurate ingredients, ratios, and preparation timelines.
   - Verify category filter switches without layout snapping.
3. **Cross-Viewport Testing**:
   - Mobile: 375px (iPhone standard), 414px (iPhone Plus)
   - Tablet: 768px (iPad portrait), 1024px (iPad landscape)
   - Desktop: 1440px and 1920px
4. **Asset Integrity**:
   - Check network waterfall for 404s, failed textures, or oversized payload spikes.
   - Confirm all coffee images, crema textures, and video/canvas elements load gracefully.
5. **Report Generation**:
   - Summarize findings, performance metrics, and sign-off verification.
