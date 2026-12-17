import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {jakarta, jetBrainsMono, V2_COLORS, V2_SAFE} from '../theme';
import {CameraRig} from '../../shared/CameraRig';
import {clampedInterpolate, motionSpring} from '../../shared/curves';
import {SceneDepthDecor} from '../components/SceneDepthDecor';

export const Beat1PainV6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const headerIn = clampedInterpolate(frame, [0, 12], [0, 1], 'agile');
  const dotPulse = 0.6 + (Math.sin(((frame % 20) / 20) * Math.PI * 2) + 1) * 0.2;

  const b1 = motionSpring(frame, fps, 2, 'agile');
  const b2 = motionSpring(frame, fps, 11, 'agile');
  const b3 = motionSpring(frame, fps, 30, 'agile');
  const b4 = motionSpring(frame, fps, 42, 'agile');

  const typedDone = frame >= 28;
  const typingExpand = clampedInterpolate(frame, [26, 34], [0, 1], 'agile');

  const converge = clampedInterpolate(frame, [80, 96], [0, 1], 'agile');
  const exitScale = 1 - converge * 0.35;
  const exitOpacity = 1 - converge * 0.9;

  return (
    <AbsoluteFill>
      <SceneDepthDecor scene="pain" opacity={exitOpacity} />

      {/* Top Header lowered slightly (top: 256px) to close vertical gap */}
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <div
          style={{
            position: 'absolute',
            top: 256,
            left: 72,
            right: 110,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            opacity: headerIn * exitOpacity,
            transform: `translate3d(0, ${((1 - headerIn) * 16 - converge * 14).toFixed(1)}px, 0)`,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 15px',
              borderRadius: 999,
              backgroundColor: '#FEF2F2',
              border: '1px solid rgba(225, 29, 72, 0.28)',
              boxShadow: '0 6px 16px rgba(225, 29, 72, 0.08)',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#E11D48',
                opacity: dotPulse,
              }}
            />
            <span
              style={{
                fontFamily: jetBrainsMono.fontFamily,
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: '0.04em',
                color: '#E11D48',
              }}
            >
              MODO MANUAL
            </span>
          </div>

          <div
            style={{
              fontFamily: jakarta.fontFamily,
              fontWeight: 800,
              fontSize: 54,
              lineHeight: 1.18,
              letterSpacing: '-0.03em',
              color: '#0F1714',
              textAlign: 'center',
              transform: 'rotate(0.03deg)',
            }}
          >
            ¿Ventas <span style={{color: '#E11D48'}}>sin orden?</span>
          </div>

          <span
            style={{
              fontFamily: jetBrainsMono.fontFamily,
              fontWeight: 600,
              fontSize: 15,
              color: '#64748B',
              transform: 'rotate(0.03deg)',
            }}
          >
            14 chats · 3 sin responder
          </span>
        </div>
      </AbsoluteFill>

      <CameraRig
        profile="agile"
        poses={[
          {at: 0, zoom: 1.02, x: 0, y: 4},
          {at: 28, zoom: 1.0, x: 0, y: 0},
          {at: 80, zoom: 1.02, x: 0, y: -4},
          {at: 96, zoom: 1.06, x: 0, y: -8},
        ]}
      >
        <AbsoluteFill
          style={{
            padding: `335px ${V2_SAFE.right}px ${V2_SAFE.stageBottom}px ${V2_SAFE.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 740,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 20,
              opacity: exitOpacity,
              transform: `scale(${(exitScale * 1.15).toFixed(4)})`,
            }}
          >
            {/* Background blurred spreadsheet + unread pill (depth context from frame 0) */}
            <div
              style={{
                position: 'absolute',
                left: 18,
                top: -36,
                width: 470,
                borderRadius: 18,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid rgba(239, 68, 68, 0.35)',
                padding: '12px 16px',
                opacity: 0.35,
                filter: 'blur(2px)',
                transform: 'rotate(-5deg)',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            >
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1.2fr', gap: 8, fontFamily: jetBrainsMono.fontFamily, fontSize: 12, color: '#64748B'}}>
                <span>A · Café</span>
                <span>B · Stock</span>
                <span style={{color: '#DC2626', fontWeight: 700}}>#REF! Error</span>
              </div>
              <div style={{marginTop: 6, height: 10, width: '78%', borderRadius: 4, backgroundColor: '#FEE2E2'}} />
            </div>

            <div
              style={{
                position: 'absolute',
                right: 10,
                top: -28,
                padding: '7px 14px',
                borderRadius: 999,
                backgroundColor: '#FEE2E2',
                border: '1px solid rgba(225, 29, 72, 0.4)',
                fontFamily: jetBrainsMono.fontFamily,
                fontWeight: 700,
                fontSize: 12,
                color: '#B91C1C',
                opacity: 0.38,
                filter: 'blur(1.8px)',
                transform: 'rotate(3deg)',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            >
              3 pedidos sin responder
            </div>

            {/* 1. Left White WhatsApp Bubble with circular avatar + timestamp */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                alignSelf: 'flex-start',
                maxWidth: '88%',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.08)',
                borderRadius: '24px 24px 24px 6px',
                padding: '16px 20px',
                boxShadow:
                  '0 20px 44px rgba(15, 23, 20, 0.08), 0 4px 12px rgba(15, 23, 20, 0.04)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                opacity: b1,
                transform: `translate3d(${(converge * 70).toFixed(1)}px, ${((1 - b1) * 24 + converge * 70).toFixed(1)}px, 0) scale(${(0.92 + b1 * 0.08).toFixed(3)})`,
              }}
            >
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  backgroundColor: '#ECFDF5',
                  border: '1px solid rgba(3, 201, 19, 0.35)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: jakarta.fontFamily,
                  fontWeight: 800,
                  fontSize: 13,
                  color: '#028A0F',
                  flexShrink: 0,
                }}
              >
                CR
              </span>
              <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                <span
                  style={{
                    fontFamily: jakarta.fontFamily,
                    fontWeight: 700,
                    fontSize: 25,
                    lineHeight: 1.24,
                    color: '#0F1714',
                    letterSpacing: '-0.02em',
                    transform: 'rotate(0.03deg)',
                  }}
                >
                  “¿Precio y envío hoy?”
                </span>
                <span style={{fontFamily: jetBrainsMono.fontFamily, fontSize: 11, color: '#64748B'}}>
                  WhatsApp · 11:42 p. m.
                </span>
              </div>
              <span
                style={{
                  fontFamily: jetBrainsMono.fontFamily,
                  fontWeight: 600,
                  fontSize: 13,
                  color: '#041407',
                  backgroundColor: V2_COLORS.whatsapp,
                  padding: '5px 11px',
                  borderRadius: 999,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                WA · 14
              </span>
            </div>

            {/* 2. Right Soft-Green Bubble */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                alignSelf: 'flex-end',
                minWidth: Math.round(132 + typingExpand * 390),
                backgroundColor: '#ECFDF3',
                border: '1px solid rgba(3, 201, 19, 0.28)',
                borderRadius: '24px 24px 6px 24px',
                padding: '17px 22px',
                boxShadow:
                  '0 20px 44px rgba(3, 201, 19, 0.09), 0 4px 12px rgba(15, 23, 20, 0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: typedDone ? 'flex-start' : 'center',
                opacity: b2,
                transform: `translate3d(${(-converge * 70).toFixed(1)}px, ${((1 - b2) * 24 + converge * 24).toFixed(1)}px, 0) scale(${(0.92 + b2 * 0.08).toFixed(3)})`,
              }}
            >
              {!typedDone ? (
                <div style={{display: 'flex', alignItems: 'center', gap: 10, height: 32}}>
                  {[0, 1, 2].map((dotIdx) => {
                    const bounce = Math.sin((frame - 11 - dotIdx * 3) * 0.55);
                    return (
                      <span
                        key={dotIdx}
                        style={{
                          width: 11,
                          height: 11,
                          borderRadius: '50%',
                          backgroundColor: '#03C913',
                          opacity: 0.6 + (bounce + 1) * 0.2,
                          transform: `translate3d(0, ${(-bounce * 5).toFixed(1)}px, 0)`,
                          display: 'inline-block',
                        }}
                      />
                    );
                  })}
                </div>
              ) : (
                <span
                  style={{
                    fontFamily: jakarta.fontFamily,
                    fontWeight: 700,
                    fontSize: 24,
                    lineHeight: 1.24,
                    color: '#0F1714',
                    letterSpacing: '-0.02em',
                    opacity: clampedInterpolate(frame, [28, 34], [0.2, 1], 'agile'),
                    transform: 'rotate(0.03deg)',
                  }}
                >
                  “Ya te pasé el Nequi por acá...”
                </span>
              )}
            </div>

            {/* 3. Left White IG Bubble with avatar + timestamp */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                alignSelf: 'flex-start',
                maxWidth: '88%',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.08)',
                borderRadius: '24px 24px 24px 6px',
                padding: '16px 20px',
                boxShadow:
                  '0 20px 44px rgba(15, 23, 20, 0.08), 0 4px 12px rgba(15, 23, 20, 0.04)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                opacity: b3,
                transform: `translate3d(${(converge * 65).toFixed(1)}px, ${((1 - b3) * 24 - converge * 24).toFixed(1)}px, 0) scale(${(0.92 + b3 * 0.08).toFixed(3)})`,
              }}
            >
              <span
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background:
                    'linear-gradient(135deg, #F58529 0%, #DD2A7B 55%, #8134AF 100%)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: jetBrainsMono.fontFamily,
                  fontWeight: 700,
                  fontSize: 12,
                  color: '#FFFFFF',
                  flexShrink: 0,
                }}
              >
                IG
              </span>
              <div style={{display: 'flex', flexDirection: 'column', gap: 2}}>
                <span
                  style={{
                    fontFamily: jakarta.fontFamily,
                    fontWeight: 700,
                    fontSize: 25,
                    lineHeight: 1.24,
                    color: '#0F1714',
                    letterSpacing: '-0.02em',
                    transform: 'rotate(0.03deg)',
                  }}
                >
                  “¿Tienen disponible en 500g?”
                </span>
                <span style={{fontFamily: jetBrainsMono.fontFamily, fontSize: 11, color: '#64748B'}}>
                  @cliente.store · 11:42 p. m.
                </span>
              </div>
            </div>

            {/* 4. Coral Excel Alert Pill */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                alignSelf: 'center',
                backgroundColor: '#FEF2F2',
                border: '1.5px solid #EF4444',
                borderRadius: 999,
                padding: '13px 24px',
                boxShadow: '0 16px 36px rgba(239, 68, 68, 0.14)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 11,
                opacity: b4,
                transform: `translate3d(0, ${((1 - b4) * 22 - converge * 75).toFixed(1)}px, 0) scale(${(0.92 + b4 * 0.08).toFixed(3)})`,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#EF4444',
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  fontFamily: jetBrainsMono.fontFamily,
                  fontWeight: 600,
                  fontSize: 20,
                  color: '#B91C1C',
                  transform: 'rotate(0.03deg)',
                }}
              >
                Excel · #REF! Stock descuadrado
              </span>
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
