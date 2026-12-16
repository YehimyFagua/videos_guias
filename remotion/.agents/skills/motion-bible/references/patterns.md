# Patrones Limpios en TypeScript para Remotion

## 1. Entrada de 3 propiedades con keyframes superpuestos
Combina `opacity`, `translateY` y `scale` con desfase de `3–6` frames entre propiedades usando `clampedInterpolate` o `motionSpring` (`src/shared/curves.ts`):

```tsx
import {clampedInterpolate, motionSpring} from '../shared/curves';

const opacity = clampedInterpolate(frame, [0, 10], [0, 1], 'agile');
const translateY = clampedInterpolate(frame, [2, 16], [28, 0], 'agile');
const scaleProgress = motionSpring(frame, fps, 4, 'agile');
const scale = 0.94 + scaleProgress * 0.06;

<div
  style={{
    opacity,
    transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
  }}
/>;
```

## 2. Contadores clamped y sin salto
Usa siempre `clampedInterpolate` y formatea con `Math.round`:

```tsx
const value = Math.round(clampedInterpolate(frame, [15, 55], [0, 1042], 'calm'));
```

## 3. Stagger de 3–6 frames en listas o palabras
Usa `<TextReveal stagger={4} ... />` o desplaza el inicio de cada ítem `index * stagger` (`3 <= stagger <= 6`):

```tsx
{items.map((item, i) => (
  <StaggerItem key={item.id} delay={i * 4} label={item.label} />
))}
```

*(Extrae `StaggerItem` a un componente hijo si dentro usas hooks o lógica compleja).*

## 4. Carga correcta de `@remotion/google-fonts`
Carga la fuente en el nivel superior del módulo declarando únicamente los pesos que usas para no bloquear el render innecesariamente:

```tsx
import {loadFont as loadJakarta} from '@remotion/google-fonts/PlusJakartaSans';

const jakarta = loadJakarta('normal', {
  weights: ['500', '700', '800'],
  subsets: ['latin'],
});
```

## 5. Audio ducking determinístico
Atenúa la música cuando entra la locución usando `clampedInterpolate` sobre rangos explícitos en `<Audio volume={(f) => ...} />`:

```tsx
const musicVolume = (f: number) => {
  const voiceActive = f >= 12 && f <= 260;
  return voiceActive ? 0.14 : 0.34;
};
```

## 6. Mockups UI construidos en código
Prioriza mockups nítidos construidos con React + estilos inline (botones reales, tarjetas de pedido, barras de estado, cursores) frente a capturas estáticas borrosas o imágenes con texto generado por IA. Mantén bordes definidos, radios consistentes y texto real en `Plus Jakarta Sans` / `Inter`.
