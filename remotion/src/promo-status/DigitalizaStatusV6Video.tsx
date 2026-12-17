import React from 'react';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AudioTrackV6} from './AudioTrackV6';
import {CaptionsOverlayV6} from './CaptionsOverlayV6';
import {cameraGlide} from './components/CameraTransitionsV6';
import {IsometricStudioCanvas} from './components/IsometricStudioCanvas';
import {SectionHeaderKinetic} from './components/SectionHeaderKinetic';
import {Beat1PainV6} from './scenes/Beat1PainV6';
import {Beat2InfraV6} from './scenes/Beat2InfraV6';
import {Beat3AWebV6} from './scenes/Beat3AWebV6';
import {Beat3BShopV6} from './scenes/Beat3BShopV6';
import {Beat4SoftwareV6} from './scenes/Beat4SoftwareV6';
import {Beat5Stats247V6} from './scenes/Beat5Stats247V6';
import {Beat6ClosingV6} from './scenes/Beat6ClosingV6';
import {V6_SCENES, V6_TRANSITIONS} from './timeline';

export const DigitalizaStatusV6Video: React.FC = () => {
  const frame = useCurrentFrame();

  // Single continuous root isometric canvas across all 780 frames -> ZERO vertical seams on pan
  const showCircuitPulses =
    (frame >= 88 && frame < 275) || (frame >= 356 && frame < 614);
  const showAscendingLines = frame >= 485 && frame < 618;
  const showVignette = frame >= 614;

  return (
    <AbsoluteFill style={{backgroundColor: '#FFFFFF'}}>
      <IsometricStudioCanvas
        panOffsetX={Math.round(frame * 0.9)}
        panOffsetY={Math.round(frame * 0.3)}
        showCircuitPulses={showCircuitPulses}
        showAscendingLines={showAscendingLines}
        showVignette={showVignette}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence
          durationInFrames={V6_SCENES.beat1Pain.duration}
          style={{
            translate: '0px 61.4px'
          }}
        >
          <Beat1PainV6 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({durationInFrames: V6_TRANSITIONS.panToInfra})}
          presentation={cameraGlide({direction: 'relay'})}
        />

        <TransitionSeries.Sequence durationInFrames={V6_SCENES.beat2Infra.duration}>
          <Beat2InfraV6 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({durationInFrames: V6_TRANSITIONS.panToWeb})}
          presentation={cameraGlide({direction: 'left'})}
        />

        <TransitionSeries.Sequence
          durationInFrames={V6_SCENES.beat3AWeb.duration}
          style={{
            translate: '36.3px 0px',
            scale: 1.049
          }}
        >
          <Beat3AWebV6 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({durationInFrames: V6_TRANSITIONS.panToShop})}
          presentation={cameraGlide({direction: 'left'})}
        />

        <TransitionSeries.Sequence
          durationInFrames={V6_SCENES.beat3BShop.duration}
          style={{
            translate: '0px 67px'
          }}
        >
          <Beat3BShopV6 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({durationInFrames: V6_TRANSITIONS.panToSoftware})}
          presentation={cameraGlide({direction: 'relay'})}
        />

        <TransitionSeries.Sequence durationInFrames={V6_SCENES.beat4Software.duration}>
          <Beat4SoftwareV6 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({durationInFrames: V6_TRANSITIONS.panToStats})}
          presentation={cameraGlide({direction: 'right'})}
        />

        <TransitionSeries.Sequence durationInFrames={V6_SCENES.beat5Stats247.duration}>
          <Beat5Stats247V6 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          timing={linearTiming({durationInFrames: V6_TRANSITIONS.dissolveToClose})}
          presentation={fade()}
        />

        <TransitionSeries.Sequence
          durationInFrames={V6_SCENES.beat6Closing.duration}
          style={{
            translate: '33.5px 53px'
          }}
        >
          <Beat6ClosingV6 />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <SectionHeaderKinetic />
      <CaptionsOverlayV6 />
      <AudioTrackV6 />
    </AbsoluteFill>
  );
};
