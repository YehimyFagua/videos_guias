import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';

interface IsometricStudioCanvasProps {
  panOffsetX?: number;
  panOffsetY?: number;
  showCircuitPulses?: boolean;
  showAscendingLines?: boolean;
  showVignette?: boolean;
}

const GRID_W = 120;
const GRID_H = 60;

export const IsometricStudioCanvas: React.FC<IsometricStudioCanvasProps> = ({
  panOffsetX = 0,
  panOffsetY = 0,
  showCircuitPulses = false,
  showAscendingLines = false,
  showVignette = false,
}) => {
  const frame = useCurrentFrame();

  const driftX = (panOffsetX + frame * 0.42) % GRID_W;
  const driftY = (panOffsetY + frame * 0.2) % GRID_H;

  const pulseT = (frame % 75) / 75;
  const pulseX1 = 120 + pulseT * 240;
  const pulseY1 = 120 + pulseT * 120;
  const pulseX2 = 960 - pulseT * 240;
  const pulseY2 = 1500 - pulseT * 120;

  const haloPhase = ((frame % 180) / 180) * Math.PI * 2;
  const shift = Math.sin(haloPhase) * 18;
  const ascShift = (frame % 90) * 2.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {/* Soft diffuse green radial halos in opposite corners (7-10% opacity over pure #FFFFFF) */}
      <div
        style={{
          position: 'absolute',
          left: -170 + shift,
          top: -150,
          width: 680,
          height: 680,
          borderRadius: '50%',
          backgroundColor: '#03C913',
          opacity: 0.075,
          filter: 'blur(125px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: -170 - shift,
          bottom: -150,
          width: 700,
          height: 700,
          borderRadius: '50%',
          backgroundColor: '#03C913',
          opacity: 0.09,
          filter: 'blur(130px)',
          pointerEvents: 'none',
        }}
      />

      {/* Fine nearly-imperceptible isometric grid (4.8% opacity) */}
      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
      >
        <defs>
          <pattern
            id="iso-grid-v6-pure"
            width={GRID_W}
            height={GRID_H}
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${(-driftX).toFixed(1)} ${(-driftY).toFixed(1)})`}
          >
            <path
              d="M 60 0 L 120 30 L 60 60 L 0 30 Z"
              fill="none"
              stroke="rgba(15, 23, 20, 0.048)"
              strokeWidth={1}
            />
          </pattern>
        </defs>

        <rect width={1080} height={1920} fill="url(#iso-grid-v6-pure)" />

        {showAscendingLines &&
          [0, 1, 2, 3, 4].map((idx) => {
            const baseY = 520 + idx * 240 - ascShift;
            return (
              <line
                key={idx}
                x1={-80}
                y1={baseY + 260}
                x2={1160}
                y2={baseY - 260}
                stroke="rgba(3, 201, 19, 0.07)"
                strokeWidth={2}
                strokeDasharray="14 22"
              />
            );
          })}

        {showCircuitPulses && (
          <>
            <line
              x1={120}
              y1={120}
              x2={360}
              y2={240}
              stroke="rgba(3, 201, 19, 0.16)"
              strokeWidth={1.6}
            />
            <circle cx={pulseX1} cy={pulseY1} r={4} fill="#03C913" opacity={0.68} />

            <line
              x1={960}
              y1={1500}
              x2={720}
              y2={1380}
              stroke="rgba(3, 201, 19, 0.16)"
              strokeWidth={1.6}
            />
            <circle cx={pulseX2} cy={pulseY2} r={4} fill="#03C913" opacity={0.68} />
          </>
        )}
      </svg>

      {showVignette && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse 88% 88% at 50% 50%, rgba(255,255,255,0) 68%, rgba(15, 23, 20, 0.03) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
