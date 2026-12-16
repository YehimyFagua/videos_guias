---
name: motion-bible
description: "Biblia maestra de motion graphics y dirección en Remotion para TikTok, Reels, Shorts y piezas comerciales. Fusiona física por perfiles, coreografía de cámara, 5 capas visuales, tipografía, audio/captions/SFX y checklist QA."
license: Apache-2.0
metadata:
  author: "YehimyFagua"
  version: "2.0"
---

# Motion Bible — Dirección y Craft en Remotion

Todo render en Remotion se construye frame a frame en React. El código no es el cuello de botella: el **craft de motion design** lo es. Esta skill unifica las reglas de dirección, física, diseño visual, audio y QA para evitar el aspecto de "video genérico de IA".

---

## 1. Los 3 Perfiles Físicos (`src/shared/curves.ts`)

Elige un perfil por proyecto o tipo de acción (nunca interpolación lineal en UI):

| Perfil | Curva `Easing.bezier` | `spring` Config | Uso |
|---|---|---|---|
| **Ágil / Tech** (`agile`) | `outExpo` `(0.16, 1, 0.3, 1)` | `{ damping: 18, stiffness: 180, mass: 0.8 }` | Interfaces SaaS, cards, badges, texto rápido |
| **Pesado / Impacto** (`heavy`) | `outCubic/Quart` `(0.22, 1, 0.36, 1)` | `{ damping: 24, stiffness: 120, mass: 1.4 }` | Hero drops, placas grandes, cierres 3D |
| **Calma / Editorial** (`calm`) | `easeGentle` `(0.25, 0.1, 0.25, 1)` | `{ damping: 200, stiffness: 70, mass: 1.2 }` | Lujo, moda, paneos suaves, textos editoriales |

- **Salidas (`easeIn`):** duran la **mitad** que las entradas (~10f vs ~20f) con curva acelerada (`(0.55, 0, 1, 0.45)` o `(0.7, 0, 0.84, 0)`).
- **Clamp obligatorio:** todo `interpolate()` lleva `{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }`.

---

## 2. Los 6 Pilares de Dirección

1. **Keyframes superpuestos (Overlapping):** Nunca hagas que `opacity`, `translate` y `scale` empiecen y terminen en el mismo frame. Desfasa `3–6` frames entre propiedades para sensación orgánica.
2. **Stagger sistemático:** Listas, píldoras, palabras o tarjetas entran escalonadas cada `3–6` frames (o al sub-pulso musical). Nada aparece en bloque plano.
3. **Motion Blur direccional real:** Usa `<CameraMotionBlur>` (`@remotion/motion-blur`) en contenedores React de entrada rápida (evita envolver `<OffthreadVideo>` para no multiplicar decodificación) y `<DirectionalBlur>` SVG (`<feGaussianBlur>`) por velocidad entre `frame` y `frame - 1`.
4. **Cámara por poses (`CameraRig`):** Define poses `{ at, zoom, x, y, cut? }` sincronizadas a la voz o al beat. Evita zoom constante sin intención.
5. **Objeto persistente entre escenas:** Mantén al menos un hilo visual (teléfono, logo, orbe o línea de acento) que conecte el corte entre escenas junto a `<TransitionSeries>`.
6. **Estructura rítmica:** **`GOLPE → pausa de lectura (15–20f quietos / respiración sutil) → construcción → GOLPE`**. Algo debe moverse en los primeros `15` frames y el gancho principal cierra antes de `45–75` frames (`1.5s–2.5s`). Nunca pases `>90` frames sin novedad visual.

---

## 3. Stack de 5 Capas y Zonas Seguras `9:16`

En toda escena, apila de abajo hacia arriba:
1. **Fondo atmosférico:** malla, gradiente o estudio con vida sutil (nunca color sólido muerto).
2. **Activos:** `<OffthreadVideo>` (video) o `<Img>` con Ken Burns (`1.00 -> 1.04..1.08`).
3. **Gráficos y tipografía:** `Plus Jakarta Sans`, `Instrument Serif`, `Inter`, etc. vía `@remotion/google-fonts`, íconos con `lucide-react` o SVG (cero emojis), rotación subpíxel `rotate(0.03deg)` únicamente en texto animado lentamente (sin `willChange: "transform"` en texto) y **gaps en `px`** (no `em` en flex con texto grande).
4. **Color grade / coherencia 60-30-10:** 60% base, 30% superficie secundaria, 10% color héroe (máximo 1 elemento con glow/héroe por frame).
5. **Textura / viñeta:** grano sutil (`opacity: 0.03–0.04`) y viñeta cálida/oscura en bordes.

