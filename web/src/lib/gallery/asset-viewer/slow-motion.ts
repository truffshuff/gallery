import type { AssetResponseDto } from '@immich/sdk';
import type { Attachment } from 'svelte/attachments';

type SlowMotion = NonNullable<AssetResponseDto['slowMotion']>;

const RAMP_SECONDS = 0.2;

// Apple's own values, the same at every slow speed.
const CHANGING_VOLUME = 0.15;
const SLOW_VOLUME = 0.25;

/** 0 outside the slow section, 1 inside, and between the two at its ends. */
const slownessAt = ({ startTime, endTime }: SlowMotion, time: number) => {
  const ramp = Math.min(RAMP_SECONDS, (endTime - startTime) / 3);
  // A trim that cut into the section starts it slow.
  const fromStart = startTime === 0 ? 1 : (time - startTime) / ramp;
  const fromEnd = (endTime - time) / ramp;
  return Math.min(Math.max(Math.min(fromStart, fromEnd), 0), 1);
};

/** The speed at `time`: 1 outside the slow section, easing in and out at its ends as Apple's players do. */
export const slowMotionRateAt = (slowMotion: SlowMotion, time: number) =>
  1 - (1 - slowMotion.rate) * slownessAt(slowMotion, time);

/** The share of the volume at `time`: quieter in the slow section, and quietest while the speed changes. */
export const slowMotionVolumeAt = (slowMotion: SlowMotion, time: number) => {
  const slowness = slownessAt(slowMotion, time);
  return slowness < 0.5
    ? 1 - (1 - CHANGING_VOLUME) * 2 * slowness
    : CHANGING_VOLUME + (SLOW_VOLUME - CHANGING_VOLUME) * (2 * slowness - 1);
};

/** Turns the sound down by a share, while `volume` stays what was chosen: the player shows it and remembers it. */
const quieten = (video: HTMLVideoElement) => {
  const element = Object.getPrototypeOf(video) as HTMLVideoElement;
  let chosen = video.volume;
  let share = 1;
  const apply = () => Reflect.set(element, 'volume', chosen * share, video);
  Object.defineProperty(video, 'volume', {
    configurable: true,
    get: () => chosen,
    set: (volume: number) => {
      chosen = volume;
      apply();
    },
  });

  return {
    to: (value: number) => {
      if (value !== share) {
        share = value;
        apply();
      }
    },
    release: () => {
      Reflect.deleteProperty(video, 'volume');
      video.volume = chosen;
    },
  };
};

/**
Plays the slow section of a slow-motion video slowly. A speed chosen in the menu wins until the next video, so the
whole video can still be watched at normal speed. The sound gets deeper with the speed, as Apple's players do it: kept at
its pitch, it is garbled this slow. It gets quieter too.
*/
export const slowMotionPlayback = (slowMotion: SlowMotion | undefined): Attachment<HTMLVideoElement> => {
  return (video) => {
    if (!slowMotion) {
      return;
    }

    let applied = video.playbackRate;
    let frame = 0;
    video.preservesPitch = false;
    const sound = quieten(video);
    let isReleased = false;

    const update = () => {
      sound.to(slowMotionVolumeAt(slowMotion, video.currentTime));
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
      if (isReleased) {
        return;
      }
      isReleased = true;
      stop();
      sound.release();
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
