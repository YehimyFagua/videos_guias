import React from 'react';
import {evolvePath} from '@remotion/paths';
import {CheckCircle2, TrendingUp} from 'lucide-react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {jakarta, jetBrainsMono, V2_COLORS, V2_SAFE} from '../theme';
import {CameraRig} from '../../shared/CameraRig';
import {clampedInterpolate, motionSpring} from '../../shared/curves';
import {SceneDepthDecor} from '../components/SceneDepthDecor';

const CHART_CURVE =
  'M 28 178 C 140 172, 230 134, 340 112 C 460 88, 560 54, 704 20';
const CHART_AREA = `${CHART_CURVE} L 704 188 L 28 188 Z`;

const HOURS = [
  {label: '12am', h: 30},
  {label: '2am', h: 60},
  {label: '4am', h: 82},
  {label: '6am', h: 98},
];

const MICRO_KPIS = [
  {label: '34 pedidos hoy', delay: 4},
  {label: 'Respuesta 3s', delay: 9},
  {label: '99.9% activo', delay: 14},
];

const FEED = [
  {text: '02:14 AM · Pago Nequi +$189.000', delay: 14},
  {text: 'Stock -3 uds descontado', delay: 26},
  {text: 'Factura #1042 enviada', delay: 38},
];

const CONFIRM_PULSES = [
  {label: '+1 ✓', x: 350, y: 88, start: 60},
  {label: 'Pago ✓', x: 515, y: 54, start: 70},
  {label: 'Escala ↑', x: 630, y: 18, start: 80},
];

