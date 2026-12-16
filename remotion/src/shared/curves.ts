import {Easing, interpolate, spring, type SpringConfig} from 'remotion';

export type MotionProfileName = 'agile' | 'heavy' | 'calm';

export interface MotionProfile {
  ease: (t: number) => number;
  exitEase: (t: number) => number;
  spring: Partial<SpringConfig>;
}

export const MOTION_PROFILES: Record<MotionProfileName, MotionProfile> = {
  // Agile / Tech: outExpo + crisp spring
  agile: {
    ease: Easing.bezier(0.16, 1, 0.3, 1),
    exitEase: Easing.bezier(0.7, 0, 0.84, 0),
    spring: {damping: 18, stiffness: 180, mass: 0.8},
  },
  // Heavy / Impact: smooth power curve + weighted spring
  heavy: {
    ease: Easing.bezier(0.22, 1, 0.36, 1),
    exitEase: Easing.bezier(0.64, 0, 0.78, 0),
    spring: {damping: 24, stiffness: 120, mass: 1.4},
  },
  // Calm / Editorial: gentle glide + damped settle
  calm: {
    ease: Easing.bezier(0.25, 0.1, 0.25, 1),
    exitEase: Easing.bezier(0.55, 0, 1, 0.45),
    spring: {damping: 200, stiffness: 70, mass: 1.2},
  },
};

export const EXIT_CURVE_FAST = Easing.bezier(0.7, 0, 0.84, 0);

/**
 * Always-clamped interpolation helper backed by a named easing curve.
 */
export const clampedInterpolate = (
  frame: number,
  inputRange: readonly [number, number],
  outputRange: readonly [number, number],
  profile: MotionProfileName | ((t: number) => number) = 'agile',
): number => {
  const easing =
    typeof profile === 'function' ? profile : MOTION_PROFILES[profile].ease;
  return interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
};

/**
 * Always-clamped exit interpolation (accelerates out with easeIn).
 */
export const exitInterpolate = (
  frame: number,
  inputRange: readonly [number, number],
  outputRange: readonly [number, number],
  profile: MotionProfileName = 'agile',
): number =>
  interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: MOTION_PROFILES[profile].exitEase,
  });

/**
 * Profile-driven spring helper with optional frame delay.
 */
export const motionSpring = (
  frame: number,
  fps: number,
  delay = 0,
  profile: MotionProfileName = 'agile',
): number =>
  spring({
    fps,
    frame: Math.max(0, frame - delay),
    config: MOTION_PROFILES[profile].spring,
  });