**Zonas seguras obligatorias en `1080×1920`:**
- `top >= 220px`, `bottom >= 340px`, `left >= 72px`, `right >= 120px` (protege la columna de íconos en TikTok/Reels). Activa `<SafeZoneGuide />` en Studio para auditar.

---

## 4. Paletas de Referencia

- **Editorial Claro / Estudio:** Base `#F4F1EA` / `#FAF9F6`, arena `#E6DEC8`, tinta `#1F1F1D`, acento salvia `#2E7D52` (o coral error `#E04848`).
- **Green Smooth Tech:** Base `#06130E`, acento `#03C913` / `#10B981`, texto `#ECFDF5`.
- **Orange Juicy:** Base `#0B0B0F`, acento `#FF6B00`, texto `#FFFFFF`.
- **3D Explainer:** Base `#0F172A` → `#1E1B4B`, acento `#38BDF8`, `<ThreeCanvas>`.

---

## 5. Audio, Beats, Voz y Captions

- **Análisis musical antes de animar:** Ejecuta `python3 ../scripts/analyze-beats.py <audio> --fps 30` para obtener `beats`, `strongHits` y `silences` reales antes de definir `timeline.ts`.
- **Voz y captions:** Usa `node ../scripts/generate-voice.mjs --file <guion> --out <nombre> --voice <voz>` o integra voz humana limpia + `@remotion/captions` (`createTikTokStyleCaptions`, bloques de `1–3` palabras en flex con `columnGap` explícito para evitar palabras pegadas).
- **SFX anticipados:** Coloca hits (`whoosh`, `pop`, `tick`, `ding`, `bass`) `2–3` frames antes o exactos al impacto visual a volumen `0.18–0.38`, con *ducking* suave en la música (`~0.16–0.22` bajo locución).
- **Sonoridad de entrega:** objetivo `-14 LUFS` integrados (`true peak <= -1.0 dBTP`) con `loudnorm` en dos pasadas si masterizas pista final.

---

## 6. QA Visual Pre-Entrega (Obligatorio)

1. `npm run lint` (`eslint src && tsc`) con `0` errores.
2. Verificar duración y dimensiones con `npx remotion compositions`.
3. Ejecutar `node scripts/qa-stills.mjs <CompId>` para extraer capturas clave en `remotion/out/review/`.
4. Inspeccionar cada captura visualmente aplicando los 4 lentes de [`references/qa-checklist.md`](references/qa-checklist.md) (Diseño/alineación, Legibilidad móvil a 720p, Ritmo/continuidad y Consistencia de marca), corregir, re-renderizar y volver a verificar.

## 7. Referencias Técnicas Detalladas

Consulta estas guías obligatorias dentro de `references/` antes de diseñar o refactorizar escenas:
- [`references/traps.md`](references/traps.md) — Catálogo de fallos silenciosos en Remotion (`scaleX`, `clamp`, `AbsoluteFill`, jitter subpíxel, `lineHeight < 1.2`, barridos y loops).
- [`references/archetypes.md`](references/archetypes.md) — Catálogo de los 4 arquetipos comerciales del estudio (Macro UI, SaaS Explicativo, Dispositivo 3D y Tipografía Cinética).
- [`references/composition-rules.md`](references/composition-rules.md) — Cámara única, elemento puente (*carry*), traducción visual y stack de 5 capas.
- [`references/patterns.md`](references/patterns.md) — Patrones limpios TypeScript (entradas 3-prop, stagger `3–6f`, fuentes, audio ducking y mockups UI).
- [`references/qa-checklist.md`](references/qa-checklist.md) — Rúbrica de inspección visual en 4 lentes.
