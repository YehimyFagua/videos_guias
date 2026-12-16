# Remotion Silent Traps — Catálogo de Fallos Comunes

Evita estos fallos silenciosos que no siempre rompen el compilador, pero arruinan la calidad visual o provocan bugs entre frames:

1. **`scaleX` deformando texto interno**
   - *Problema:* Aplicar `transform: scaleX(...)` sobre un contenedor padre que contiene texto aplasta o estira las letras horizontalmente.
   - *Solución:* Anima ancho/revelado con `clipPath: inset(...)`, usa un bloque de fondo separado (`position: absolute`) del nodo de texto, o escala uniformemente (`scale(...)`).

2. **`interpolate` sin `clamp` desbordando contadores o opacidades**
   - *Problema:* Por defecto `interpolate(frame, [0, 30], [0, 100])` sigue extrapolando hacia valores negativos o superiores a `100` fuera del rango, rompiendo contadores, barras y opacidades.
   - *Solución:* Usa `clampedInterpolate(...)` de `src/shared/curves.ts` o pasa siempre `extrapolateLeft: "clamp"` y `extrapolateRight: "clamp"`.

3. **`backgroundColor` en el root o JPEG rompiendo transparencia alfa**
   - *Problema:* Si renderizas overlays transparentes (`render:alpha` con ProRes 4444), un `<AbsoluteFill style={{ backgroundColor: ... }}>` opaco o `--image-format=jpeg` elimina el canal alfa y deja fondo negro sólido.
   - *Solución:* Omite `backgroundColor` en la composición raíz cuando requiera transparencia y usa `--image-format=png` con `--pixel-format=yuva444p10le`.

4. **`AbsoluteFill` apilando elementos en columna por error de layout**
   - *Problema:* `<AbsoluteFill>` aplica `display: flex; flexDirection: column` por defecto. Si pones dos divs hijos directos sin `position: absolute`, se apilan verticalmente en lugar de superponerse o centrarse en capa independiente.
   - *Solución:* Usa un `<AbsoluteFill>` distinto por capa visual o establece explícitamente `display: flex` con su alineación intencional dentro de la capa.

5. **Dobles crossfades entre escena y `<TransitionSeries>`**
   - *Problema:* Si la escena hace su propio fade-out en `opacity` al final y además está envuelta en `<TransitionSeries.Transition>`, ambas opacidades se multiplican provocando un hueco oscuro o parpadeo entre escenas.
   - *Solución:* Cuando uses `<TransitionSeries>`, deja que la transición gestione el cruce entre escenas y evita fade-out/fade-in manuales superpuestos en los extremos de cada escena.

6. **Fuentes cargadas tarde (FOUT entre frames)**
   - *Problema:* Cargar fuentes vía CSS externo o `@font-face` sin bloquear el render provoca que los primeros frames salgan con fuente del sistema y luego salten.
   - *Solución:* Usa `@remotion/google-fonts` en el módulo de la escena (`loadFont()`) o `delayRender` / `continueRender` para esperar a `document.fonts.ready`.

7. **Hooks de React dentro de `.map()` o condicionales**
   - *Problema:* Llamar `useCurrentFrame()` o `useVideoConfig()` dentro de un callback `.map()` o `if` rompe las reglas de hooks cuando cambia el número de elementos activos.
   - *Solución:* Llama `useCurrentFrame()` y `useVideoConfig()` en la raíz del componente o extrae cada elemento mapeado a su propio subcomponente.

8. **Temblor (jitter) subpíxel en texto animado lentamente**
   - *Problema:* En zooms lentos (`1.00 -> 1.04`) o traslaciones suaves, el redondeo subpíxel de Chromium hace vibrar los bordes tipográficos; usar `willChange: "transform"` en texto en movimiento además puede provocar saltos de `1px` entre workers/pestañas en `npx remotion render`.
   - *Solución:* Omite `willChange: "transform"` en nodos de texto y añade una rotación microscópica subpíxel (`rotate(0.03deg)`) dentro del `transform` **únicamente** en el bloque de texto sometido a `scale`/`translate` lento. Mantén tarjetas, bordes de `1px` e imágenes completamente nivelados (`0deg`).

9. **`lineHeight < 1.2` cortando descendentes en revelados con máscara**
   - *Problema:* Al usar `overflow: "hidden"` para revelar texto desde abajo (`translateY(105% -> 0%)`), un `lineHeight` de `1.0` o `1.06` recorta colas de `g`, `j`, `p`, `q`, `y` o tildes superiores.
   - *Solución:* Usa siempre `lineHeight >= 1.2` en máscaras de texto (y añade `paddingBottom`/`paddingTop` sutil si la fuente tiene ascendentes altos).

10. **Barridos / wipes incompletos filtrando texto en las costuras**
    - *Problema:* En transiciones de barrido total (`wipe`, `slide`, cortinas de color), si el timing o ancho no cubren el `100%` del viewport en el punto de corte, el texto de la escena saliente o entrante se filtra por los bordes.
    - *Solución:* Verifica siempre el **frame medio** del barrido en QA (`qa-stills.mjs --frames ...`) para garantizar `100%` de cobertura sin costuras ni texto asomando.

11. **Loops continuos con saltos al reiniciar**
    - *Problema:* Acumular estado o interpolar sin ciclo periódico produce cortes o saltos bruscos cuando un fondo, pulso o elemento decorativo se repite.
    - *Solución:* Usa aritmética modular determinística (`const loopFrame = frame % period;`) para todo loop continuo de cámara, partículas o ritmo.
