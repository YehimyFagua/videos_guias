import React from 'react';
import {MessageCircle} from 'lucide-react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cursor} from '../../components/remocn/cursor';
import {useCursorPath} from '../../components/remocn/use-cursor-path';
import {
  instrumentSerif,
  jakarta,
  jetBrainsMono,
  V2_COLORS,
  V2_SAFE,
} from '../theme';
import {CameraRig} from '../../shared/CameraRig';
import {clampedInterpolate, motionSpring} from '../../shared/curves';
import {SceneDepthDecor} from '../components/SceneDepthDecor';

export const Beat6ClosingV6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = motionSpring(frame, fps, 6, 'heavy');
  const ctaSpring = motionSpring(frame, fps, 56, 'agile');

  // Beat 6 starts at global 614; cursor clicks firmly at local 105 (global 719)
  const cursorStyle = useCursorPath([
    {at: 76, x: 585, y: 600, duration: 1},
    {at: 105, x: 390, y: 526, duration: 20, click: true, easing: 'out'},
    {at: 136, x: 565, y: 620, duration: 22, easing: 'out'},
  ]);

  const clicked = frame >= 106;
  const microFlash = clicked
    ? clampedInterpolate(frame, [106, 122], [1, 0], 'agile')
    : 0;
  const rippleProgress = clicked
    ? clampedInterpolate(frame, [106, 132], [0, 1], 'agile')
    : 0;
  const ring1Expand = clicked
    ? clampedInterpolate(frame, [106, 152], [0, 1], 'calm')
    : 0;
  const ring2Expand = clicked
    ? clampedInterpolate(frame, [113, 160], [0, 1], 'calm')
    : 0;
  const ctaScale = (0.92 + ctaSpring * 0.08) * (1 + microFlash * 0.04);

  return (
    <AbsoluteFill>
      <SceneDepthDecor scene="closing" />

      <CameraRig
        profile="heavy"
        poses={[
          {at: 0, zoom: 1.03, x: 0, y: 8},
          {at: 28, zoom: 1.0, x: 0, y: 0},
          {at: 166, zoom: 1.015, x: 0, y: -4},
        ]}
      >
        <AbsoluteFill
          style={{
            padding: `${V2_SAFE.top}px ${V2_SAFE.right}px ${V2_SAFE.stageBottom}px ${V2_SAFE.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Central group scaled ~12% (1.12) for stronger mobile impact */}
          <div
            style={{
              position: 'relative',
              width: 780,
              height: 640,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 26,
              transform: 'scale(1.12)',
              transformOrigin: 'center center',
            }}
          >
            {/* Digitaliza Logo with subtle green halo & 2 ultra-thin expanding concentric rings on CTA click */}
            <div
              style={{
                position: 'relative',
                width: 174,
                height: 174,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {[ring1Expand, ring2Expand].map((rp, idx) =>
                rp > 0 && rp < 1 ? (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      inset: -14,
                      borderRadius: '50%',
                      border: '1px solid rgba(3, 201, 19, 0.42)',
                      opacity: (1 - rp) * 0.72,
                      transform: `scale(${(0.95 + rp * 1.15).toFixed(3)})`,
                      pointerEvents: 'none',
                    }}
                  />
                ) : null,
              )}

              <div
                style={{
                  position: 'absolute',
                  inset: -44,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle, rgba(3, 201, 19, 0.14) 0%, rgba(3, 201, 19, 0) 70%)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  width: 164,
                  height: 164,
                  borderRadius: 36,
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(15, 23, 20, 0.07)',
                  boxShadow:
                    '0 24px 52px rgba(15, 23, 20, 0.11), 0 6px 18px rgba(3, 201, 19, 0.10)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 22,
                  transform: `scale(${(0.88 + logoSpring * 0.12).toFixed(4)})`,
                }}
              >
                <Img
                  src={staticFile('brand/digitaliza-logo.png')}
                  style={{width: '100%', height: '100%', objectFit: 'contain'}}
                />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: jakarta.fontFamily,
                  fontWeight: 800,
                  fontSize: 56,
                  lineHeight: 1.24,
                  letterSpacing: '-0.03em',
                  color: '#0F1714',
                  opacity: clampedInterpolate(frame, [10, 20], [0, 1], 'agile'),
                  transform: `translate3d(0, ${clampedInterpolate(frame, [10, 22], [22, 0], 'agile').toFixed(1)}px, 0) rotate(0.03deg)`,
                }}
              >
                Escala hoy
              </div>
              <div
                style={{
                  fontFamily: instrumentSerif.fontFamily,
                  fontStyle: 'italic',
                  fontWeight: 400,
                  fontSize: 64,
                  lineHeight: 1.24,
                  color: '#028A0F',
                  opacity: clampedInterpolate(frame, [16, 26], [0, 1], 'agile'),
                  transform: `translate3d(0, ${clampedInterpolate(frame, [16, 28], [22, 0], 'agile').toFixed(1)}px, 0) rotate(0.03deg)`,
                }}
              >
                sin improvisar
              </div>
            </div>

            <div
              style={{
                fontFamily: jetBrainsMono.fontFamily,
                fontWeight: 600,
                fontSize: 30,
                color: '#028A0F',
                opacity: clampedInterpolate(frame, [34, 50], [0, 1], 'agile'),
                transform: 'rotate(0.03deg)',
              }}
            >
              digitaliza.com.co
            </div>

            <div style={{position: 'relative', display: 'inline-flex', justifyContent: 'center'}}>
              {rippleProgress > 0 && rippleProgress < 1 && (
                <div
                  style={{
                    position: 'absolute',
                    inset: -6,
                    borderRadius: 26,
                    border: '2px solid #03C913',
                    opacity: (1 - rippleProgress) * 0.72,
                    transform: `scale(${(1 + rippleProgress * 0.16).toFixed(3)})`,
                    pointerEvents: 'none',
                  }}
                />
              )}
              <div
                style={{
                  borderRadius: 20,
                  backgroundColor: V2_COLORS.whatsapp,
                  border: '2px solid #03C913',
                  boxShadow:
                    microFlash > 0
                      ? `0 0 ${Math.round(32 + microFlash * 34)}px rgba(3, 201, 19, 0.50)`
                      : '0 20px 44px rgba(37, 211, 102, 0.28)',
                  padding: '22px 40px',
                  width: 'fit-content',
                  maxWidth: 'none',
                  overflow: 'visible',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  opacity: ctaSpring,
                  transform: `scale(${ctaScale.toFixed(4)})`,
                }}
              >
                <MessageCircle
                  size={28}
                  color="#041407"
                  strokeWidth={2.5}
                  style={{flexShrink: 0}}
                />
                <span
                  style={{
                    fontFamily: jakarta.fontFamily,
                    fontWeight: 800,
                    fontSize: 28,
                    lineHeight: 1.24,
                    color: '#041407',
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Escríbenos hoy
                </span>
                <svg
                  width={24}
                  height={24}
                  viewBox="0 0 24 24"
                  fill="none"
                  style={{flexShrink: 0}}
                >
                  <path
                    d="M5 12H19M13 6L19 12L13 18"
                    stroke="#041407"
                    strokeWidth={2.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {frame >= 74 && (
              <Cursor
                style={cursorStyle}
                variant="pointer"
                size={36}
                rippleColor={V2_COLORS.green}
              />
            )}
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
