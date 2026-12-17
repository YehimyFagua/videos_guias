import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {clampedInterpolate, motionSpring} from '../../shared/curves';

export type DepthScene =
  | 'pain'
  | 'infra'
  | 'web'
  | 'shop'
  | 'software'
  | 'stats'
  | 'closing';

interface SceneDepthDecorProps {
  scene: DepthScene;
  actionTriggered?: boolean;
  actionFrame?: number;
  opacity?: number;
}

const levitate = (frame: number, period: number, phase = 0) => {
  const t = (((frame + phase) % period) / period) * Math.PI * 2;
  return {
    dy: Math.sin(t) * 7,
    rot: Math.cos(t) * 2.0,
  };
};

const NodeAnchor: React.FC<{
  x: number;
  y: number;
  dx: number;
  dy: number;
  color?: string;
}> = ({x, y, dx, dy, color = '#03C913'}) => (
  <svg
    width={140}
    height={80}
    viewBox="0 0 140 80"
    style={{position: 'absolute', left: x, top: y, pointerEvents: 'none'}}
  >
    <line
      x1={10}
      y1={10}
      x2={10 + dx}
      y2={10 + dy}
      stroke={color}
      strokeOpacity={0.28}
      strokeWidth={1.6}
      strokeDasharray="4 5"
    />
    <circle cx={10 + dx} cy={10 + dy} r={4} fill={color} fillOpacity={0.62} />
  </svg>
);

