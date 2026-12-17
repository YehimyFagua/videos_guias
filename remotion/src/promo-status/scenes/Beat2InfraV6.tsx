import React from 'react';
import {evolvePath} from '@remotion/paths';
import {Code2, Database, ShoppingBag} from 'lucide-react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {instrumentSerif, jakarta, jetBrainsMono, V2_SAFE} from '../theme';
import {CameraRig} from '../../shared/CameraRig';
import {TextReveal} from '../../shared/TextReveal';
import {clampedInterpolate, motionSpring} from '../../shared/curves';
import {SceneDepthDecor} from '../components/SceneDepthDecor';

const MODULES = [
  {
    title: 'Sitios Web',
    metric: '99/100 SEO',
    Icon: Code2,
    x: 20,
    y: 230,
    rotY: 5,
    delay: 16,
    activeStart: 22,
    activeEnd: 58,
  },
  {
    title: 'Tienda Online',
    metric: 'Nequi & PSE',
    Icon: ShoppingBag,
    x: 215,
    y: 400,
    rotY: 2,
    delay: 26,
    activeStart: 42,
    activeEnd: 94,
  },
  {
    title: 'Software',
    metric: '100% a medida',
    Icon: Database,
    x: 410,
    y: 570,
    rotY: -5,
    delay: 36,
    activeStart: 90,
    activeEnd: 136,
  },
];

const CIRCUIT_PATHS = [
  'M 420 142 C 300 164, 230 184, 220 230',
  'M 420 148 C 420 240, 418 320, 415 400',
  'M 420 142 C 560 230, 616 390, 610 570',
];

