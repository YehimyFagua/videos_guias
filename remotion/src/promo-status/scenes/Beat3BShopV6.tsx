import React from 'react';
import {
  CheckCircle2,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cursor} from '../../components/remocn/cursor';
import {useCursorPath} from '../../components/remocn/use-cursor-path';
import {jakarta, jetBrainsMono, V2_COLORS, V2_SAFE} from '../theme';
import {CameraRig} from '../../shared/CameraRig';
import {clampedInterpolate, motionSpring} from '../../shared/curves';
import {SceneDepthDecor} from '../components/SceneDepthDecor';

export const Beat3BShopV6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Beat 3B starts at global 270; click happens at local 53 (= global strongHit 323)
  const scrollY = clampedInterpolate(frame, [10, 42], [0, -72], 'calm');

  const rotY =
    frame < 24
      ? clampedInterpolate(frame, [0, 24], [-6, 1.5], 'calm')
      : clampedInterpolate(frame, [24, 42], [1.5, 0], 'calm');
  const rotX =
    frame < 24
      ? clampedInterpolate(frame, [0, 24], [4, 1.5], 'calm')
      : clampedInterpolate(frame, [24, 42], [1.5, 0], 'calm');

  // Calibrated Y=527 inside 470x810 phone after -72px scroll lands dead-center inside button
  const cursorStyle = useCursorPath([
    {at: 30, x: 400, y: 710, duration: 1},
    {at: 53, x: 235, y: 527, duration: 18, click: true, easing: 'out'},
    {at: 72, x: 245, y: 532, duration: 12},
    {at: 94, x: 330, y: 700, duration: 18},
  ]);

  const paid = frame >= 54;
  const badge1 = paid ? motionSpring(frame, fps, 54, 'agile') : 0;
  const badge2 = paid ? motionSpring(frame, fps, 57, 'agile') : 0;

  return (
    <AbsoluteFill>
      <SceneDepthDecor scene="shop" actionTriggered={paid} actionFrame={54} />

      {/* Restores exact v4 macro zoom choreography centered cleanly on checkout zone */}
      <CameraRig
        profile="agile"
        poses={[
          {at: 0, zoom: 1.0, x: 0, y: 6},
          {at: 22, zoom: 1.0, x: 0, y: 0},
          {at: 46, zoom: 1.5, x: 20, y: -165},
          {at: 82, zoom: 1.52, x: 20, y: -168},
          {at: 94, zoom: 1.46, x: 10, y: -150},
        ]}
      >
        <AbsoluteFill
          style={{
            padding: `365px 110px 445px ${V2_SAFE.left}px`,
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
              width: 470,
              height: 810,
              borderRadius: 54,
              backgroundColor: '#141916',
              padding: 11,
              border: '1.5px solid rgba(15, 23, 20, 0.14)',
              boxShadow:
                '0 46px 96px rgba(15, 23, 20, 0.22), 0 14px 32px rgba(15, 23, 20, 0.10)',
              transform: `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 43,
                backgroundColor: '#FAF5EC',
                overflow: 'hidden',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Status Bar + Header */}
              <div
                style={{
                  backgroundColor: '#FAF5EC',
                  borderBottom: '1px solid rgba(59, 36, 22, 0.08)',
                  zIndex: 5,
                }}
              >
                <div
                  style={{
                    height: 42,
                    padding: '8px 24px 0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      fontFamily: jetBrainsMono.fontFamily,
                      fontWeight: 600,
                      fontSize: 14,
                      color: '#3B2416',
                    }}
                  >
                    9:41
                  </span>
                  <div
                    style={{
                      width: 110,
                      height: 24,
                      borderRadius: 999,
                      backgroundColor: '#0E1210',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: jetBrainsMono.fontFamily,
                      fontWeight: 600,
                      fontSize: 13,
                      color: '#3B2416',
                    }}
                  >
                    5G
                  </span>
                </div>

                <div
                  style={{
                    padding: '8px 22px 10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      fontFamily: jakarta.fontFamily,
                      fontWeight: 800,
                      fontSize: 18,
                      letterSpacing: '-0.02em',
                      color: '#3B2416',
                    }}
                  >
                    CAFÉ ORIGEN
                  </span>

                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <Search size={18} color="#3B2416" strokeWidth={1.85} />
                    <div style={{position: 'relative', display: 'flex'}}>
                      <ShoppingBag size={19} color="#3B2416" strokeWidth={1.85} />
                      <span
                        style={{
                          position: 'absolute',
                          top: -6,
                          right: -7,
                          width: 16,
                          height: 16,
                          borderRadius: '50%',
                          backgroundColor: V2_COLORS.green,
                          color: '#041407',
                          fontFamily: jetBrainsMono.fontFamily,
                          fontWeight: 600,
                          fontSize: 10,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        1
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Scrollable Complete E-commerce UI */}
              <div style={{flex: 1, overflow: 'hidden'}}>
                <div
                  style={{
                    padding: '12px 20px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    transform: `translate3d(0, ${scrollY.toFixed(1)}px, 0)`,
                  }}
                >
                  <div
                    style={{
                      height: 244,
                      borderRadius: 22,
                      backgroundColor: '#F5F3EE',
                      border: '1px solid rgba(59, 36, 22, 0.10)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <Img
                      src={staticFile('promo-status/cafe-origen.jpg')}
                      style={{
                        width: 244,
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: '50% 54%',
                        maskImage:
                          'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
                        WebkitMaskImage:
                          'linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        backgroundColor: 'rgba(59, 36, 22, 0.88)',
                        color: '#FAF5EC',
                        fontFamily: jetBrainsMono.fontFamily,
                        fontWeight: 600,
                        fontSize: 10,
                        padding: '4px 9px',
                        borderRadius: 999,
                      }}
                    >
                      COSECHA 2026
                    </span>
                  </div>

                  <div style={{display: 'flex', flexDirection: 'column', gap: 3}}>
                    <span
                      style={{
                        fontFamily: jakarta.fontFamily,
                        fontWeight: 800,
                        fontSize: 21,
                        color: '#3B2416',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      Café Origen · Sierra Alta
                    </span>
                    <div style={{display: 'flex', alignItems: 'center', gap: 5}}>
                      <Star size={14} color="#B45309" fill="#B45309" />
                      <span
                        style={{
                          fontFamily: jakarta.fontFamily,
                          fontWeight: 700,
                          fontSize: 13,
                          color: '#5C4030',
                        }}
                      >
                        4.9 ★ (128 reseñas)
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{display: 'flex', gap: 5}}>
                      {['250g', '500g', 'Grano entero'].map((opt, idx) => {
                        const active = idx === 1;
                        return (
                          <span
                            key={opt}
                            style={{
                              fontFamily: jetBrainsMono.fontFamily,
                              fontWeight: 600,
                              fontSize: 11,
                              backgroundColor: active ? '#3B2416' : '#EFE4D4',
                              color: active ? '#FAF5EC' : '#6A4C3A',
                              padding: '6px 10px',
                              borderRadius: 9,
                            }}
                          >
                            {opt}
                          </span>
                        );
                      })}
                    </div>

                    <span
                      style={{
                        fontFamily: jetBrainsMono.fontFamily,
                        fontWeight: 600,
                        fontSize: 22,
                        color: '#3B2416',
                      }}
                    >
                      $42.000
                    </span>
                  </div>

                  <div
                    style={{
                      borderRadius: 12,
                      backgroundColor: '#EFE7D8',
                      padding: '9px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: jakarta.fontFamily,
                      fontWeight: 700,
                      fontSize: 12,
                      color: '#4B3222',
                    }}
                  >
                    <span style={{display: 'flex', alignItems: 'center', gap: 5}}>
                      <Truck size={14} color="#028A0F" strokeWidth={1.85} /> Envío gratis hoy
                    </span>
                    <span style={{display: 'flex', alignItems: 'center', gap: 5}}>
                      <ShieldCheck size={14} color="#028A0F" strokeWidth={1.85} /> Nequi y PSE
                    </span>
                  </div>

                  <div
                    style={{
                      borderRadius: 14,
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(59, 36, 22, 0.10)',
                      padding: '10px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 5,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontFamily: jakarta.fontFamily,
                        fontSize: 12,
                        color: '#6A4C3A',
                      }}
                    >
                      <span>Subtotal (500g · Grano entero)</span>
                      <span style={{fontFamily: jetBrainsMono.fontFamily}}>$42.000</span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontFamily: jakarta.fontFamily,
                        fontWeight: 800,
                        fontSize: 14,
                        color: '#3B2416',
                      }}
                    >
                      <span>Total hoy</span>
                      <span
                        style={{
                          fontFamily: jetBrainsMono.fontFamily,
                          color: V2_COLORS.greenDark,
                        }}
                      >
                        $42.000 · Envío $0
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      borderRadius: 16,
                      backgroundColor: paid ? V2_COLORS.greenDark : V2_COLORS.green,
                      padding: '14px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 9,
                      boxShadow: '0 14px 30px rgba(3, 201, 19, 0.28)',
                    }}
                  >
                    {paid ? (
                      <CheckCircle2 size={20} color="#FFFFFF" strokeWidth={2} />
                    ) : (
                      <Zap size={18} color="#041407" strokeWidth={2} />
                    )}
                    <span
                      style={{
                        fontFamily: jakarta.fontFamily,
                        fontWeight: 800,
                        fontSize: 18,
                        color: paid ? '#FFFFFF' : '#041407',
                        whiteSpace: 'nowrap',
                        transform: 'rotate(0.03deg)',
                      }}
                    >
                      {paid ? 'Pedido confirmado' : 'Pagar con Nequi / PSE'}
                    </span>
                  </div>

                  {/* Cleanly aligned INSIDE phone card below button (zero overflow or clipping) */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: 4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: jetBrainsMono.fontFamily,
                        fontWeight: 600,
                        fontSize: 14,
                        color: V2_COLORS.greenDark,
                        backgroundColor: '#ECFDF3',
                        border: '1px solid rgba(3, 201, 19, 0.35)',
                        padding: '6px 13px',
                        borderRadius: 999,
                        opacity: badge1,
                        transform: `translate3d(0, ${((1 - badge1) * 12).toFixed(1)}px, 0)`,
                      }}
                    >
                      Nequi · PSE
                    </span>
                    <span
                      style={{
                        fontFamily: jetBrainsMono.fontFamily,
                        fontWeight: 600,
                        fontSize: 14,
                        color: '#3B2416',
                        backgroundColor: '#EFE4D4',
                        padding: '6px 13px',
                        borderRadius: 999,
                        opacity: badge2,
                        transform: `translate3d(0, ${((1 - badge2) * 12).toFixed(1)}px, 0)`,
                      }}
                    >
                      $0 mensualidad
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {frame >= 28 && (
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
