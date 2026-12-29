import type { AssetResponseDto } from '@immich/sdk';
import type { Attachment } from 'svelte/attachments';

type SlowMotion = NonNullable<AssetResponseDto['slowMotion']>;

const RAMP_SECONDS = 0.2;

/** The speed at `time`: 1 outside the slow section, easing in and out at its ends as Apple's players do. */
export const slowMotionRateAt = ({ rate, startTime, endTime }: SlowMotion, time: number) => {
  const ramp = Math.min(RAMP_SECONDS, (endTime - startTime) / 3);
  // A trim that cut into the section starts it slow.
  const fromStart = startTime === 0 ? 1 : (time - startTime) / ramp;
  const fromEnd = (endTime - time) / ramp;
  const slowness = Math.min(Math.max(Math.min(fromStart, fromEnd), 0), 1);
  return 1 - (1 - rate) * slowness;
};

/**
Plays the slow section of a slow-motion video slowly. A speed chosen in the menu wins until the next video, so the
whole video can still be watched at normal speed. The sound gets deeper with the speed, as Apple's players do it: kept at
its pitch, it is garbled this slow.
*/
export const slowMotionPlayback = (slowMotion: SlowMotion | undefined): Attachment<HTMLVideoElement> => {
  return (video) => {
    if (!slowMotion) {
      return;
    }

    let applied = video.playbackRate;
    let frame = 0;
    video.preservesPitch = false;

    const update = () => {
      const rate = slowMotionRateAt(slowMotion, video.currentTime);
      if (Math.abs(rate - applied) > 0.01 || (rate !== applied && (rate === 1 || rate === slowMotion.rate))) {
        applied = rate;
        video.playbackRate = rate;
      }
    };
    const tick = () => {
      update();
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      tick();
    };
    const stop = () => cancelAnimationFrame(frame);
    const onRateChange = () => {
      // Loading, as a renewed stream does, sets the speed back by itself.
      if (video.readyState === HTMLMediaElement.HAVE_NOTHING) {
        applied = video.playbackRate;
        return;
      }
      if (Math.abs(video.playbackRate - applied) > 0.001) {
        release();
      }
    };
    const release = () => {
      stop();
      video.preservesPitch = true;
      video.removeEventListener('play', start);
      video.removeEventListener('pause', stop);
      video.removeEventListener('ratechange', onRateChange);
    };

    video.addEventListener('play', start);
    video.addEventListener('pause', stop);
    video.addEventListener('ratechange', onRateChange);
    if (!video.paused) {
      start();
    }

    return () => {
      release();
      if (video.playbackRate === applied) {
        video.playbackRate = 1;
      }
    };
  };
};