export const Beat5Stats247V6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const curveProgress = clampedInterpolate(frame, [0, 82], [0.22, 1], 'agile');
  const curveEvolved = evolvePath(curveProgress, CHART_CURVE);

  const scalePulse = motionSpring(frame, fps, 68, 'agile');

  const tipX = 28 + curveProgress * (704 - 28);
  const tipY = 178 - curveProgress * (178 - 20);
  const salesPct = Math.round(24 + 160 * curveProgress);

  return (
    <AbsoluteFill>
      <SceneDepthDecor scene="stats" />

      {/* Moved ~40px higher (top: 325px) with 3 compact micro-KPIs above stats card */}
      <CameraRig
        profile="agile"
        poses={[
          {at: 0, zoom: 1.0, x: 0, y: 0},
          {at: 52, zoom: 1.015, x: 0, y: -2},
          {at: 139, zoom: 1.03, x: 0, y: -6},
        ]}
      >
        <AbsoluteFill
          style={{
            padding: `325px 110px 445px ${V2_SAFE.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 14,
          }}
        >
          {/* Compact row of 3 micro-KPIs directly above Ventas nocturnas automáticas */}
          <div
            style={{
              width: 810,
              display: 'flex',
              gap: 12,
            }}
          >
            {MICRO_KPIS.map((kpi, idx) => {
              const s = motionSpring(frame, fps, kpi.delay, 'agile');
              return (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    borderRadius: 16,
                    backgroundColor: '#FFFFFF',
                    border: '1px solid rgba(3, 201, 19, 0.28)',
                    boxShadow: '0 10px 24px rgba(15, 23, 20, 0.06)',
                    padding: '12px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 7,
                    opacity: s,
                    transform: `translate3d(0, ${((1 - s) * 12).toFixed(1)}px, 0)`,
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      backgroundColor: '#03C913',
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: jetBrainsMono.fontFamily,
                      fontWeight: 700,
                      fontSize: 15,
                      color: '#0F1714',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {kpi.label}
                  </span>
                </div>
              );
            })}
          </div>
          {/* Stats Card with initial curve visible from frame 0 */}
          <div
            style={{
              width: 810,
              borderRadius: 28,
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(15, 23, 20, 0.09)',
              boxShadow:
                '0 28px 66px rgba(15, 23, 20, 0.10), 0 8px 22px rgba(15, 23, 20, 0.04)',
              padding: '22px 26px',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              position: 'relative',
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span
                style={{
                  fontFamily: jakarta.fontFamily,
                  fontWeight: 800,
                  fontSize: 22,
                  color: '#0F1714',
                }}
              >
                Ventas nocturnas automáticas
              </span>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 15px',
                  borderRadius: 999,
                  backgroundColor: '#0F1714',
                  transform: `scale(${(1 + scalePulse * 0.06).toFixed(4)})`,
                }}
              >
                <TrendingUp size={16} color={V2_COLORS.greenMint} />
                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 600,
                    fontSize: 16,
                    color: V2_COLORS.greenMint,
                  }}
                >
                  +{salesPct}% ventas
                </span>
              </div>
            </div>

            <div style={{position: 'relative', width: 750, height: 225}}>
              <svg width={750} height={225} viewBox="0 0 750 225" fill="none">
                <defs>
                  <linearGradient id="v6RefAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#03C913" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#03C913" stopOpacity="0.01" />
                  </linearGradient>
                  <clipPath id="v6RefAreaReveal">
                    <rect
                      x="0"
                      y="0"
                      width={Math.round(750 * curveProgress)}
                      height="225"
                    />
                  </clipPath>
                </defs>

                {[50, 105, 160, 210].map((y) => (
                  <line
                    key={y}
                    x1={20}
                    y1={y}
                    x2={725}
                    y2={y}
                    stroke="rgba(15, 23, 20, 0.07)"
                    strokeWidth={1}
                  />
                ))}

                <path
                  d={CHART_AREA}
                  fill="url(#v6RefAreaGrad)"
                  clipPath="url(#v6RefAreaReveal)"
                />

                <path
                  d={CHART_CURVE}
                  stroke={V2_COLORS.green}
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeDasharray={curveEvolved.strokeDasharray}
                  strokeDashoffset={curveEvolved.strokeDashoffset}
                />

                <circle cx={tipX} cy={tipY} r={7} fill="#028A0F" />
              </svg>

              {CONFIRM_PULSES.map((pulse, idx) => {
                const s = motionSpring(frame, fps, pulse.start, 'agile');
                const floatUp = clampedInterpolate(
                  frame,
                  [pulse.start, pulse.start + 42],
                  [0, -14],
                  'calm',
                );
                if (s <= 0.01) {
                  return null;
                }
                return (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      left: pulse.x,
                      top: pulse.y,
                      padding: '4px 10px',
                      borderRadius: 999,
                      backgroundColor: '#ECFDF5',
                      border: '1px solid rgba(3, 201, 19, 0.35)',
                      fontFamily: jetBrainsMono.fontFamily,
                      fontWeight: 700,
                      fontSize: 13,
                      color: '#028A0F',
                      opacity: s,
                      transform: `translate3d(0, ${floatUp.toFixed(1)}px, 0) scale(${(0.85 + s * 0.15).toFixed(3)})`,
                    }}
                  >
                    {pulse.label}
                  </div>
                );
              })}

              <div
                style={{
                  position: 'absolute',
                  left: 34,
                  bottom: 4,
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: 28,
                }}
              >
                {HOURS.map((bar, idx) => {
                  const barScale = clampedInterpolate(
                    frame,
                    [4 + idx * 5, 36 + idx * 5],
                    [0.35, 1],
                    'agile',
                  );
                  return (
                    <div
                      key={bar.label}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 3,
                      }}
                    >
                      <div
                        style={{
                          width: 18,
                          height: Math.round(bar.h * 0.28 * barScale),
                          borderRadius: 6,
                          backgroundColor: 'rgba(3, 201, 19, 0.30)',
                        }}
                      />
                      <span
                        style={{
                          fontFamily: jetBrainsMono.fontFamily,
                          fontWeight: 600,
                          fontSize: 12,
                          color: '#334155',
                        }}
                      >
                        {bar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3 Staggered nocturnal feed items with crisp dark typography */}
          <div
            style={{
              width: 810,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {FEED.map((item, idx) => {
              const s = motionSpring(frame, fps, item.delay, 'agile');
              return (
                <div
                  key={idx}
                  style={{
                    borderRadius: 16,
                    backgroundColor: idx === 0 ? '#FFFFFF' : '#ECFDF5',
                    border: `1px solid ${
                      idx === 0 ? 'rgba(15, 23, 20, 0.10)' : 'rgba(3, 201, 19, 0.32)'
                    }`,
                    padding: '13px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    opacity: s,
                    transform: `translate3d(0, ${((1 - s) * 14).toFixed(1)}px, 0)`,
                  }}
                >
                  <CheckCircle2 size={20} color="#028A0F" strokeWidth={2} />
                  <span
                    style={{
                      fontFamily: jakarta.fontFamily,
                      fontWeight: 800,
                      fontSize: 19,
                      color: '#0F1714',
                      transform: 'rotate(0.03deg)',
                    }}
                  >
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Rising "Escala hoy" momentum pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '11px 24px',
              borderRadius: 999,
              backgroundColor: '#0F1714',
              boxShadow: '0 16px 34px rgba(15, 23, 20, 0.18)',
              opacity: scalePulse,
              transform: `translate3d(0, ${((1 - scalePulse) * 16).toFixed(1)}px, 0) scale(${(0.94 + scalePulse * 0.06).toFixed(4)})`,
            }}
          >
            <TrendingUp size={21} color={V2_COLORS.greenMint} />
            <span
              style={{
                fontFamily: jakarta.fontFamily,
                fontWeight: 800,
                fontSize: 23,
                color: '#FFFFFF',
                transform: 'rotate(0.03deg)',
              }}
            >
              Escala hoy
            </span>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
