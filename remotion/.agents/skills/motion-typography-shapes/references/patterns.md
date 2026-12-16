# Typography & Shapes TSX Patterns

## 1. Masked Word-by-Word Kinetic Reveal

```tsx
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const KineticHeadline: React.FC<{ text: string; color?: string }> = ({
  text,
  color = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
      {words.map((word, i) => {
        const p = spring({
          frame: frame - i * 4,
          fps,
          config: { damping: 14, stiffness: 200, mass: 0.8 },
        });
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: 8 }}>
            <span
              style={{
                display: "inline-block",
                color,
                fontSize: 88,
                fontWeight: 900,
                lineHeight: 1.05,
                transform: `translateY(${(1 - p) * 110}%)`,
                opacity: p,
              }}
            >
              {word}
            </span>
          </div>
        );
      })}
    </div>
  );
};
```

## 2. Animated Counter KPI

```tsx
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const StatCounter: React.FC<{ target: number; suffix?: string }> = ({
  target,
  suffix = "",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const value = Math.round(
    interpolate(frame, [0, 1.2 * fps], [0, target], {
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  return (
    <span style={{ fontVariantNumeric: "tabular-nums", fontSize: 112, fontWeight: 900 }}>
      {value.toLocaleString("es-ES")}
      {suffix}
    </span>
  );
};
```

## 3. Animated Vector Badge & Arrow (`@remotion/shapes`)

```tsx
import { Arrow, Circle } from "@remotion/shapes";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const ShapeAccent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div style={{ transform: `scale(${pop})` }}>
      <Circle radius={64} fill="#FF6B00" />
      <Arrow length={140} shaftWidth={14} headWidth={34} fill="#FFFFFF" />
    </div>
  );
};
```
