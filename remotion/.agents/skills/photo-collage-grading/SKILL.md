---
name: photo-collage-grading
description: "Trigger: photo slideshow, collage, image grid, photography, color grading, LUT, cutouts, continuous photos. Build distortion-free photo animations, collages, and graded reels."
license: Apache-2.0
metadata:
  author: "YehimyFagua"
  version: "1.0"
---

## Activation Contract

Load this skill when turning photos, product shots, screenshots, or transparent cutouts into continuous, distortion-free Remotion videos or multi-photo collages.

## Hard Rules

- Never stretch images: always read real aspect ratio with `getImageDimensions()` from `@remotion/media-utils` or keep `objectFit: "cover"` / `"contain"`.
- Never place landscape photos in `9:16` (`1080x1920`) with black letterbox bars: render a blurred scaled duplicate (`blur({ radius: 28 })`) underneath and the sharp photo inside a rounded shadowed frame on top.
- Never show a completely static photo: apply slow Ken Burns (`scale` `1 -> 1.08` + gentle pan) or continuous micro-drift.
- Stagger photo collages and multi-image grids (`4–6` frames apart) using `spring()` physics rather than simultaneous linear fades.
- When transparent cutouts are needed, process assets first with `high-end-imagery-and-cutouts` (`rembg` + `Pillow` trim) before importing into `public/images/`.
- Unify mismatched photos using `colorCorrection()`, `curves()`, `vignette()`, and subtle texture so every image shares one mood.

## Decision Gates

| Photo Scenario | Technique |
|----------------|-----------|
| Full-bleed vertical photo reel | Ken Burns + `<TransitionSeries>` `motionBlur` + `lightLeak` |
| Horizontal photo inside `9:16` | Blurred full-bleed backdrop + sharp parallax foreground card |
| Multi-photo showcase | Staggered 2- or 3-panel collage grid (`4–6` frame stagger) |
| Product / subject cutout | 2.5D parallax (slow background + fast foreground PNG + `dropShadow()`) |
| Unified cinematic look | 5-layer stack: backdrop -> photos -> type -> `colorCorrection()` -> `vignette()` + grain |

## Execution Steps

1. Inspect image dimensions in `../assets/images/` and process cutouts if needed (`process_image.py` / `auto_trim.py`).
2. Copy active images into `public/images/` and reference via `staticFile()`.
3. Pick layout (full-bleed, blurred-backdrop card, staggered collage, or 2.5D cutout parallax).
4. Apply continuous Ken Burns motion and `<TransitionSeries>` cuts with `motionBlur={{shutterAngle: 180, samples: 16}}`.
5. Apply `colorCorrection()` + `vignette()` for consistent color grading and sync `shutterModern` / `whoosh` SFX.

## Output Contract

Deliver smooth, distortion-free photo scenes passing `npm run lint` and verified in Remotion Studio or extracted still frames.

## References

- `../remotion-motion-graphics/SKILL.md` — 5-layer stack and Ken Burns rules.
- `../../remotion-best-practices/remotion-markup/color-correction.md` — `colorCorrection()`, `levels()`, `curves()`, and LUTs.
- `../../remotion-best-practices/remotion-markup/images.md` — `<Img>` and `getImageDimensions()`.
- `/home/yehimy/.gemini/config/skills/high-end-imagery-and-cutouts/SKILL.md` — Background removal and auto-trim pipeline.