export const Beat2InfraV6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = motionSpring(frame, fps, 2, 'agile');
  const lineProgress = clampedInterpolate(frame, [12, 50], [0, 1], 'agile');
  const pulseOffset = -((frame % 30) / 30) * 56;

  const ring1 = (frame % 54) / 54;
  const ring2 = ((frame + 27) % 54) / 54;
  const dotPulse = 0.65 + (Math.sin(((frame % 24) / 24) * Math.PI * 2) + 1) * 0.175;

  return (
    <AbsoluteFill>
      <SceneDepthDecor scene="infra" />

      <CameraRig
        profile="agile"
        poses={[
          {at: 0, zoom: 1.03, x: 0, y: 6},
          {at: 22, zoom: 1.0, x: 0, y: 0},
          {at: 96, zoom: 1.02, x: 0, y: -4},
          {at: 142, zoom: 1.04, x: 0, y: -8},
        ]}
      >
        <AbsoluteFill
          style={{
            padding: `${V2_SAFE.top}px ${V2_SAFE.right}px ${V2_SAFE.stageBottom}px ${V2_SAFE.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 18,
            perspective: 1200,
          }}
        >
          {/* Unified block reveal (mode="mask") so "Tu" never appears alone */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
              textAlign: 'center',
            }}
          >
            <TextReveal
              text="Tu infraestructura"
              mode="mask"
              delay={0}
              style={{
                fontFamily: jakarta.fontFamily,
                fontWeight: 800,
                fontSize: 60,
                lineHeight: 1.22,
                letterSpacing: '-0.03em',
                color: '#0F1714',
              }}
            />
            <TextReveal
              text="digital"
              mode="mask"
              delay={8}
              style={{
                fontFamily: instrumentSerif.fontFamily,
                fontStyle: 'italic',
                fontWeight: 400,
                fontSize: 72,
                lineHeight: 1.22,
                color: '#03C913',
              }}
            />
          </div>

          {/* Diagram scaled ~10% (1.09) for stronger vertical balance */}
          <div
            style={{
              position: 'relative',
              width: 840,
              height: 730,
              transform: 'scale(1.08)',
              transformOrigin: 'center top',
            }}
          >
            {[ring1, ring2].map((rp, idx) => (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: 420 - 84,
                  top: 78 - 84,
                  width: 168,
                  height: 168,
                  borderRadius: '50%',
                  border: '1.5px solid rgba(3, 201, 19, 0.34)',
                  opacity: (1 - rp) * 0.55,
                  transform: `scale(${(0.88 + rp * 1.35).toFixed(3)})`,
                  pointerEvents: 'none',
                }}
              />
            ))}

            <svg
              width={840}
              height={730}
              viewBox="0 0 840 730"
              fill="none"
              style={{position: 'absolute', inset: 0}}
            >
              {CIRCUIT_PATHS.map((d, idx) => {
                const evolved = evolvePath(lineProgress, d);
                const isLit =
                  frame >= MODULES[idx].activeStart && frame <= MODULES[idx].activeEnd;
                return (
                  <g key={idx}>
                    <path
                      d={d}
                      stroke={
                        isLit ? 'rgba(3, 201, 19, 0.48)' : 'rgba(15, 23, 20, 0.16)'
                      }
                      strokeWidth={isLit ? 4 : 3}
                      strokeDasharray={evolved.strokeDasharray}
                      strokeDashoffset={evolved.strokeDashoffset}
                    />
                    {lineProgress > 0.55 && (
                      <path
                        d={d}
                        stroke="#03C913"
                        strokeWidth={3.8}
                        strokeLinecap="round"
                        strokeDasharray="16 40"
                        strokeDashoffset={pulseOffset}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <div
              style={{
                position: 'absolute',
                left: 420 - 70,
                top: 8,
                width: 140,
                height: 140,
                borderRadius: 34,
                backgroundColor: 'rgba(255, 255, 255, 0.96)',
                border: '1.5px solid rgba(3, 201, 19, 0.30)',
                boxShadow:
                  '0 24px 52px rgba(15, 23, 20, 0.12), 0 8px 22px rgba(3, 201, 19, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 22,
                transform: `scale(${(0.84 + logoSpring * 0.16).toFixed(4)})`,
              }}
            >
              <Img
                src={staticFile('brand/digitaliza-logo.png')}
                style={{width: '100%', height: '100%', objectFit: 'contain'}}
              />
            </div>

            {MODULES.map((mod) => {
              const s = motionSpring(frame, fps, mod.delay, 'agile');
              const Icon = mod.Icon;
              const isHighlighted =
                frame >= mod.activeStart && frame <= mod.activeEnd;
              const popScale = isHighlighted ? 1.03 : 0.9 + s * 0.1;

              return (
                <div
                  key={mod.title}
                  style={{
                    position: 'absolute',
                    left: mod.x,
                    top: mod.y,
                    width: 410,
                    borderRadius: 24,
                    backgroundColor: '#FFFFFF',
                    border: `1.5px solid ${
                      isHighlighted ? '#03C913' : 'rgba(15, 23, 20, 0.10)'
                    }`,
                    boxShadow: isHighlighted
                      ? '0 26px 56px rgba(3, 201, 19, 0.17), 0 6px 16px rgba(15, 23, 20, 0.06)'
                      : '0 20px 44px rgba(15, 23, 20, 0.09), 0 4px 12px rgba(15, 23, 20, 0.04)',
                    padding: '18px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    opacity: s,
                    transform: `rotateY(${mod.rotY}deg) translate3d(0, ${((1 - s) * 22).toFixed(1)}px, 0) scale(${popScale.toFixed(3)})`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                    }}
                  >
                    <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 14,
                          backgroundColor: '#ECFDF5',
                          border: '1px solid rgba(3, 201, 19, 0.28)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={23} color="#028A0F" strokeWidth={1.9} />
                      </div>
                      <span
                        style={{
                          fontFamily: jakarta.fontFamily,
                          fontWeight: 800,
                          fontSize: 23,
                          color: '#0F1714',
                          transform: 'rotate(0.03deg)',
                        }}
                      >
                        {mod.title}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '4px 10px',
                        borderRadius: 999,
                        backgroundColor: '#ECFDF5',
                        border: '1px solid rgba(3, 201, 19, 0.28)',
                      }}
                    >
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          backgroundColor: '#03C913',
                          opacity: dotPulse,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: jetBrainsMono.fontFamily,
                          fontWeight: 600,
                          fontSize: 12,
                          color: '#028A0F',
                        }}
                      >
                        En línea
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: 8,
                      borderTop: '1px solid rgba(15, 23, 20, 0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: 170,
                        height: 6,
                        borderRadius: 999,
                        backgroundColor: '#E8ECE9',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: isHighlighted ? '94%' : '76%',
                          height: '100%',
                          borderRadius: 999,
                          backgroundColor: '#03C913',
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: jetBrainsMono.fontFamily,
                        fontWeight: 600,
                        fontSize: 14,
                        color: '#028A0F',
                      }}
                    >
                      {mod.metric}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
