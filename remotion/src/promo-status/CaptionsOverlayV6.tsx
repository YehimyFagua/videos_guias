import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CAPTION_GROUPS} from './captionsData';
import {jakarta, V2_SAFE} from './theme';
import {clampedInterpolate} from '../shared/curves';

export const CaptionsOverlayV6: React.FC = () => {
  const frame = useCurrentFrame();

  // Hide bottom captions from frame 654 (~0:21.8) so digitaliza.com.co is never duplicated
  if (frame >= 654) {
    return null;
  }

  const activeGroup = CAPTION_GROUPS.find(
    (g) =>
      frame >= g.startFrame &&
      frame <= g.endFrame &&
      !g.tokens.some((t) => t.word.includes('digitaliza.com.co')),
  );

  if (!activeGroup) {
    return null;
  }

  const progress = clampedInterpolate(
    frame,
    [activeGroup.startFrame, activeGroup.startFrame + 6],
    [0, 1],
    'agile',
  );
  const translateY = (1 - progress) * 8;

  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: V2_SAFE.left,
          right: V2_SAFE.right,
          bottom: 350,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          columnGap: 14,
          rowGap: 6,
          opacity: progress,
          transform: `translate3d(0, ${translateY.toFixed(2)}px, 0)`,
        }}
      >
        {activeGroup.tokens.map((token, idx) => {
          const isActive =
            frame >= token.startFrame && frame <= token.endFrame + 2;
          const baseInk = '#0F1714';
          const mutedInk = 'rgba(15, 23, 20, 0.72)';

          return (
            <span
              key={`${activeGroup.id}-${idx}`}
              style={{
                fontFamily: jakarta.fontFamily,
                fontWeight: isActive ? 800 : 700,
                fontSize: 38,
                lineHeight: 1.24,
                letterSpacing: '-0.025em',
                color: isActive
                  ? '#03C913'
                  : frame > token.endFrame + 2
                    ? baseInk
                    : mutedInk,
                textShadow: '0 2px 12px rgba(255, 255, 255, 0.96)',
                transform: isActive
                  ? 'scale(1.05) rotate(0.03deg)'
                  : 'rotate(0.03deg)',
                display: 'inline-block',
              }}
            >
              {token.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
