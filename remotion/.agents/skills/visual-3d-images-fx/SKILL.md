---
name: visual-3d-images-fx
description: "Trigger: images, parallax, Ken Burns, 3D, Three.js, ThreeCanvas, transitions, motion blur, light leak, glow, effects. Render dynamic photos, 3D scenes, and FX."
license: Apache-2.0
metadata:
  author: "YehimyFagua"
  version: "1.0"
---

## Activation Contract

Load this skill when animating photos, building 2.5D parallax cards, creating 3D Three.js scenes, configuring `<TransitionSeries>`, or applying motion blur and `@remotion/effects`.

## Hard Rules

- Always load local images via `<Img src={staticFile("...")} />` from `remotion` (never raw HTML `<img>`, which can render blank frames).
- Inside `<ThreeCanvas width={width} height={height}>`:
  - Never use `useFrame()` from `@react-three/fiber`; drive all positions, rotations, and camera curves with `useCurrentFrame()`.
  - Wrap any `<Sequence>` inside `<ThreeCanvas>` with `layout="none"`.
  - Always include lighting (`<ambientLight>` + `<directionalLight>` or rim light).
- Prefer `<TransitionSeries.Transition motionBlur={{shutterAngle: 180, samples: 16}} />` for scene cuts before wrapping whole pages in `<HtmlInCanvasMotionBlur>`.
- When applying `@remotion/effects` (`blur()`, `glow()`, `dropShadow()`, `lightLeak()`, `vignette()`, `chromaticAberration()`), wrap ordinary HTML/flexbox containers in `<HtmlInCanvas>` with `growBounds` sized to the maximum shadow/blur reach.

## Decision Gates

| Visual Goal | Implementation |
|-------------|----------------|
| Photo / screenshot showcase | `<Img>` with Ken Burns `scale` (`1 -> 1.08`) + perspective tilt + `dropShadow` |
| 2.5D depth | Blurred background layer + foreground cutout/card moving at `1.4x` speed |
| 3D hero object / isometric world | `<ThreeCanvas>` + `@react-three/drei` + frame-driven camera/rotation |
| Scene-to-scene cut | `<TransitionSeries>` (`slide`, `wipe`, `fade`) + `motionBlur` |
| Cinematic glow / light leak | `<Solid>` with `lightLeak()` inside `<TransitionSeries.Overlay>` |

## Execution Steps

1. Place source images in `../assets/images/` and copy active assets to `public/images/`.
2. Wrap photos in styled cards with continuous Ken Burns or parallax motion (`interpolate()`).
3. For 3D scenes, set explicit `width`, `height`, lights, and `useCurrentFrame()` transforms.
4. Connect scenes via `<TransitionSeries>` and add `lightLeak()` overlays or `vignette()` polish.
5. Reference `references/fx-recipes.md` for verified code blocks.

## Output Contract

Deliver flicker-free, frame-deterministic image, 3D, and FX components that pass `npm run lint` and render cleanly in Remotion Studio.

## References

- `references/fx-recipes.md` — Verified TSX recipes for Ken Burns parallax cards, 3D hero canvas, and light-leak transitions.
- `../../remotion-best-practices/remotion-markup/3d.md` — Official Remotion 3D rules.
- `../../remotion-best-practices/remotion-markup/effects.md` — Full `@remotion/effects` catalog.
