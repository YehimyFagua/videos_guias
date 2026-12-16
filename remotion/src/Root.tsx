import {Composition} from 'remotion';
import {StudioStarter} from './StudioStarter';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="StudioStarter"
      component={StudioStarter}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
