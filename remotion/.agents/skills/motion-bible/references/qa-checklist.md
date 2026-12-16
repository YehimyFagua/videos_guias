# QA Visual Checklist — Auditoría en 4 Lentes

Antes de entregar cualquier render final (`render:hq` o `render:alpha`), genera capturas de revisión:

```bash
node scripts/qa-stills.mjs <CompositionId> --count 12
```

Inspecciona los PNG en `remotion/out/review/` evaluando obligatoriamente estos **4 lentes**:

## Lente 1: Diseño y Alineación
- [ ] ¿Se respetan las zonas seguras `9:16` (`top >= 220px`, `bottom >= 340px`, `left >= 72px`, `right >= 120px`)?
- [ ] ¿Todos los textos, tarjetas y mockups tienen aire limpio sin tocarse entre sí ni cortar bordes?
- [ ] ¿La jerarquía visual deja claro en `< 2s` qué mirar primero?

## Lente 2: Legibilidad Móvil a 720p
- [ ] ¿Los titulares, subtítulos y etiquetas siguen siendo nítidos y legibles viendo el frame reducido al tamaño de pantalla móvil (`~720p`)?
- [ ] ¿El contraste texto/fondo es suficiente sin depender de cajas negras pesadas?
- [ ] ¿Todos los bloques de texto animado tienen `lineHeight >= 1.2` sin descendentes ni tildes cortadas y cero palabras pegadas?

## Lente 3: Ritmo y Continuidad
- [ ] ¿El sujeto o valor principal aparece antes de los primeros `3s`?
- [ ] ¿Existe continuidad visual o elemento puente (*carry*) entre escenas sin cortes muertos ni "efecto diapositiva"?
- [ ] ¿Las animaciones combinan múltiples propiedades con `spring`/`Easing.bezier` (sin movimientos robóticos lineales ni temblor de texto)?

## Lente 4: Consistencia de Marca
- [ ] ¿La paleta coincide 100% con la Dirección de Arte aprobada en pre-producción?
- [ ] ¿Las tipografías (`2–3` máximo) y pesos cargaron correctamente sin fallback del sistema?
- [ ] ¿El logotipo oficial (`digitaliza-logo.png` u otro activo de `brand/`) se muestra íntegro, sin recortes ni distorsión de aspecto?
- [ ] ¿No hay emojis usados como íconos ni elementos decorativos ("AI Slop") sin propósito?
