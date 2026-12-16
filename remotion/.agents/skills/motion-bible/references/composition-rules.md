# Reglas de Composición, Continuidad y Anti-"AI Slop"

## 1. Cámara única + Objeto Puente (*Carry*)
- Trata el video como un plano secuencia editado con intención, no como una presentación de diapositivas.
- Usa un solo `CameraRig` continuo o transiciones conectadas donde un **elemento puente (*carry*)** —una tarjeta, un borde de pantalla, una línea guía o el sujeto principal— permanezca o se transforme de una escena a la siguiente.
- Prohibido encadenar tarjetas independientes con `fade` plano entre cortes.

## 2. Producto / Valor visible en los primeros 3 segundos
- En el rango `0:00 – 0:03` (`frames 0 – 90`), el espectador debe ver inmediatamente el producto, interfaz o conflicto visual central.
- Prohibido abrir con pantallas negras vacías, intros de logo lentas o subtítulos sin sujeto visual detrás.

## 3. Traducción visual del guion (Cero repetición literal)
- **Prohibido repetir en pantalla palabra por palabra lo que dice la locución** como bloques de texto decorativos (salvo la capa dedicada de subtítulos cuando exista).
- Traduce cada frase a evidencia visual concreta:
  - Métrica o resultado -> tarjeta UI real o contador animado.
  - Proceso o automatización -> diagrama de flujo, cursor en acción o cambio de estado vivo.
  - Problema o fricción -> notificaciones acumuladas, estado de error UI o contraste visual claro.
- **Regla de comprensión `< 2s`:** Cada escena debe entenderse visualmente en menos de 2 segundos incluso sin audio.

## 4. Variación rítmica (Contraste de velocidad)
- El ritmo profesional alterna **golpes rápidos** (entradas enérgicas de `12–16f`, micro-acciones de `6–8f`) con **pausas quietas** donde el ojo descansa y lee.
- No mantengas la misma velocidad constante en todo el video ni muevas todos los elementos al mismo tiempo.

## 5. Stack de 5 capas de profundidad
Construye cada plano con profundidad real evitando fondos planos:
1. **Capa 0 — Fondo base:** Lienzo sólido o degradado sutil con textura/grano mínimo acorde al tema.
2. **Capa 1 — Atmósfera / Grilla:** Grilla arquitectónica tenue o iluminación focal contextual (`maskImage: radial-gradient(...)`).
3. **Capa 2 — Sujeto principal / UI:** Mockup construido en código, video `<OffthreadVideo>` o escena 3D en zona segura central.
4. **Capa 3 — Acentos / Micro-interacciones:** Callouts, cursores, badges de estado o resaltados guiando la mirada.
5. **Capa 4 — Tipografía / Subtítulos:** Titulares con `<TextReveal>` en zona segura superior y subtítulos en `bottom: 21%` (con margen derecho `>= 120px`).

## 6. Lo que queda prohibido ("AI Slop")
- Orbes neón flotantes sin función narrativa.
- Emojis usados como íconos de interfaz (usa `lucide-react` o SVG limpios).
- Fondos de vidrio genéricos apilados sin jerarquía visual ni dirección de arte bloqueada.
