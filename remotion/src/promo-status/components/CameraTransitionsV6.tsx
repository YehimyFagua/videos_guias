import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import type React from 'react';
import {AbsoluteFill, Easing, interpolate} from 'remotion';

export type CameraGlideProps = {
  direction: 'left' | 'right' | 'forward' | 'relay';
};

const CameraGlidePresentation: React.FC<
  TransitionPresentationComponentProps<CameraGlideProps>
> = ({children, presentationProgress, presentationDirection, passedProps}) => {
  const p = interpolate(presentationProgress, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Clean non-ghosting sequential relay (used for Beat 1->2 & Beat 3B->4):
  // Exiting swiftly slides & clears to opacity 0 by p=0.45 BEFORE entering reveals at p=0.45..1.0
  if (passedProps.direction === 'relay') {
    if (presentationDirection === 'exiting') {
      const outT = interpolate(p, [0, 0.44], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      return (
        <AbsoluteFill
          style={{
            opacity: 1 - outT,
            transform: `translate3d(${(-outT * 180).toFixed(1)}px, 0, 0) scale(${(1 - outT * 0.05).toFixed(4)})`,
          }}
        >
          {children}
        </AbsoluteFill>
      );
    }

    const inT = interpolate(p, [0.46, 1], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return (
      <AbsoluteFill
        style={{
          opacity: inT,
          transform: `translate3d(${((1 - inT) * 140).toFixed(1)}px, 0, 0) scale(${(0.96 + inT * 0.04).toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (passedProps.direction === 'forward') {
    if (presentationDirection === 'exiting') {
      return (
        <AbsoluteFill
          style={{
            opacity: 1 - p,
            transform: `scale(${(1 + p * 0.06).toFixed(4)})`,
          }}
        >
          {children}
        </AbsoluteFill>
      );
    }
    return (
      <AbsoluteFill
        style={{
          opacity: p,
          transform: `scale(${(0.95 + p * 0.05).toFixed(4)})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  // Smooth lateral pan + simultaneous opacity crossfade over shared root canvas (zero vertical seam)
  const sign = passedProps.direction === 'left' ? -1 : 1;
  if (presentationDirection === 'exiting') {
    const tx = sign * p * 420;
    return (
      <AbsoluteFill
        style={{
          opacity: 1 - p,
          transform: `translate3d(${tx.toFixed(1)}px, 0, 0)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const tx = -sign * (1 - p) * 420;
  return (
    <AbsoluteFill
      style={{
        opacity: p,
        transform: `translate3d(${tx.toFixed(1)}px, 0, 0)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export function cameraGlide(
  props: CameraGlideProps,
): TransitionPresentation<CameraGlideProps> {
  return {
    component: CameraGlidePresentation,
    props,
  };
}
