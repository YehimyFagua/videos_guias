import {Composition} from 'remotion';
import {DigitalizaStatusV6Video} from './promo-status/DigitalizaStatusV6Video';
import {
  V6_FPS,
  V6_HEIGHT,
  V6_TOTAL_FRAMES,
  V6_WIDTH,
} from './promo-status/timeline';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DigitalizaStatus"
        component={DigitalizaStatusV6Video}
        durationInFrames={V6_TOTAL_FRAMES}
        fps={V6_FPS}
        width={V6_WIDTH}
        height={V6_HEIGHT}
      />
    </>
  );
};
