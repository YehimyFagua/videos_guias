import React from 'react';
import {evolvePath} from '@remotion/paths';
import {
  Boxes,
  CheckCircle2,
  GraduationCap,
  Plane,
  Receipt,
} from 'lucide-react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cursor} from '../../components/remocn/cursor';
import {useCursorPath} from '../../components/remocn/use-cursor-path';
import {jakarta, jetBrainsMono, V2_COLORS, V2_SAFE} from '../theme';
import {CameraRig} from '../../shared/CameraRig';
import {clampedInterpolate, motionSpring} from '../../shared/curves';
import {SceneDepthDecor} from '../components/SceneDepthDecor';

const CIRCUIT_PATHS = [
  'M 415 330 C 310 280, 220 245, 198 206',
  'M 415 330 C 520 280, 610 245, 630 218',
  'M 415 402 C 310 445, 220 475, 206 516',
  'M 415 402 C 520 445, 610 475, 630 528',
];

const DAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

export const Beat4SoftwareV6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Beat 4 starts at global 356; cursor clicks Automatizado at local 41 (= global strongHit 397)
  const cursorStyle = useCursorPath([
    {at: 10, x: 520, y: 440, duration: 1},
    {at: 41, x: 632, y: 366, duration: 18, click: true, easing: 'out'},
    {at: 84, x: 660, y: 420, duration: 22},
  ]);

  const isOn = frame >= 41;
  const toggleProgress = clampedInterpolate(frame, [38, 48], [0, 1], 'agile');
  const thumbX = 4 + toggleProgress * 34;

  const pullBack = clampedInterpolate(frame, [41, 56], [1, 0.85], 'agile');
  const circuitProgress = clampedInterpolate(frame, [42, 72], [0, 1], 'agile');

  const s1 = isOn ? motionSpring(frame, fps, 44, 'agile') : 0;
  const s2 = isOn ? motionSpring(frame, fps, 49, 'agile') : 0;
  const s3 = isOn ? motionSpring(frame, fps, 54, 'agile') : 0;
  const s4 = isOn ? motionSpring(frame, fps, 59, 'agile') : 0;

  return (
    <AbsoluteFill>
      <SceneDepthDecor scene="software" actionTriggered={isOn} actionFrame={41} />

      {/* Raised ~45px and scaled ~10% (1.08) for tighter vertical balance */}
      <CameraRig
        profile="agile"
        poses={[
          {at: 0, zoom: 1.02, x: 0, y: 4},
          {at: 41, zoom: 1.03, x: 0, y: 0},
          {at: 74, zoom: 0.99, x: 0, y: 0},
          {at: 139, zoom: 1.02, x: 0, y: -4},
        ]}
      >
        <AbsoluteFill
          style={{
            padding: `315px 110px 445px ${V2_SAFE.left}px`,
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
              height: 730,
              transform: 'scale(1.08)',
              transformOrigin: 'center center',
            }}
          >
            <svg
              width={830}
              height={730}
              viewBox="0 0 830 730"
              fill="none"
              style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
            >
              {CIRCUIT_PATHS.map((d, idx) => {
                const evolved = evolvePath(circuitProgress, d);
                return (
                  <path
                    key={idx}
                    d={d}
                    stroke="#03C913"
                    strokeWidth={3.2}
                    strokeLinecap="round"
                    strokeOpacity={isOn ? 0.72 : 0}
                    strokeDasharray={evolved.strokeDasharray}
                    strokeDashoffset={evolved.strokeDashoffset}
                  />
                );
              })}
            </svg>

            {/* 1. ALMACÉN: Inventario en vivo · 142 uds + mini stock bars */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 8,
                width: 398,
                borderRadius: 22,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.10)',
                boxShadow:
                  '0 22px 48px rgba(15, 23, 20, 0.10), 0 6px 16px rgba(3, 201, 19, 0.08)',
                padding: '17px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                opacity: s1,
                transform: `rotateY(4deg) scale(${(0.84 + s1 * 0.16).toFixed(3)}) translate3d(0, ${((1 - s1) * 18).toFixed(1)}px, 0)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#ECFDF5',
                      border: '1px solid rgba(3, 201, 19, 0.28)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Boxes size={18} color="#028A0F" strokeWidth={1.9} />
                  </div>
                  <span style={{fontFamily: jetBrainsMono.fontFamily, fontWeight: 700, fontSize: 13, color: '#0F1714'}}>
                    ALMACÉN
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#028A0F',
                    backgroundColor: '#ECFDF5',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  142 uds
                </span>
              </div>

              <span style={{fontFamily: jakarta.fontFamily, fontWeight: 800, fontSize: 21, color: '#0F1714', letterSpacing: '-0.02em'}}>
                Inventario en vivo
              </span>

              <div style={{display: 'flex', flexDirection: 'column', gap: 6}}>
                {[88, 66].map((pct, i) => (
                  <div key={i} style={{height: 7, borderRadius: 999, backgroundColor: '#E8ECE9', overflow: 'hidden'}}>
                    <div
                      style={{
                        width: `${Math.round(pct * s1)}%`,
                        height: '100%',
                        backgroundColor: '#03C913',
                        borderRadius: 999,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* 2. FACTURACIÓN: Factura electrónica #1042 + DIAN / Emitida seal */}
            <div
              style={{
                position: 'absolute',
                left: 432,
                top: 22,
                width: 398,
                borderRadius: 22,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.10)',
                boxShadow:
                  '0 22px 48px rgba(15, 23, 20, 0.10), 0 6px 16px rgba(3, 201, 19, 0.08)',
                padding: '17px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                opacity: s2,
                transform: `rotateY(-4deg) scale(${(0.84 + s2 * 0.16).toFixed(3)}) translate3d(0, ${((1 - s2) * 18).toFixed(1)}px, 0)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#ECFDF5',
                      border: '1px solid rgba(3, 201, 19, 0.28)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Receipt size={18} color="#028A0F" strokeWidth={1.9} />
                  </div>
                  <span style={{fontFamily: jetBrainsMono.fontFamily, fontWeight: 700, fontSize: 13, color: '#0F1714'}}>
                    FACTURACIÓN
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#028A0F',
                    backgroundColor: '#ECFDF5',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  #1042 ✓
                </span>
              </div>

              <span style={{fontFamily: jakarta.fontFamily, fontWeight: 800, fontSize: 21, color: '#0F1714', letterSpacing: '-0.02em'}}>
                Factura electrónica
              </span>

              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 700,
                    fontSize: 12,
                    color: '#028A0F',
                    backgroundColor: '#ECFDF5',
                    border: '1px solid rgba(3, 201, 19, 0.34)',
                    padding: '4px 10px',
                    borderRadius: 8,
                  }}
                >
                  DIAN · Emitida
                </span>
                <CheckCircle2 size={20} color="#03C913" strokeWidth={2} />
              </div>
            </div>

            {/* 3. TURISMO: Reservas & Check-in + mini calendar */}
            <div
              style={{
                position: 'absolute',
                left: 6,
                top: 514,
                width: 398,
                borderRadius: 22,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.10)',
                boxShadow:
                  '0 22px 48px rgba(15, 23, 20, 0.10), 0 6px 16px rgba(3, 201, 19, 0.08)',
                padding: '17px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                opacity: s3,
                transform: `rotateY(4deg) scale(${(0.84 + s3 * 0.16).toFixed(3)}) translate3d(0, ${((1 - s3) * 18).toFixed(1)}px, 0)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#ECFDF5',
                      border: '1px solid rgba(3, 201, 19, 0.28)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Plane size={18} color="#028A0F" strokeWidth={1.9} />
                  </div>
                  <span style={{fontFamily: jetBrainsMono.fontFamily, fontWeight: 700, fontSize: 13, color: '#0F1714'}}>
                    TURISMO
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 700,
                    fontSize: 14,
                    color: '#028A0F',
                    backgroundColor: '#ECFDF5',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  18 hoy
                </span>
              </div>

              <span style={{fontFamily: jakarta.fontFamily, fontWeight: 800, fontSize: 21, color: '#0F1714', letterSpacing: '-0.02em'}}>
                Reservas & Check-in
              </span>

              <div style={{display: 'flex', gap: 6}}>
                {DAYS.map((d, i) => {
                  const active = i === 3 || i === 4;
                  return (
                    <span
                      key={i}
                      style={{
                        flex: 1,
                        textAlign: 'center',
                        padding: '4px 0',
                        borderRadius: 7,
                        fontFamily: jetBrainsMono.fontFamily,
                        fontWeight: 700,
                        fontSize: 12,
                        backgroundColor: active ? '#03C913' : '#F1F5F9',
                        color: active ? '#041407' : '#475569',
                      }}
                    >
                      {d}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* 4. EDUCACIÓN: Plataforma académica + progress bar */}
            <div
              style={{
                position: 'absolute',
                left: 432,
                top: 526,
                width: 398,
                borderRadius: 22,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(15, 23, 20, 0.10)',
                boxShadow:
                  '0 22px 48px rgba(15, 23, 20, 0.10), 0 6px 16px rgba(3, 201, 19, 0.08)',
                padding: '17px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                opacity: s4,
                transform: `rotateY(-4deg) scale(${(0.84 + s4 * 0.16).toFixed(3)}) translate3d(0, ${((1 - s4) * 18).toFixed(1)}px, 0)`,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: '#ECFDF5',
                      border: '1px solid rgba(3, 201, 19, 0.28)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <GraduationCap size={18} color="#028A0F" strokeWidth={1.9} />
                  </div>
                  <span style={{fontFamily: jetBrainsMono.fontFamily, fontWeight: 700, fontSize: 13, color: '#0F1714'}}>
                    EDUCACIÓN
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 700,
                    fontSize: 13,
                    color: '#028A0F',
                    backgroundColor: '#ECFDF5',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  Notas y pagos
                </span>
              </div>

              <span style={{fontFamily: jakarta.fontFamily, fontWeight: 800, fontSize: 21, color: '#0F1714', letterSpacing: '-0.02em'}}>
                Plataforma académica
              </span>

              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <div style={{flex: 1, height: 8, borderRadius: 999, backgroundColor: '#E8ECE9', overflow: 'hidden'}}>
                  <div
                    style={{
                      width: `${Math.round(94 * s4)}%`,
                      height: '100%',
                      backgroundColor: '#03C913',
                      borderRadius: 999,
                    }}
                  />
                </div>
                <span style={{fontFamily: jetBrainsMono.fontFamily, fontWeight: 700, fontSize: 13, color: '#028A0F'}}>
                  94%
                </span>
              </div>
            </div>

            {/* Central Hub Panel with stronger contrast */}
            <div
              style={{
                position: 'absolute',
                left: 415 - 285,
                top: 366 - 54,
                width: 570,
                height: 108,
                borderRadius: 24,
                backgroundColor: isOn ? '#ECFDF5' : '#FFFFFF',
                border: `1.5px solid ${
                  isOn ? '#03C913' : 'rgba(15, 23, 20, 0.12)'
                }`,
                boxShadow: isOn
                  ? '0 26px 56px rgba(3, 201, 19, 0.22)'
                  : '0 26px 56px rgba(15, 23, 20, 0.12)',
                padding: '0 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                transform: `scale(${pullBack.toFixed(4)})`,
              }}
            >
              <div style={{display: 'flex', flexDirection: 'column', gap: 3}}>
                <span
                  style={{
                    fontFamily: jakarta.fontFamily,
                    fontWeight: 800,
                    fontSize: 24,
                    color: '#0F1714',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Digitaliza · Core
                </span>
                <span
                  style={{
                    fontFamily: jetBrainsMono.fontFamily,
                    fontWeight: 700,
                    fontSize: 13,
                    color: isOn ? '#028A0F' : '#475569',
                  }}
                >
                  {isOn ? '4 módulos conectados' : 'Software a tu medida'}
                </span>
              </div>

              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <span
                  style={{
                    fontFamily: jakarta.fontFamily,
                    fontWeight: 800,
                    fontSize: 17,
                    color: isOn ? '#028A0F' : '#475569',
                  }}
                >
                  Automatizado
                </span>
                <div
                  style={{
                    width: 74,
                    height: 38,
                    borderRadius: 999,
                    backgroundColor: isOn ? V2_COLORS.green : '#CBD5E1',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: 0,
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      backgroundColor: '#FFFFFF',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
                      transform: `translate3d(${thumbX.toFixed(1)}px, 0, 0)`,
                    }}
                  />
                </div>
              </div>
            </div>

            {frame >= 4 && (
              <Cursor
                style={cursorStyle}
                variant="pointer"
                size={34}
                rippleColor={V2_COLORS.green}
              />
            )}
          </div>
        </AbsoluteFill>
      </CameraRig>
    </AbsoluteFill>
  );
};
