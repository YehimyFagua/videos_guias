import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {MOTION_PROFILES, type MotionProfileName} from './curves';

export interface CameraPose {
  /** Frame timestamp for this camera keyframe */
  at: number;
  /** Target zoom multiplier (1 = 100%) */
  zoom: number;
  /** Horizontal offset in pixels */
  x: number;
  /** Vertical offset in pixels */
  y: number;
  /** When true, snaps immediately to this pose at `at` instead of interpolating from previous pose */
  cut?: boolean;
}

export interface CameraRigProps {
  poses: CameraPose[];
  profile?: MotionProfileName;
  children: React.ReactNode;
}

export const CameraRig: React.FC<CameraRigProps> = ({
  poses,
  profile = 'calm',
  children,
}) => {
  const frame = useCurrentFrame();

  if (poses.length === 0) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const sorted = [...poses].sort((a, b) => a.at - b.at);
  let active = sorted[0];

  if (frame >= sorted[sorted.length - 1].at) {
    active = sorted[sorted.length - 1];
  } else {
    for (let i = 0; i < sorted.length - 1; i++) {
      const fromPose = sorted[i];
      const toPose = sorted[i + 1];
      if (frame >= fromPose.at && frame < toPose.at) {
        if (toPose.cut) {
          active = fromPose;
        } else {
          const ease = MOTION_PROFILES[profile].ease;
          const t = interpolate(frame, [fromPose.at, toPose.at], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: ease,
          });
          active = {
            at: frame,
            zoom: fromPose.zoom + (toPose.zoom - fromPose.zoom) * t,
            x: fromPose.x + (toPose.x - fromPose.x) * t,
            y: fromPose.y + (toPose.y - fromPose.y) * t,
          };
        }
        break;
      }
    }
  }

  return (
    <AbsoluteFill
      style={{
        transform: `translate3d(${active.x.toFixed(2)}px, ${active.y.toFixed(2)}px, 0) scale(${active.zoom.toFixed(4)})`,
        transformOrigin: 'center center',
        willChange: 'transform',
        translate: '-10.7px 23.1px'
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
