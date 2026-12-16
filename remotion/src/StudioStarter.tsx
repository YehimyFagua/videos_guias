import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/PlusJakartaSans';
import {CameraRig} from './shared/CameraRig';
import {DirectionalBlur} from './shared/DirectionalBlur';
import {SafeZoneGuide} from './shared/SafeZoneGuide';
import {TextReveal} from './shared/TextReveal';
import {clampedInterpolate, exitInterpolate, motionSpring} from './shared/curves';

const jakarta = loadFont('normal', {
  weights: ['500', '700', '800'],
  subsets: ['latin'],
});

export const StudioStarter: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enterProgress = motionSpring(frame, fps, 6, 'agile');
  const exitOpacity = exitInterpolate(frame, [132, 148], [1, 0], 'agile');
  const badgeOpacity =
    clampedInterpolate(frame, [6, 22], [0, 1], 'agile') * exitOpacity;

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(168deg, #FAF9F6 0%, #F4F1EA 56%, #E6DEC8 100%)',
        overflow: 'hidden',
      }}
    >
      <CameraRig
        profile="calm"
        poses={[
          {at: 0, zoom: 1.04, x: 0, y: 12},
          {at: 45, zoom: 1.0, x: 0, y: 0},
          {at: 115, zoom: 1.02, x: 0, y: -6},
          {at: 150, zoom: 1.0, x: 0, y: 0},
        ]}
      >
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: '220px 120px 340px 72px',
          }}
        >
          <DirectionalBlur
            getOffsetAtFrame={(f) => ({
              x: clampedInterpolate(f, [4, 24], [180, 0], 'agile'),
              y: 0,
            })}
            strength={0.35}
          >
            <div
              style={{
                opacity: badgeOpacity,
                transform: `scale(${0.92 + enterProgress * 0.08})`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 24,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 148,
                  height: 148,
                  borderRadius: 34,
                  backgroundColor: '#FFFFFF',
                  border: '1px solid rgba(31, 31, 29, 0.12)',
                  boxShadow: '0 20px 44px rgba(31, 31, 29, 0.10)',
                  padding: 24,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Img
                  src={staticFile('brand/digitaliza-logo.png')}
                  style={{width: '100%', height: '100%', objectFit: 'contain'}}
                />
              </div>

              <TextReveal
                text="Studio Starter"
                mode="words"
                delay={10}
                stagger={4}
                style={{
                  fontFamily: jakarta.fontFamily,
                  fontWeight: 800,
                  fontSize: 56,
                  lineHeight: 1.2,
                  letterSpacing: '-0.03em',
                  color: '#1F1F1D',
                }}
              />

              <TextReveal
                text="Base limpia 9:16 lista para construir"
                mode="mask"
                delay={18}
                style={{
                  fontFamily: jakarta.fontFamily,
                  fontWeight: 500,
                  fontSize: 26,
                  lineHeight: 1.25,
                  color: '#5C5A54',
                }}
              />
            </div>
          </DirectionalBlur>
        </AbsoluteFill>
      </CameraRig>

      <SafeZoneGuide studioOnly />
    </AbsoluteFill>
  );
};
