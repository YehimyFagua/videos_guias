---
trigger: always_on
description: Reglas obligatorias de motion graphics, zonas seguras 9:16, protección de activos y QA visual para todo proyecto Remotion en este workspace.
---

# Motion Studio — Reglas Obligatorias

## 1. Skills obligatorias antes de diseñar o programar
- Carga y consulta siempre `motion-bible` (`.agents/skills/motion-bible/SKILL.md`) y `remotion-best-practices` antes de diseñar escenas o escribir código Remotion.

## 2. Física, curvas y determinismo
- Cero interpolación lineal en entradas o salidas; usa siempre `Easing.bezier(...)` o `spring()` con `extrapolateLeft: "clamp"` y `extrapolateRight: "clamp"`.
- Prohibido usar clases CSS `transition-*` o `animate-*`.
- Prohibido usar `Math.random()` o `Date.now()` (usa `random(seed)` de Remotion o `noise2D`).
- Prohibido animar propiedades de layout (`top`, `left`, `width`, `height`); anima únicamente con `transform` y `opacity` (o `clipPath`).
- Todas las entradas deben combinar 2–3 propiedades (`opacity` + `translate` + `scale`/`clipPath`), aplicar *stagger* de `3–6` frames en grupos/palabras y *keyframes superpuestos* (desfase de `3–6` frames entre propiedades).
- Las salidas duran la mitad que las entradas y usan curvas `easeIn`.

## 3. Zonas seguras 9:16, texto e íconos
- Respeta estrictamente las zonas seguras en `1080×1920`: `top >= 220px`, `bottom >= 340px`, `left >= 72px`, `right >= 120px`.
- En bloques de texto animados lentamente con `scale`/`translate`, evita `willChange: "transform"` (provoca saltos de `1px` entre workers) y usa rotación microscópica subpíxel (`rotate(0.03deg)`), manteniendo tarjetas, bordes de `1px` e imágenes nivelados.
- Prohibido usar emojis como íconos; usa `lucide-react` o SVG limpios acordes a la paleta del tema.
- Usa `<OffthreadVideo>` para video y `<Img>` con movimiento Ken Burns o cámara continua para imágenes fijas.

## 4. Protección estricta de activos
- Nunca borres archivos dentro de `assets/brand/`, `remotion/public/brand/`, `assets/audio/` ni `remotion/public/sfx/` sin confirmación explícita del usuario.

## 5. Puerta de Pre-Producción (Obligatoria antes de codificar escenas)
- Prohibido escribir código de escenas antes de entregar y obtener aprobación explícita del usuario para:
  1. **3 conceptos visuales** expresados en una frase cada uno, eligiendo 1 arquetipo de `motion-bible/references/archetypes.md`.
  2. **Dirección de Arte bloqueada**: paleta hex exacta, 2–3 fuentes tipográficas y perfil físico único (`agile`, `heavy` o `calm` de `src/shared/curves.ts`).
  3. **Shot List obligatoria**: resolución (`1080×1920`), `fps` (`30`), duración exacta en segundos/frames, arquetipo elegido (`A`, `B`, `C` o `D`) y tabla de Storyboard (`Beat · Tiempo/Frames · Elemento puente (Carry) · Visual · Texto literal en pantalla`).

## 6. Continuidad, cámara única y cero "AI Slop"
- Prohibido encadenar tarjetas independientes con fades planos (efecto diapositiva). Mantén una cámara continua (`CameraRig`) y un elemento puente (*carry*) que conecte escenas, variando ritmos entre golpes rápidos y pausas completamente quietas.
- Prohibido repetir en pantalla literalmente lo que dice la locución: traduce cada idea a UI real, diagramas o metáforas visuales con comprensión `< 2s`.
- Prohibido usar orbes neón decorativos sin propósito narrativo o emojis como íconos.

## 7. Versionado con Git (cero carpetas duplicadas)
- **Una sola carpeta por proyecto de video** dentro de `remotion/src/<nombre-proyecto>/`.
- **Git es el sistema de versiones:** cada hito aprobado se guarda con `git commit`; las mejoras iterativas se editan directamente sobre los mismos archivos sin duplicar carpetas (`_v2`, `_v3`, `-v4`, etc.) ni composiciones en `Root.tsx`.
- Solo se permite una carpeta temporal extra si el usuario pide explícitamente comparar dos variantes A/B en paralelo, y debe borrarse apenas se elija la ganadora.

## 8. Ciclo de QA visual obligatorio en 4 lentes
- Antes de entregar cualquier render final, ejecuta `node scripts/qa-stills.mjs <CompositionId>` y revisa visualmente los PNG generados en `remotion/out/review/` evaluando los 4 lentes de `motion-bible/references/qa-checklist.md`:
  1. **Diseño y alineación** (márgenes `9:16`, balance, jerarquía y cero solapamientos).
  2. **Legibilidad móvil a 720p** (contraste, tamaño de fuente y `lineHeight >= 1.2`).
  3. **Ritmo y continuidad** (transiciones sin cortes muertos, *carry* visual y variación de ritmo).
  4. **Consistencia de marca** (paleta, tipografía y logo oficial intactos).
- Ejecuta `npm run lint` (`eslint src && tsc`) y confirma `0` errores antes de cerrar.
