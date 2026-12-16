import React from 'react';
import {AbsoluteFill, getRemotionEnvironment} from 'remotion';

export const SAFE_ZONE_9_16 = {
  top: 220,
  bottom: 340,
  left: 72,
  right: 120,
} as const;

export interface SafeZoneGuideProps {
  enabled?: boolean;
  studioOnly?: boolean;
}

export const SafeZoneGuide: React.FC<SafeZoneGuideProps> = ({
  enabled = true,
  studioOnly = true,
}) => {
  const {isStudio} = getRemotionEnvironment();
  if (!enabled || (studioOnly && !isStudio)) {
    return null;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 999,
      }}
    >
      {/* Top danger band */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: SAFE_ZONE_9_16.top,
          backgroundColor: 'rgba(239, 68, 68, 0.14)',
          borderBottom: '1.5px dashed rgba(239, 68, 68, 0.7)',
        }}
      />
      {/* Bottom danger band */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: SAFE_ZONE_9_16.bottom,
          backgroundColor: 'rgba(239, 68, 68, 0.14)',
          borderTop: '1.5px dashed rgba(239, 68, 68, 0.7)',
        }}
      />
      {/* Left danger band */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE_9_16.top,
          bottom: SAFE_ZONE_9_16.bottom,
          left: 0,
          width: SAFE_ZONE_9_16.left,
          backgroundColor: 'rgba(245, 158, 11, 0.10)',
          borderRight: '1.5px dashed rgba(245, 158, 11, 0.6)',
        }}
      />
      {/* Right TikTok/Reels action icons column */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE_9_16.top,
          bottom: SAFE_ZONE_9_16.bottom,
          right: 0,
          width: SAFE_ZONE_9_16.right,
          backgroundColor: 'rgba(245, 158, 11, 0.14)',
          borderLeft: '1.5px dashed rgba(245, 158, 11, 0.7)',
        }}
      />
    </AbsoluteFill>
  );
};
