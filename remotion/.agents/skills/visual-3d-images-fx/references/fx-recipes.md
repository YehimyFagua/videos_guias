# Images, 3D & WebGL FX Recipes

## 1. 2.5D Ken Burns Image Card

```tsx
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const ParallaxPhotoCard: React.FC<{ src: string }> = ({ src }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.09], {
    extrapolateRight: "clamp",
  });
  const tilt = interpolate(frame, [0, durationInFrames], [-2, 2]);

  return (
    <div
      style={{
        width: 860,
        height: 1080,
        borderRadius: 36,
        overflow: "hidden",
        boxShadow: "0 30px 90px rgba(0, 0, 0, 0.65)",
        border: "2px solid rgba(255, 255, 255, 0.14)",
        transform: `scale(${enter}) perspective(1200px) rotateY(${tilt}deg)`,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />
    </div>
  );
};
```

## 2. Deterministic 3D Hero Scene (`@remotion/three`)

```tsx
import { ThreeCanvas } from "@remotion/three";
import { RoundedBox } from "@react-three/drei";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const Hero3DScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const rotY = interpolate(frame, [0, 4 * fps], [0, Math.PI * 1.5]);
  const floatY = Math.sin(frame / 15) * 0.18;

  return (
    <ThreeCanvas width={width} height={height}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={1.2} color="#FF6B00" />
      <group position={[0, floatY, 0]} rotation={[0.25, rotY, 0]}>
        <RoundedBox args={[2.2, 2.2, 2.2]} radius={0.22} smoothness={4}>
          <meshStandardMaterial color="#FF6B00" roughness={0.25} metalness={0.35} />
        </RoundedBox>
      </group>
    </ThreeCanvas>
  );
};
```

## 3. Motion-Blur Slide + Light Leak Overlay

```tsx
import { lightLeak } from "@remotion/effects/light-leak";
import { springTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { interpolate, Solid, useCurrentFrame, useVideoConfig } from "remotion";

export const LightLeakTransition: React.FC<{ hueShift?: number }> = ({ hueShift = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  return (
    <Solid
      width={width}
      height={height}
      effects={[
        lightLeak({
          hueShift,
          seed: 3,
          progress: interpolate(frame, [0, durationInFrames - 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }),
      ]}
    />
  );
};

// Usage inside <TransitionSeries>:
// <TransitionSeries.Transition
//   presentation={slide({ direction: "from-bottom" })}
//   timing={springTiming({ config: { damping: 200 }, durationInFrames: 18 })}
//   motionBlur={{ shutterAngle: 180, samples: 16 }}
// />
```
