import React from 'react';
import {Audio} from '@remotion/media';
import {Sequence, staticFile} from 'remotion';
import {clampedInterpolate} from '../shared/curves';
import {V6_TOTAL_FRAMES} from './timeline';

const V6_SFX = [
  {frame: 0, file: 'sub-drop.wav', volume: 0.22},
  {frame: 4, file: 'sfx-msg-in.wav', volume: 0.18},
  {frame: 14, file: 'pop.wav', volume: 0.14},
  {frame: 30, file: 'sfx-msg-in.wav', volume: 0.16},
  {frame: 46, file: 'error-cell.wav', volume: 0.15},
  {frame: 94, file: 'sfx-open.wav', volume: 0.20},
  {frame: 106, file: 'pop.wav', volume: 0.16},
  {frame: 222, file: 'sfx-ui-slide.wav', volume: 0.20},
  {frame: 248, file: 'sfx-tap.wav', volume: 0.15},
  {frame: 271, file: 'sfx-ui-slide.wav', volume: 0.20},
  {frame: 323, file: 'sfx-mouse-click.wav', volume: 0.24},
  {frame: 330, file: 'pop.wav', volume: 0.18},
  {frame: 371, file: 'whoosh.wav', volume: 0.18},
  {frame: 397, file: 'sfx-toggle-off.wav', volume: 0.26},
  {frame: 406, file: 'pop.wav', volume: 0.16},
  {frame: 416, file: 'pop.wav', volume: 0.16},
  {frame: 426, file: 'ding.wav', volume: 0.18},
  {frame: 487, file: 'sfx-ui-slide.wav', volume: 0.20},
  {frame: 514, file: 'ding.wav', volume: 0.20},
  {frame: 559, file: 'sfx-chime-publish.wav', volume: 0.20},
  {frame: 614, file: 'sfx-whoosh-crystal.wav', volume: 0.20},
  {frame: 719, file: 'sfx-cta-click.wav', volume: 0.26},
];

export const AudioTrackV6: React.FC = () => {
  return (
    <>
      <Audio
        src={staticFile('promo-status/bgm.mp3')}
        volume={(f) => {
          const introFade = clampedInterpolate(f, [0, 8], [0.1, 0.28], 'calm');
          const duckDown = clampedInterpolate(f, [2, 10], [0.28, 0.13], 'calm');
          const duckUp = clampedInterpolate(f, [704, 724], [0.13, 0.25], 'calm');
          const tailFade = clampedInterpolate(
            f,
            [759, V6_TOTAL_FRAMES],
            [1, 0],
            'calm',
          );

          let base = introFade;
          if (f >= 10 && f < 704) {
            base = 0.13;
          } else if (f >= 2 && f < 10) {
            base = duckDown;
          } else if (f >= 704) {
            base = duckUp;
          }
          return base * tailFade;
        }}
      />

      <Audio src={staticFile('promo-status/voice.mp3')} volume={1.0} />

      {V6_SFX.map((cue, idx) => (
        <Sequence key={`${cue.file}-${idx}`} from={cue.frame} durationInFrames={42}>
          <Audio src={staticFile(`sfx/${cue.file}`)} volume={cue.volume} />
        </Sequence>
      ))}
    </>
  );
};
