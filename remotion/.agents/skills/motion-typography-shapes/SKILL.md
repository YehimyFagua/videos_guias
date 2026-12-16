---
name: motion-typography-shapes
description: "Trigger: kinetic text, typography, counters, shapes, SVG, arrows, charts, UI cards. Build animated titles, vector shapes, and SaaS/editorial graphics in Remotion."
license: Apache-2.0
metadata:
  author: "YehimyFagua"
  version: "1.0"
---

## Activation Contract

Load this skill when animating headlines, word-by-word reveals, number counters, highlight bars, SVG icons/paths, `@remotion/shapes` graphics, or UI/glassmorphism cards.

## Hard Rules

- Load Google Fonts only via `@remotion/google-fonts/<FontName>` (`loadFont()`), never via external CSS `@import` links that fail to block rendering.
- Keep kinetic text legible on mobile (`9:16`): minimum `44px` body/card text, `72px–120px` hook headlines, `lineHeight: 1.05–1.18`, strong contrast (`>= 4.5:1`).
- Never render static walls of text: stagger words or lines (`3–5` frames apart) using `spring()` or `Easing.bezier(0.16, 1, 0.3, 1)`.
- Use `@remotion/shapes` (`<Rect>`, `<Circle>`, `<Star>`, `<Pie>`, `<Arrow>`, `<Callout>`) for crisp vector primitives and `effects` support.
- Use `noise2D()` from `@remotion/noise` for subtle organic hover/jitter; never use `Math.random()` inside render.

## Decision Gates

| Element | Tool / Pattern |
|---------|----------------|
| Hook headline / staggered words | `split(" ")` + `spring()` Y-slide + overflow clip |
| Editorial emphasis / Vox highlight | Expanding `<div />` or `<Rect>` behind text (`scaleX` / `width`) |
| KPI / stat reveal | `interpolate()` rounded integer + `tabular-nums` |
| Vector callouts, badges, pie charts | `@remotion/shapes` (`<Arrow>`, `<Callout>`, `<Pie>`, `<Spark>`) |
| UI / SaaS feature cards | Tailwind utility layout + `lucide-react` icons + `juicy` spring |

## Execution Steps

1. Import font via `@remotion/google-fonts` at module scope.
2. Pick spring config (`juicy`, `snappy`, or `smooth`) matching the active preset.
3. Animate entrance with `spring({ frame: frame - delay, fps, config })` and clamp `interpolate()` ranges.
4. Add subtle micro-motion during hold (`noise2D` or gentle `scale` drift) so text never freezes dead.
5. Check `references/patterns.md` for copy-ready TSX blocks.

## Output Contract

Provide reusable React components under `src/components/` with typed props (`title`, `accentColor`, `delay`) and zero `eslint` or `tsc` warnings.

## References

- `references/patterns.md` — Tested TSX patterns for kinetic text, highlight sweeps, counters, and `@remotion/shapes`.
- `../viral-motion-director/references/style-presets.md` — Fonts, colors, and spring configs.
