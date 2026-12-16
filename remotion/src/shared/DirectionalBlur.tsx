import React, {useId} from 'react';
import {useCurrentFrame} from 'remotion';

export interface DirectionalBlurProps {
  /** Sample the horizontal/vertical position at a given frame so velocity is computed automatically */
  getOffsetAtFrame: (frame: number) => {x: number; y: number};
  /** Multiplier for directional blur strength */
  strength?: number;
  /** Maximum Gaussian blur radius in pixels */
  maxBlur?: number;
  children: React.ReactNode;
}

export const DirectionalBlur: React.FC<DirectionalBlurProps> = ({
  getOffsetAtFrame,
  strength = 0.45,
  maxBlur = 18,
  children,
}) => {
  const frame = useCurrentFrame();
  const filterId = useId();

  const curr = getOffsetAtFrame(frame);
  const prev = getOffsetAtFrame(Math.max(0, frame - 1));

  const blurX = Math.min(maxBlur, Math.abs(curr.x - prev.x) * strength);
  const blurY = Math.min(maxBlur, Math.abs(curr.y - prev.y) * strength);
  const needsFilter = blurX > 0.25 || blurY > 0.25;

  return (
    <>
      {needsFilter && (
        <svg
          width={0}
          height={0}
          style={{position: 'absolute', pointerEvents: 'none'}}
          aria-hidden="true"
        >
          <defs>
            <filter id={filterId}>
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation={`${blurX.toFixed(2)} ${blurY.toFixed(2)}`}
              />
            </filter>
          </defs>
        </svg>
      )}
      <div
        style={{
          transform: `translate3d(${curr.x.toFixed(2)}px, ${curr.y.toFixed(2)}px, 0)`,
          filter: needsFilter ? `url(#${filterId})` : undefined,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </>
  );
};
