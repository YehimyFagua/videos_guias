import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {jakarta, jetBrainsMono} from '../theme';

interface HeaderStage {
  id: string;
  tag: string;
  title: string;
  isLive?: boolean;
  start: number;
  end: number;
  macroHideStart?: number;
  macroHideEnd?: number;
}

const STAGES: HeaderStage[] = [
  {
    id: 'web',
    tag: '01 · SERVICIO',
    title: 'Páginas web',
    start: 221,
    end: 269,
  },
  {
    id: 'shop',
    tag: '02 · SERVICIO',
    title: 'Tiendas online',
    start: 271,
    end: 357,
    macroHideStart: 296,
    macroHideEnd: 310,
  },
  {
    id: 'software',
    tag: '03 · SERVICIO',
    title: 'Software a medida',
    start: 359,
    end: 483,
  },
  {
    id: 'stats',
    tag: 'OPERACIÓN ACTIVA',
    title: '24/7',
    isLive: true,
    start: 486,
    end: 613,
  },
];

const HeaderStageView: React.FC<{
  stage: HeaderStage;
  frame: number;
}> = ({stage, frame}) => {
  const enterT = interpolate(frame, [stage.start, stage.start + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const exitT = interpolate(frame, [stage.end - 7, stage.end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const macroHideT =
    stage.macroHideStart && stage.macroHideEnd
      ? interpolate(frame, [stage.macroHideStart, stage.macroHideEnd], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        })
      : 0;

  const slideX = (1 - enterT) * 95 - exitT * 110;
  const opacity = enterT * (1 - exitT) * (1 - macroHideT);
  const maskY = (1 - enterT) * 90;
  const breathY =
    Math.sin(((frame % 90) / 90) * Math.PI * 2) * 2.5 - macroHideT * 24;
  const barScaleX = interpolate(frame, [stage.start + 3, stage.start + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const dotPulse = 0.6 + (Math.sin(((frame % 24) / 24) * Math.PI * 2) + 1) * 0.2;

  if (stage.isLive) {
    return (
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          opacity,
          transform: `translate3d(${slideX.toFixed(1)}px, ${breathY.toFixed(1)}px, 0)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 9,
            padding: '7px 16px',
            borderRadius: 999,
            backgroundColor: '#ECFDF5',
            border: '1px solid rgba(3, 201, 19, 0.34)',
            boxShadow: '0 6px 18px rgba(15, 23, 20, 0.05)',
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '50%',
              backgroundColor: '#03C913',
              opacity: dotPulse,
            }}
          />
          <span
            style={{
              fontFamily: jetBrainsMono.fontFamily,
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: '0.04em',
              color: '#028A0F',
            }}
          >
            {stage.tag}
          </span>
        </div>

        {/* Upgraded 76px ExtraBold 24/7 */}
        <div style={{overflow: 'hidden', paddingBlock: 12, marginBlock: -12}}>
          <div
            style={{
              fontFamily: jakarta.fontFamily,
              fontWeight: 800,
              fontSize: 76,
              lineHeight: 1.12,
              letterSpacing: '-0.04em',
              color: '#0F1714',
              textShadow: '0 6px 18px rgba(15, 23, 20, 0.08)',
              transform: `translate3d(0, ${maskY.toFixed(1)}%, 0) rotate(0.03deg)`,
            }}
          >
            <span>24</span>
            <span style={{color: '#03C913'}}>/</span>
            <span>7</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        opacity,
        transform: `translate3d(${slideX.toFixed(1)}px, ${breathY.toFixed(1)}px, 0)`,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 16px',
          borderRadius: 999,
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(15, 23, 20, 0.10)',
          boxShadow: '0 8px 20px rgba(15, 23, 20, 0.06)',
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#03C913',
            opacity: dotPulse,
          }}
        />
        <span
          style={{
            fontFamily: jetBrainsMono.fontFamily,
            fontWeight: 600,
            fontSize: 14,
            letterSpacing: '0.04em',
            color: '#028A0F',
          }}
        >
          {stage.tag}
        </span>
      </div>

      <div style={{overflow: 'hidden', paddingBlock: 12, marginBlock: -12}}>
        <span
          style={{
            display: 'inline-block',
            fontFamily: jakarta.fontFamily,
            fontWeight: 800,
            fontSize: 54,
            lineHeight: 1.2,
            letterSpacing: '-0.03em',
            color: '#0F1714',
            textShadow: '0 4px 16px rgba(15, 23, 20, 0.07)',
            transform: `translate3d(0, ${maskY.toFixed(1)}%, 0) rotate(0.03deg)`,
          }}
        >
          {stage.title}
        </span>
      </div>

      <div
        style={{
          width: 170,
          height: 5,
          borderRadius: 999,
          backgroundColor: '#03C913',
          boxShadow: '0 4px 14px rgba(3, 201, 19, 0.35)',
          transformOrigin: 'center',
          transform: `scaleX(${barScaleX.toFixed(4)})`,
        }}
      />
    </div>
  );
};

export const SectionHeaderKinetic: React.FC = () => {
  const frame = useCurrentFrame();

  const activeStages = STAGES.filter((s) => frame >= s.start && frame <= s.end);
  if (activeStages.length === 0) {
    return null;
  }

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: 222,
          left: 72,
          right: 110,
          height: 136,
        }}
      >
        {activeStages.map((stage) => (
          <HeaderStageView key={stage.id} stage={stage} frame={frame} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
