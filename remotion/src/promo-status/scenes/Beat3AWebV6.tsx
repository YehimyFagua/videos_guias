import React from 'react';
import {
  CheckCircle2,
  Code2,
  Gauge,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cursor} from '../../components/remocn/cursor';
import {useCursorPath} from '../../components/remocn/use-cursor-path';
import {jakarta, jetBrainsMono, V2_COLORS, V2_SAFE} from '../theme';
import {CameraRig} from '../../shared/CameraRig';
import {clampedInterpolate, motionSpring} from '../../shared/curves';
import {SceneDepthDecor} from '../components/SceneDepthDecor';

const SERVICES = [
  {title: 'Diseño UI', desc: 'Interfaces de conversión', Icon: Sparkles},
  {title: 'Embudo claro', desc: 'Captación automatizada', Icon: Layers},
  {title: 'Velocidad 99', desc: 'SEO técnico optimizado', Icon: Gauge},
];

export const Beat3AWebV6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const cardIn = motionSpring(frame, fps, 2, 'agile');
  const microScroll = clampedInterpolate(frame, [16, 52], [0, -22], 'calm');

  const cursorStyle = useCursorPath([
    {at: 6, x: 560, y: 380, duration: 1},
    {at: 21, x: 205, y: 256, duration: 14, click: true, easing: 'out'},
    {at: 48, x: 265, y: 310, duration: 20},
  ]);

  const ctaActive = frame >= 18;
  const hoverGlow = clampedInterpolate(frame, [16, 25], [0, 1], 'agile');
  const popChip1 = motionSpring(frame, fps, 14, 'agile');
  const popChip2 = motionSpring(frame, fps, 16, 'agile');

  return (
    <AbsoluteFill>
      <SceneDepthDecor scene="web" actionTriggered={ctaActive} actionFrame={18} />

      {/* Moved ~40px higher and scaled ~1.06 to tighten gap below Páginas web */}
      <CameraRig
        profile="agile"
        poses={[
          {at: 0, zoom: 1.0, x: 14, y: 6},
          {at: 20, zoom: 1.02, x: 0, y: 0},
          {at: 60, zoom: 1.04, x: -14, y: -4},
        ]}
      >
        <AbsoluteFill
          style={{
            padding: `295px 110px 445px ${V2_SAFE.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            perspective: 1200,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 830,
              transform: `scale(${(0.99 + cardIn * 0.07).toFixed(4)})`,
              opacity: cardIn,
            }}
          >
            {/* High-Impact 2.5D Modern Corporate Agency Web */}
            <div
              style={{
                position: 'relative',
                width: 830,
                borderRadius: 28,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.09)',
                boxShadow:
                  '0 44px 96px rgba(15, 23, 20, 0.13), 0 10px 26px rgba(15, 23, 20, 0.06)',
                overflow: 'hidden',
                transform: `rotateX(3deg) rotateY(-4deg) scale(${(0.94 + cardIn * 0.06).toFixed(4)})`,
                opacity: cardIn,
              }}
            >
              {/* Clean Browser Bar */}
              <div
                style={{
                  padding: '13px 22px',
                  backgroundColor: '#F8FAF9',
                  borderBottom: '1px solid rgba(15, 23, 20, 0.07)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <span style={{width: 9, height: 9, borderRadius: '50%', backgroundColor: '#CBD5E1'}} />
                  <span style={{width: 9, height: 9, borderRadius: '50%', backgroundColor: '#CBD5E1'}} />
                  <span
                    style={{
                      fontFamily: jetBrainsMono.fontFamily,
                      fontWeight: 600,
                      fontSize: 14,
                      color: '#475569',
                      marginLeft: 6,
                    }}
                  >
                    estudio-aura.co
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 600,
                    fontSize: 12,
                    color: '#028A0F',
                    backgroundColor: '#ECFDF5',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  HTTPS · 99/100
                </span>
              </div>

              <div
                style={{
                  padding: '22px 26px 26px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                  transform: `translate3d(0, ${microScroll.toFixed(1)}px, 0)`,
                }}
              >
                {/* Real Web Top Navbar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 8,
                        backgroundColor: '#0F1714',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 3,
                          backgroundColor: '#03C913',
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: jakarta.fontFamily,
                        fontWeight: 800,
                        fontSize: 18,
                        color: '#0F1714',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      AURA
                    </span>
                  </div>

                  <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                    <span style={{fontFamily: jakarta.fontFamily, fontWeight: 600, fontSize: 14, color: '#475569'}}>
                      Servicios
                    </span>
                    <span style={{fontFamily: jakarta.fontFamily, fontWeight: 600, fontSize: 14, color: '#475569'}}>
                      Casos
                    </span>
                    <span
                      style={{
                        fontFamily: jakarta.fontFamily,
                        fontWeight: 700,
                        fontSize: 13,
                        color: '#0F1714',
                        padding: '6px 13px',
                        borderRadius: 999,
                        border: '1px solid rgba(15, 23, 20, 0.14)',
                      }}
                    >
                      Demo
                    </span>
                  </div>
                </div>

                {/* Modern Split Hero: Left Text + CTA | Right Dark/Emerald Metric Card */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1.15fr 0.85fr',
                    gap: 18,
                    alignItems: 'stretch',
                  }}
                >
                  {/* Left Column */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 14,
                    }}
                  >
                    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          padding: '4px 10px',
                          borderRadius: 999,
                          backgroundColor: '#F1F5F9',
                          fontFamily: jetBrainsMono.fontFamily,
                          fontWeight: 600,
                          fontSize: 11,
                          color: '#0F1714',
                        }}
                      >
                        WEB CORPORATIVA
                      </span>
                      <div
                        style={{
                          fontFamily: jakarta.fontFamily,
                          fontWeight: 800,
                          fontSize: 38,
                          lineHeight: 1.1,
                          letterSpacing: '-0.03em',
                          color: '#0F1714',
                          transform: 'rotate(0.03deg)',
                        }}
                      >
                        Impulsa tu marca hoy
                      </div>
                      <div
                        style={{
                          fontFamily: jakarta.fontFamily,
                          fontWeight: 500,
                          fontSize: 15,
                          lineHeight: 1.38,
                          color: '#475569',
                        }}
                      >
                        Diseño rápido, medible y enfocado en ventas reales.
                      </div>
                    </div>

                    <div
                      style={{
                        alignSelf: 'flex-start',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '13px 20px',
                        borderRadius: 14,
                        backgroundColor: '#03C913',
                        color: '#041407',
                        boxShadow:
                          hoverGlow > 0.4
                            ? '0 16px 32px rgba(3, 201, 19, 0.34)'
                            : '0 10px 22px rgba(3, 201, 19, 0.22)',
                        transform: `scale(${(1 + hoverGlow * 0.04).toFixed(3)})`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: jakarta.fontFamily,
                          fontWeight: 800,
                          fontSize: 16,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Solicitar propuesta →
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Rich Dark/Emerald Visual Card */}
                  <div
                    style={{
                      borderRadius: 20,
                      background:
                        'linear-gradient(155deg, #0B1611 0%, #102B1C 62%, #091811 100%)',
                      border: '1px solid rgba(3, 201, 19, 0.32)',
                      padding: '18px 18px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                      boxShadow: '0 18px 40px rgba(11, 22, 17, 0.22)',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        right: -30,
                        top: -30,
                        width: 120,
                        height: 120,
                        borderRadius: '50%',
                        backgroundColor: 'rgba(3, 201, 19, 0.22)',
                        filter: 'blur(26px)',
                      }}
                    />

                    <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                      <span
                        style={{
                          fontFamily: jetBrainsMono.fontFamily,
                          fontSize: 11,
                          color: '#86EFAC',
                        }}
                      >
                        LIVE METRICS
                      </span>
                      <TrendingUp size={16} color="#4ADE80" />
                    </div>

                    <div>
                      <div
                        style={{
                          fontFamily: jakarta.fontFamily,
                          fontWeight: 800,
                          fontSize: 32,
                          color: '#FFFFFF',
                          letterSpacing: '-0.03em',
                          lineHeight: 1.1,
                        }}
                      >
                        +3.4x
                      </div>
                      <div
                        style={{
                          fontFamily: jakarta.fontFamily,
                          fontWeight: 600,
                          fontSize: 14,
                          color: '#A7F3D0',
                        }}
                      >
                        conversiones
                      </div>
                    </div>

                    {/* Mini Glass Chart */}
                    <svg width="100%" height={58} viewBox="0 0 240 58" fill="none">
                      <defs>
                        <linearGradient id="auraHeroGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#03C913" stopOpacity="0.42" />
                          <stop offset="100%" stopColor="#03C913" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 4 48 C 52 44, 86 30, 128 28 C 166 26, 196 14, 236 6 L 236 56 L 4 56 Z"
                        fill="url(#auraHeroGrad)"
                      />
                      <path
                        d="M 4 48 C 52 44, 86 30, 128 28 C 166 26, 196 14, 236 6"
                        stroke="#4ADE80"
                        strokeWidth={3}
                        strokeLinecap="round"
                      />
                      <circle cx={236} cy={6} r={4} fill="#FFFFFF" />
                    </svg>
                  </div>
                </div>

                {/* 3 Service Mini-Blocks */}
                <div style={{display: 'flex', gap: 12}}>
                  {SERVICES.map((srv, idx) => {
                    const Icon = srv.Icon;
                    const s = motionSpring(frame, fps, 6 + idx * 4, 'agile');
                    return (
                      <div
                        key={srv.title}
                        style={{
                          flex: 1,
                          borderRadius: 16,
                          backgroundColor: '#F9FBFA',
                          border: '1px solid rgba(15, 23, 20, 0.08)',
                          padding: '14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                          opacity: s,
                          transform: `translate3d(0, ${((1 - s) * 12).toFixed(1)}px, 0)`,
                        }}
                      >
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 10,
                            backgroundColor: '#FFFFFF',
                            border: '1px solid rgba(15, 23, 20, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Icon size={17} color="#028A0F" strokeWidth={1.85} />
                        </div>
                        <span
                          style={{
                            fontFamily: jakarta.fontFamily,
                            fontWeight: 800,
                            fontSize: 16,
                            color: '#0F1714',
                          }}
                        >
                          {srv.title}
                        </span>
                        <span
                          style={{
                            fontFamily: jakarta.fontFamily,
                            fontWeight: 600,
                            fontSize: 13,
                            color: '#475569',
                          }}
                        >
                          {srv.desc}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {frame >= 6 && (
                <Cursor
                  style={cursorStyle}
                  variant="pointer"
                  size={34}
                  rippleColor={V2_COLORS.green}
                />
              )}
            </div>

            {/* Pop-out Chip 1 */}
            <div
              style={{
                position: 'absolute',
                right: -10,
                top: -28,
                padding: '11px 18px',
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.09)',
                boxShadow:
                  '0 18px 40px rgba(15, 23, 20, 0.12), 0 4px 10px rgba(15, 23, 20, 0.05)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                opacity: popChip1,
                transform: `translate3d(${((1 - popChip1) * -36).toFixed(1)}px, ${((1 - popChip1) * 30).toFixed(1)}px, 0) scale(${(0.75 + popChip1 * 0.25).toFixed(3)})`,
              }}
            >
              <Code2 size={18} color="#028A0F" strokeWidth={1.85} />
              <span
                style={{
                  fontFamily: jetBrainsMono.fontFamily,
                  fontWeight: 600,
                  fontSize: 15,
                  color: '#0F1714',
                }}
              >
                Código limpio
              </span>
            </div>

            {/* Pop-out Chip 2 */}
            <div
              style={{
                position: 'absolute',
                left: 20,
                bottom: -26,
                padding: '11px 18px',
                borderRadius: 999,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(3, 201, 19, 0.34)',
                boxShadow:
                  '0 18px 40px rgba(3, 201, 19, 0.14), 0 4px 10px rgba(15, 23, 20, 0.05)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                opacity: popChip2,
                transform: `translate3d(${((1 - popChip2) * 36).toFixed(1)}px, ${((1 - popChip2) * -30).toFixed(1)}px, 0) scale(${(0.75 + popChip2 * 0.25).toFixed(3)})`,
              }}
            >
              <CheckCircle2 size={18} color="#03C913" strokeWidth={1.85} />
              <span
                style={{
                  fontFamily: jetBrainsMono.fontFamily,
                  fontWeight: 600,
                  fontSize: 15,
                  color: '#028A0F',
                }}
              >
                99/100 · SEO ✓
              </span>
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
