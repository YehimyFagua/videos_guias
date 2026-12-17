import React from 'react';
import {useCurrentFrame} from 'remotion';
import {clampedInterpolate, type MotionProfileName} from './curves';

/**
 * Configurable mask or word reveal (`3–6` frame stagger, `lineHeight >= 1.2`,
 * subtle `rotate(0.03deg)` sub-pixel anti-jitter on text transforms).
 */
export type TextRevealMode = 'mask' | 'words';

export interface TextRevealProps {
  text: string;
  mode?: TextRevealMode;
  delay?: number;
  stagger?: number;
  duration?: number;
  profile?: MotionProfileName;
  style?: React.CSSProperties;
  justifyContent?: React.CSSProperties['justifyContent'];
  wordGap?: number;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  mode = 'words',
  delay = 0,
  stagger = 4,
  duration = 16,
  profile = 'agile',
  style = {},
  justifyContent = 'center',
  wordGap = 12,
}) => {
  const frame = useCurrentFrame();
  const safeStagger = Math.min(6, Math.max(3, stagger));
  const rawLineHeight =
    typeof style.lineHeight === 'number' ? style.lineHeight : 1.24;
  const safeLineHeight = Math.max(1.2, rawLineHeight);

  if (mode === 'mask') {
    const start = delay;
    const end = delay + duration;
    const opacity = clampedInterpolate(
      frame,
      [start, start + Math.round(duration * 0.65)],
      [0, 1],
      profile,
    );
    const translateY = clampedInterpolate(
      frame,
      [start, end],
      [105, 0],
      profile,
    );

    return (
      <div
        style={{
          overflow: 'hidden',
          display: 'inline-block',
          lineHeight: safeLineHeight,
          paddingBlock: '0.08em',
          paddingInline: '0.03em',
        }}
      >
        <div
          style={{
            ...style,
            lineHeight: safeLineHeight,
            opacity,
            transform: `translate3d(0, ${translateY}%, 0) rotate(0.03deg)`,
          }}
        >
          {text}
        </div>
      </div>
    );
  }

  const words = text.trim().split(/\s+/);

  return (
    <div
      style={{
        ...style,
        lineHeight: safeLineHeight,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent,
        alignItems: 'baseline',
        columnGap: wordGap,
        rowGap: 4,
      }}
    >
      {words.map((word, index) => {
        const wordStart = delay + index * safeStagger;
        const wordEnd = wordStart + duration;
        const opacity = clampedInterpolate(
          frame,
          [wordStart, wordStart + Math.round(duration * 0.6)],
          [0, 1],
          profile,
        );
        const translateY = clampedInterpolate(
          frame,
          [wordStart + 2, wordEnd],
          [110, 0],
          profile,
        );
        const scale = clampedInterpolate(
          frame,
          [wordStart + 2, wordEnd],
          [0.96, 1],
          profile,
        );

        return (
          <span
            key={`${word}-${index}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              lineHeight: safeLineHeight,
              paddingBlock: '0.08em',
              paddingInline: '0.02em',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                opacity,
                transform: `translate3d(0, ${translateY}%, 0) scale(${scale}) rotate(0.03deg)`,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};