export const SceneDepthDecor: React.FC<SceneDepthDecorProps> = ({
  scene,
  actionTriggered = false,
  actionFrame = 0,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const reactSpring = actionTriggered
    ? motionSpring(frame, fps, actionFrame, 'agile')
    : 0;

  // BEAT 1: Loose 3D papers, tilted #REF! spreadsheet, pending message dots, messy dashed trails
  if (scene === 'pain') {
    const f1 = levitate(frame, 88, 0);
    const f2 = levitate(frame, 96, 18);
    const f3 = levitate(frame, 84, 34);
    const f4 = levitate(frame, 92, 50);

    return (
      <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
        {/* Top-left: 3D perspective loose paper stack (130px) */}
        <svg
          width={134}
          height={134}
          viewBox="0 0 134 134"
          fill="none"
          style={{
            position: 'absolute',
            left: 46,
            top: 90,
            opacity: 0.68,
            transform: `translate3d(0, ${f1.dy.toFixed(1)}px, 0) rotate(${(f1.rot - 7).toFixed(1)}deg)`,
          }}
        >
          <rect x={26} y={24} width={76} height={92} rx={12} fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={1.6} transform="rotate(-7 64 70)" />
          <rect x={34} y={18} width={76} height={92} rx={12} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.7} />
          <line x1={48} y1={42} x2={92} y2={42} stroke="#CBD5E1" strokeWidth={2.5} strokeLinecap="round" />
          <line x1={48} y1={58} x2={84} y2={58} stroke="#CBD5E1" strokeWidth={2.5} strokeLinecap="round" />
          <line x1={48} y1={74} x2={76} y2={74} stroke="#FCA5A5" strokeWidth={2.5} strokeLinecap="round" />
        </svg>

        {/* Top-right: Tilted mini spreadsheet with red #REF! cell (168px) */}
        <svg
          width={168}
          height={126}
          viewBox="0 0 168 126"
          fill="none"
          style={{
            position: 'absolute',
            right: 44,
            top: 102,
            opacity: 0.7,
            transform: `translate3d(0, ${f2.dy.toFixed(1)}px, 0) rotate(${(f2.rot + 6).toFixed(1)}deg)`,
          }}
        >
          <rect x={8} y={10} width={152} height={106} rx={16} fill="#FFFFFF" stroke="#FCA5A5" strokeWidth={1.7} />
          <line x1={8} y1={40} x2={160} y2={40} stroke="#E2E8F0" strokeWidth={1.4} />
          <line x1={60} y1={10} x2={60} y2={116} stroke="#E2E8F0" strokeWidth={1.4} />
          <line x1={110} y1={10} x2={110} y2={116} stroke="#E2E8F0" strokeWidth={1.4} />
          <rect x={64} y={48} width={88} height={30} rx={7} fill="#FEE2E2" stroke="#EF4444" strokeWidth={1.3} />
          <text x={108} y={68} textAnchor="middle" fill="#DC2626" fontSize={14} fontWeight={700} fontFamily="monospace">
            #REF!
          </text>
        </svg>

        {/* Bottom-left: Pending chat dots bubble + messy dashed trail (125px) */}
        <svg
          width={130}
          height={110}
          viewBox="0 0 130 110"
          fill="none"
          style={{
            position: 'absolute',
            left: 52,
            top: 1625,
            opacity: 0.62,
            transform: `translate3d(0, ${f3.dy.toFixed(1)}px, 0) rotate(${(f3.rot - 4).toFixed(1)}deg)`,
          }}
        >
          <path d="M10 92 Q 36 74 52 84" stroke="#F87171" strokeWidth={1.6} strokeDasharray="4 4" />
          <rect x={22} y={14} width={96} height={58} rx={20} fill="#FFF1F2" stroke="#FDA4AF" strokeWidth={1.7} />
          <circle cx={52} cy={43} r={5.5} fill="#FB7185" />
          <circle cx={70} cy={43} r={5.5} fill="#FB7185" />
          <circle cx={88} cy={43} r={5.5} fill="#FB7185" />
        </svg>

        {/* Bottom-right: Tilted loose paper + stray nodes (132px) */}
        <svg
          width={132}
          height={128}
          viewBox="0 0 132 128"
          fill="none"
          style={{
            position: 'absolute',
            right: 54,
            top: 1618,
            opacity: 0.62,
            transform: `translate3d(0, ${f4.dy.toFixed(1)}px, 0) rotate(${(f4.rot + 9).toFixed(1)}deg)`,
          }}
        >
          <path d="M18 22H78L98 42V108C98 113 94 117 89 117H18C13 117 9 113 9 108V31C9 26 13 22 18 22Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth={1.7} />
          <circle cx={108} cy={24} r={11} fill="#FEE2E2" stroke="#EF4444" strokeWidth={1.4} />
          <text x={108} y={28} textAnchor="middle" fill="#DC2626" fontSize={11} fontWeight={700} fontFamily="monospace">
            !
          </text>
          <line x1={26} y1={58} x2={76} y2={58} stroke="#BFDBFE" strokeWidth={2.5} strokeLinecap="round" />
          <line x1={26} y1={76} x2={64} y2={76} stroke="#BFDBFE" strokeWidth={2.5} strokeLinecap="round" />
        </svg>
      </AbsoluteFill>
    );
  }

  // BEAT 2: Isometric Cloud, Server Rack, Database Cylinders, Network Shield
  if (scene === 'infra') {
    const f1 = levitate(frame, 90, 0);
    const f2 = levitate(frame, 98, 22);
    const f3 = levitate(frame, 86, 40);
    const f4 = levitate(frame, 94, 58);

    return (
      <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
        <NodeAnchor x={140} y={175} dx={85} dy={42} />
        <NodeAnchor x={795} y={185} dx={-75} dy={38} />

        {/* Top-left: Isometric Pastel Cloud (162px) */}
        <svg
          width={162}
          height={120}
          viewBox="0 0 162 120"
          fill="none"
          style={{
            position: 'absolute',
            left: 42,
            top: 88,
            opacity: 0.72,
            transform: `translate3d(0, ${f1.dy.toFixed(1)}px, 0) rotate(${f1.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={14} y={18} width={134} height={84} rx={24} fill="rgba(224, 242, 254, 0.75)" stroke="#7DD3FC" strokeWidth={1.7} />
          <path
            d="M52 74H110C119 74 126 67 126 58C126 50 120 43 112 42C109 31 99 24 87 24C74 24 63 33 61 45C51 46 44 54 44 63C44 69 47 74 52 74Z"
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth={2}
          />
          <circle cx={128} cy={28} r={5} fill="#03C913" />
        </svg>

        {/* Top-right: Isometric Server Rack Block (142px) */}
        <svg
          width={142}
          height={138}
          viewBox="0 0 142 138"
          fill="none"
          style={{
            position: 'absolute',
            right: 46,
            top: 84,
            opacity: 0.72,
            transform: `translate3d(0, ${f2.dy.toFixed(1)}px, 0) rotate(${f2.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={14} y={12} width={114} height={114} rx={24} fill="rgba(209, 250, 229, 0.72)" stroke="#6EE7B7" strokeWidth={1.7} />
          {[32, 60, 88].map((y, idx) => (
            <g key={idx}>
              <rect x={32} y={y} width={78} height={20} rx={6} fill="#FFFFFF" stroke="#059669" strokeWidth={1.6} />
              <circle cx={44} cy={y + 10} r={3} fill="#03C913" />
              <line x1={56} y1={y + 10} x2={96} y2={y + 10} stroke="#A7F3D0" strokeWidth={2.5} strokeLinecap="round" />
            </g>
          ))}
        </svg>

        {/* Bottom-left: Isometric Database Cylinders (134px) */}
        <svg
          width={134}
          height={134}
          viewBox="0 0 134 134"
          fill="none"
          style={{
            position: 'absolute',
            left: 50,
            top: 1618,
            opacity: 0.68,
            transform: `translate3d(0, ${f3.dy.toFixed(1)}px, 0) rotate(${f3.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={12} y={10} width={110} height={114} rx={24} fill="rgba(237, 233, 254, 0.72)" stroke="#C4B5FD" strokeWidth={1.7} />
          <ellipse cx={67} cy={42} rx={30} ry={10} fill="#FFFFFF" stroke="#6D28D9" strokeWidth={1.9} />
          <path d="M37 42V66C37 71.5 50.4 76 67 76C83.6 76 97 71.5 97 66V42" fill="rgba(255,255,255,0.7)" stroke="#6D28D9" strokeWidth={1.9} />
          <path d="M37 66V90C37 95.5 50.4 100 67 100C83.6 100 97 95.5 97 90V66" fill="rgba(255,255,255,0.7)" stroke="#6D28D9" strokeWidth={1.9} />
        </svg>

        {/* Bottom-right: Isometric Network Shield (128px) */}
        <svg
          width={128}
          height={132}
          viewBox="0 0 128 132"
          fill="none"
          style={{
            position: 'absolute',
            right: 52,
            top: 1618,
            opacity: 0.68,
            transform: `translate3d(0, ${f4.dy.toFixed(1)}px, 0) rotate(${f4.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={108} height={112} rx={24} fill="rgba(209, 250, 229, 0.72)" stroke="#6EE7B7" strokeWidth={1.7} />
          <path
            d="M64 28L92 40V64C92 81 79 95 64 102C49 95 36 81 36 64V40L64 28Z"
            fill="#FFFFFF"
            stroke="#028A0F"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path d="M52 64L60 72L76 54" stroke="#03C913" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </AbsoluteFill>
    );
  }

  // BEAT 3A: Isometric </> Browser Window, Pastel 3D Cursor, Wireframe UI Blocks, Aa Chip
  if (scene === 'web') {
    const impulse = reactSpring * -10;
    const f1 = levitate(frame, 86, 4);
    const f2 = levitate(frame, 92, 24);
    const f3 = levitate(frame, 80, 42);
    const f4 = levitate(frame, 90, 60);

    return (
      <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
        {/* Top-left: Isometric Browser Window </> (172px) */}
        <svg
          width={172}
          height={126}
          viewBox="0 0 172 126"
          fill="none"
          style={{
            position: 'absolute',
            left: 38,
            top: 86,
            opacity: 0.74,
            transform: `translate3d(0, ${(f1.dy + impulse).toFixed(1)}px, 0) rotate(${f1.rot.toFixed(1)}deg) scale(${(1 + reactSpring * 0.05).toFixed(3)})`,
          }}
        >
          <rect x={8} y={10} width={156} height={106} rx={22} fill="rgba(224, 242, 254, 0.78)" stroke="#7DD3FC" strokeWidth={1.7} />
          <rect x={20} y={22} width={132} height={24} rx={9} fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={1.2} />
          <circle cx={34} cy={34} r={4} fill="#38BDF8" />
          <circle cx={47} cy={34} r={4} fill="#4ADE80" />
          <text x={86} y={90} textAnchor="middle" fill="#0369A1" fontSize={32} fontWeight={800} fontFamily="monospace">
            {'</>'}
          </text>
        </svg>

        {/* Top-right: Pastel 3D Cursor Block (126px) */}
        <svg
          width={126}
          height={126}
          viewBox="0 0 126 126"
          fill="none"
          style={{
            position: 'absolute',
            right: 52,
            top: 86,
            opacity: 0.74,
            transform: `translate3d(0, ${(f2.dy + impulse).toFixed(1)}px, 0) rotate(${f2.rot.toFixed(1)}deg) scale(${(1 + reactSpring * 0.06).toFixed(3)})`,
          }}
        >
          <rect x={10} y={10} width={106} height={106} rx={24} fill="rgba(209, 250, 229, 0.76)" stroke="#6EE7B7" strokeWidth={1.7} />
          <path
            d="M44 34L88 64L67 68L77 90L66 95L56 73L42 85V34Z"
            fill="#FFFFFF"
            stroke="#028A0F"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </svg>

        {/* Bottom-left: Mini Wireframe UI Block (146px) */}
        <svg
          width={146}
          height={120}
          viewBox="0 0 146 120"
          fill="none"
          style={{
            position: 'absolute',
            left: 46,
            top: 1622,
            opacity: 0.68,
            transform: `translate3d(0, ${(f3.dy - impulse * 0.5).toFixed(1)}px, 0) rotate(${f3.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={126} height={100} rx={22} fill="rgba(237, 233, 254, 0.72)" stroke="#C4B5FD" strokeWidth={1.7} />
          <rect x={24} y={24} width={98} height={24} rx={7} fill="#FFFFFF" stroke="#A78BFA" strokeWidth={1.4} />
          <rect x={24} y={56} width={44} height={40} rx={7} fill="#FFFFFF" stroke="#A78BFA" strokeWidth={1.4} />
          <rect x={76} y={56} width={46} height={40} rx={7} fill="#FFFFFF" stroke="#03C913" strokeWidth={1.5} />
        </svg>

        {/* Bottom-right: Crystal Aa Typography Tile (118px) */}
        <svg
          width={118}
          height={118}
          viewBox="0 0 118 118"
          fill="none"
          style={{
            position: 'absolute',
            right: 54,
            top: 1624,
            opacity: 0.68,
            transform: `translate3d(0, ${(f4.dy + impulse).toFixed(1)}px, 0) rotate(${f4.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={98} height={98} rx={24} fill="rgba(224, 242, 254, 0.75)" stroke="#7DD3FC" strokeWidth={1.7} />
          <text x={59} y={72} textAnchor="middle" fill="#0F1714" fontSize={36} fontWeight={800} fontFamily="sans-serif">
            Aa
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  // BEAT 3B: Isometric Cart with Bags, Gift Bag with Tag, Payment Card, Shipping Box
  if (scene === 'shop') {
    const bounce = actionTriggered ? -Math.sin(reactSpring * Math.PI) * 16 : 0;
    const f1 = levitate(frame, 88, 0);
    const f2 = levitate(frame, 94, 18);
    const f3 = levitate(frame, 82, 36);
    const f4 = levitate(frame, 92, 52);

    return (
      <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
        {/* Top-left: Isometric Shopping Cart with Pastel Bags (164px) */}
        <svg
          width={164}
          height={132}
          viewBox="0 0 164 132"
          fill="none"
          style={{
            position: 'absolute',
            left: 38,
            top: 86,
            opacity: 0.74,
            transform: `translate3d(0, ${(f1.dy + bounce).toFixed(1)}px, 0) rotate(${f1.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={144} height={112} rx={26} fill="rgba(209, 250, 229, 0.76)" stroke="#6EE7B7" strokeWidth={1.7} />
          <rect x={68} y={24} width={28} height={34} rx={6} fill="#FFFFFF" stroke="#03C913" strokeWidth={1.6} />
          <rect x={92} y={30} width={24} height={28} rx={6} fill="#E0F2FE" stroke="#38BDF8" strokeWidth={1.6} />
          <path d="M36 44H50L60 88H116L126 54H54" stroke="#028A0F" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={66} cy={102} r={6} fill="#028A0F" />
          <circle cx={108} cy={102} r={6} fill="#028A0F" />
        </svg>

        {/* Top-right: Gift Bag with Price Tag (136px) */}
        <svg
          width={136}
          height={136}
          viewBox="0 0 136 136"
          fill="none"
          style={{
            position: 'absolute',
            right: 46,
            top: 84,
            opacity: 0.74,
            transform: `translate3d(0, ${(f2.dy + bounce).toFixed(1)}px, 0) rotate(${f2.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={116} height={116} rx={26} fill="rgba(237, 233, 254, 0.74)" stroke="#C4B5FD" strokeWidth={1.7} />
          <path d="M40 50H96L100 100H36L40 50Z" fill="#FFFFFF" stroke="#6D28D9" strokeWidth={2} strokeLinejoin="round" />
          <path d="M54 50V40C54 32.5 60.5 27 68 27C75.5 27 82 32.5 82 40V50" stroke="#6D28D9" strokeWidth={2} strokeLinecap="round" />
          <rect x={76} y={64} width={28} height={20} rx={6} fill="#ECFDF5" stroke="#03C913" strokeWidth={1.5} />
          <text x={90} y={78} textAnchor="middle" fill="#028A0F" fontSize={12} fontWeight={700} fontFamily="monospace">
            $
          </text>
        </svg>

        {/* Bottom-left: Isometric Payment Card (146px) */}
        <svg
          width={146}
          height={114}
          viewBox="0 0 146 114"
          fill="none"
          style={{
            position: 'absolute',
            left: 44,
            top: 1624,
            opacity: 0.7,
            transform: `translate3d(0, ${(f3.dy + bounce).toFixed(1)}px, 0) rotate(${(f3.rot - 4).toFixed(1)}deg)`,
          }}
        >
          <rect x={8} y={10} width={130} height={94} rx={22} fill="rgba(224, 242, 254, 0.76)" stroke="#7DD3FC" strokeWidth={1.7} />
          <rect x={22} y={24} width={102} height={66} rx={12} fill="#FFFFFF" stroke="#0284C7" strokeWidth={1.7} />
          <rect x={32} y={36} width={24} height={18} rx={4} fill="#D1FAE5" stroke="#03C913" strokeWidth={1.3} />
          <line x1={32} y1={72} x2={98} y2={72} stroke="#BAE6FD" strokeWidth={3} strokeLinecap="round" />
        </svg>

        {/* Bottom-right: Shipping Box Parcel (130px) */}
        <svg
          width={130}
          height={130}
          viewBox="0 0 130 130"
          fill="none"
          style={{
            position: 'absolute',
            right: 50,
            top: 1618,
            opacity: 0.7,
            transform: `translate3d(0, ${(f4.dy + bounce).toFixed(1)}px, 0) rotate(${f4.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={110} height={110} rx={24} fill="rgba(209, 250, 229, 0.72)" stroke="#6EE7B7" strokeWidth={1.7} />
          <path d="M65 28L98 46V84L65 102L32 84V46L65 28Z" fill="#FFFFFF" stroke="#028A0F" strokeWidth={2} strokeLinejoin="round" />
          <path d="M32 46L65 64L98 46M65 64V102" stroke="#03C913" strokeWidth={1.8} />
        </svg>
      </AbsoluteFill>
    );
  }

  // BEAT 4: Modular Cubes with Gear, API { }, Electronic Invoice Sheet, Calendar/Booking Block
  if (scene === 'software') {
    const f1 = levitate(frame, 88, 0);
    const f2 = levitate(frame, 96, 18);
    const f3 = levitate(frame, 82, 34);
    const f4 = levitate(frame, 90, 50);
    const fillCard = actionTriggered ? 'rgba(209, 250, 229, 0.85)' : 'rgba(224, 242, 254, 0.65)';
    const strokeCard = actionTriggered ? '#03C913' : '#94A3B8';
    const iconAccent = actionTriggered ? '#028A0F' : '#475569';

    return (
      <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
        {/* Top-left: Modular Cubes + Gear (148px) */}
        <svg
          width={148}
          height={134}
          viewBox="0 0 148 134"
          fill="none"
          style={{
            position: 'absolute',
            left: 42,
            top: 86,
            opacity: 0.74,
            transform: `translate3d(0, ${f1.dy.toFixed(1)}px, 0) rotate(${f1.rot.toFixed(1)}deg) scale(${(1 + reactSpring * 0.05).toFixed(3)})`,
          }}
        >
          <rect x={10} y={10} width={128} height={114} rx={24} fill={fillCard} stroke={strokeCard} strokeWidth={1.7} />
          <rect x={28} y={32} width={44} height={44} rx={10} fill="#FFFFFF" stroke={iconAccent} strokeWidth={1.8} />
          <rect x={76} y={56} width={44} height={44} rx={10} fill="#FFFFFF" stroke={iconAccent} strokeWidth={1.8} />
          <circle cx={98} cy={78} r={10} stroke="#03C913" strokeWidth={2.2} strokeDasharray="4 3" />
        </svg>

        {/* Top-right: API Block { } (136px) */}
        <svg
          width={136}
          height={132}
          viewBox="0 0 136 132"
          fill="none"
          style={{
            position: 'absolute',
            right: 48,
            top: 86,
            opacity: 0.74,
            transform: `translate3d(0, ${f2.dy.toFixed(1)}px, 0) rotate(${f2.rot.toFixed(1)}deg) scale(${(1 + reactSpring * 0.05).toFixed(3)})`,
          }}
        >
          <rect x={10} y={10} width={116} height={112} rx={24} fill={fillCard} stroke={strokeCard} strokeWidth={1.7} />
          <rect x={26} y={28} width={84} height={76} rx={14} fill="#FFFFFF" stroke={iconAccent} strokeWidth={1.7} />
          <text x={68} y={76} textAnchor="middle" fill={iconAccent} fontSize={32} fontWeight={800} fontFamily="monospace">
            {'{ }'}
          </text>
        </svg>

        {/* Bottom-left: Electronic Invoice Sheet (144px) */}
        <svg
          width={144}
          height={134}
          viewBox="0 0 144 134"
          fill="none"
          style={{
            position: 'absolute',
            left: 46,
            top: 1618,
            opacity: 0.72,
            transform: `translate3d(0, ${f3.dy.toFixed(1)}px, 0) rotate(${f3.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={124} height={114} rx={24} fill={fillCard} stroke={strokeCard} strokeWidth={1.7} />
          <rect x={32} y={22} width={80} height={90} rx={12} fill="#FFFFFF" stroke={iconAccent} strokeWidth={1.7} />
          <line x1={46} y1={46} x2={98} y2={46} stroke={iconAccent} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={46} y1={64} x2={86} y2={64} stroke="#94A3B8" strokeWidth={2.2} strokeLinecap="round" />
          <path d="M48 86L58 96L78 76" stroke="#03C913" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Bottom-right: Calendar / Bookings Block (136px) */}
        <svg
          width={136}
          height={132}
          viewBox="0 0 136 132"
          fill="none"
          style={{
            position: 'absolute',
            right: 50,
            top: 1618,
            opacity: 0.72,
            transform: `translate3d(0, ${f4.dy.toFixed(1)}px, 0) rotate(${f4.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={116} height={112} rx={24} fill={fillCard} stroke={strokeCard} strokeWidth={1.7} />
          <rect x={28} y={30} width={80} height={74} rx={12} fill="#FFFFFF" stroke={iconAccent} strokeWidth={1.7} />
          <rect x={28} y={30} width={80} height={22} rx={8} fill={actionTriggered ? '#03C913' : '#CBD5E1'} />
          <circle cx={48} cy={72} r={5} fill={iconAccent} />
          <circle cx={68} cy={72} r={5} fill="#03C913" />
          <circle cx={88} cy={72} r={5} fill={iconAccent} />
        </svg>
      </AbsoluteFill>
    );
  }

  // BEAT 5: Moon/24h Clock, Ascending 3D Bar Prisms, Notification Bell, Green + Diamonds
  if (scene === 'stats') {
    const f1 = levitate(frame, 86, 0);
    const f2 = levitate(frame, 92, 22);
    const f3 = levitate(frame, 84, 38);
    const rise = clampedInterpolate(frame, [0, 125], [0, -28], 'calm');
    const clockDeg = ((frame % 120) / 120) * 360;

    return (
      <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
        {/* Top-left: Isometric Moon / 24h Clock (146px) */}
        <svg
          width={146}
          height={128}
          viewBox="0 0 146 128"
          fill="none"
          style={{
            position: 'absolute',
            left: 42,
            top: 86,
            opacity: 0.72,
            transform: `translate3d(0, ${f1.dy.toFixed(1)}px, 0) rotate(${f1.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={126} height={108} rx={24} fill="rgba(237, 233, 254, 0.74)" stroke="#C4B5FD" strokeWidth={1.7} />
          <circle cx={56} cy={64} r={26} fill="#FFFFFF" stroke="#6D28D9" strokeWidth={2} />
          <line x1={56} y1={64} x2={56} y2={46} stroke="#6D28D9" strokeWidth={2.2} strokeLinecap="round" transform={`rotate(${clockDeg.toFixed(1)} 56 64)`} />
          <text x={106} y={70} textAnchor="middle" fill="#028A0F" fontSize={18} fontWeight={800} fontFamily="monospace">
            24h
          </text>
        </svg>

        {/* Top-right: Ascending 3D Bar Prisms (154px) */}
        <svg
          width={154}
          height={130}
          viewBox="0 0 154 130"
          fill="none"
          style={{
            position: 'absolute',
            right: 44,
            top: 86,
            opacity: 0.74,
            transform: `translate3d(0, ${f2.dy.toFixed(1)}px, 0) rotate(${f2.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={134} height={110} rx={24} fill="rgba(209, 250, 229, 0.76)" stroke="#6EE7B7" strokeWidth={1.7} />
          <rect x={32} y={72} width={20} height={30} rx={6} fill="#FFFFFF" stroke="#028A0F" strokeWidth={1.7} />
          <rect x={64} y={54} width={20} height={48} rx={6} fill="#FFFFFF" stroke="#028A0F" strokeWidth={1.7} />
          <rect x={96} y={32} width={20} height={70} rx={6} fill="#03C913" stroke="#028A0F" strokeWidth={1.7} />
        </svg>

        {/* Bottom-left: Notification Bell (122px) */}
        <svg
          width={122}
          height={122}
          viewBox="0 0 122 122"
          fill="none"
          style={{
            position: 'absolute',
            left: 52,
            top: 1622,
            opacity: 0.68,
            transform: `translate3d(0, ${f3.dy.toFixed(1)}px, 0) rotate(${f3.rot.toFixed(1)}deg)`,
          }}
        >
          <rect x={10} y={10} width={102} height={102} rx={24} fill="rgba(224, 242, 254, 0.74)" stroke="#7DD3FC" strokeWidth={1.7} />
          <path d="M40 74H82L76 62V50C76 41 70 34 61 34C52 34 46 41 46 50V62L40 74Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth={2} strokeLinejoin="round" />
          <circle cx={80} cy={38} r={7} fill="#03C913" />
        </svg>

        {/* Bottom-right: Green + Diamonds Traveling Upward (140px) */}
        <svg
          width={140}
          height={132}
          viewBox="0 0 140 132"
          fill="none"
          style={{
            position: 'absolute',
            right: 52,
            top: 1618 + rise,
            opacity: 0.74,
          }}
        >
          <path d="M48 34L72 58L48 82L24 58Z" fill="#ECFDF5" stroke="#03C913" strokeWidth={1.8} />
          <text x={48} y={64} textAnchor="middle" fill="#028A0F" fontSize={20} fontWeight={800} fontFamily="monospace">
            +
          </text>
          <path d="M98 18L118 38L98 58L78 38Z" fill="#D1FAE5" stroke="#028A0F" strokeWidth={1.8} />
          <text x={98} y={44} textAnchor="middle" fill="#028A0F" fontSize={18} fontWeight={800} fontFamily="monospace">
            +
          </text>
        </svg>
      </AbsoluteFill>
    );
  }

  // BEAT 6: Clean #FFFFFF with 2-3 very soft pastel crystalline spheres/diamonds on far periphery
  const f1 = levitate(frame, 100, 0);
  const f2 = levitate(frame, 110, 30);
  const f3 = levitate(frame, 96, 60);

  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      {/* Top-left: Soft pastel crystalline sphere (114px) */}
      <svg
        width={114}
        height={114}
        viewBox="0 0 114 114"
        fill="none"
        style={{
          position: 'absolute',
          left: 48,
          top: 112,
          opacity: 0.56,
          transform: `translate3d(0, ${f1.dy.toFixed(1)}px, 0)`,
        }}
      >
        <circle cx={57} cy={57} r={42} fill="rgba(209, 250, 229, 0.55)" stroke="#A7F3D0" strokeWidth={1.5} />
        <circle cx={43} cy={43} r={14} fill="rgba(255, 255, 255, 0.72)" />
      </svg>

      {/* Top-right: Soft pastel crystal diamond (118px) */}
      <svg
        width={118}
        height={118}
        viewBox="0 0 118 118"
        fill="none"
        style={{
          position: 'absolute',
          right: 54,
          top: 120,
          opacity: 0.54,
          transform: `translate3d(0, ${f2.dy.toFixed(1)}px, 0) rotate(${f2.rot.toFixed(1)}deg)`,
        }}
      >
        <path d="M59 12L106 59L59 106L12 59Z" fill="rgba(224, 242, 254, 0.55)" stroke="#BAE6FD" strokeWidth={1.5} />
        <path d="M59 28L90 59L59 90L28 59Z" fill="rgba(255, 255, 255, 0.65)" />
      </svg>

      {/* Bottom-left: Soft lavender crystalline diamond (112px) */}
      <svg
        width={112}
        height={112}
        viewBox="0 0 112 112"
        fill="none"
        style={{
          position: 'absolute',
          left: 58,
          top: 1625,
          opacity: 0.5,
          transform: `translate3d(0, ${f3.dy.toFixed(1)}px, 0) rotate(${f3.rot.toFixed(1)}deg)`,
        }}
      >
        <path d="M56 12L100 56L56 100L12 56Z" fill="rgba(237, 233, 254, 0.55)" stroke="#DDD6FE" strokeWidth={1.5} />
      </svg>
    </AbsoluteFill>
  );
};
