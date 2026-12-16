# Video Studio — Workspace Agent Instructions

Workspace principal de producción Remotion en `/home/yehimy/Escritorio/videos para antigravity`.

## Mapa de Carpetas

- `assets/` — Fuente maestra protegida: `brand/` (logos oficiales), `audio/` (voces, pistas), `sfx/` (efectos WAV), `videos/` (clips crudos y `archivo-raw/`), `fonts/`.
- `guiones/` — Guiones activos y `_archivo/` de referencia.
- `references/` — Videos de referencia y fotogramas extraídos con `scripts/extract-reference.mjs`.
- `renders/` — Exportaciones MP4 finales aprobadas.
- `scripts/` — Utilidades de producción:
  - `generate-voice.mjs` — Generador Edge-TTS gratuito + `.captions.json`.
  - `gen-sfx.mjs` — Sintetizador offline de kit WAV 16-bit.
  - `extract-reference.mjs` — Extrae `metadata.json` y fotogramas JPG desde videos usando `ffprobe`/`ffmpeg` empaquetados.
  - `analyze-beats.py` — Analiza `beats`, `strongHits` y `silences` en JSON exacto para sincronizar `timeline.ts`.
  - `qa-stills.mjs` — Extrae capturas PNG clave en `remotion/out/review/` para auditoría visual en 4 lentes.
- `remotion/src/shared/` — Primitivas reutilizables (`curves.ts`, `CameraRig.tsx`, `DirectionalBlur.tsx`, `SafeZoneGuide.tsx`, `TextReveal.tsx`).
- `remotion/public/` — Activos activos listos para `staticFile()` (`brand/`, `audio/`, `sfx/`).

## Reglas y Skills Activas

- **Regla obligatoria:** `remotion/.agents/rules/motion-studio.md`.
- **Skill principal de dirección y motion:** `remotion/.agents/skills/motion-bible/SKILL.md` (referencias en `motion-bible/references/`: `traps.md`, `archetypes.md`, `composition-rules.md`, `patterns.md`, `qa-checklist.md`).
- **Catálogo UI/SaaS reutilizable:** `remotion/.agents/skills/remocn/SKILL.md` (únicamente como catálogo de componentes UI/SaaS vía `https://remocn.dev/llms-components.txt` y `shadcn add @remocn/<name>`; ante cualquier conflicto de física, FPS o estilo siempre mandan `motion-studio.md` y `motion-bible`).
- **Skills complementarias:** `motion-typography-shapes`, `visual-3d-images-fx`, `photo-collage-grading`, `typography`, `color-theory`, `threejs-3d-graphics`, `video-scriptwriting`, `viral-hooks`, `explainer-videos` y las skills oficiales `remotion-*` (`remotion-best-practices`, `remotion-captions`, etc.).
