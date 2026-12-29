/** Apple's players slow down videos recorded at this frame rate or more. */
export const SLOW_MOTION_MIN_FPS = 85;
const EIGHTH_SPEED_MIN_FPS = 210;
const SECTION_START = 0.15;
const SECTION_END = 0.85;

type SlowMotionSource = { fps?: number | null; make?: string | null; fullFrameRateIntent?: unknown };

/**
The speed of the slow section as Apple's players choose it, null for normal speed. The file says so itself since iOS 18
(0 is slow, 1 is normal). Before that every high frame rate video of an iPhone was a slow-motion one, but other cameras
also record 120 fps for smooth playback, so a file of theirs without the tag plays at normal speed.
*/
export const getSlowMotionRate = ({ fps, make, fullFrameRateIntent }: SlowMotionSource): number | null => {
  if (!fps || fps < SLOW_MOTION_MIN_FPS) {
    return null;
  }

  const isTagged = fullFrameRateIntent !== undefined && fullFrameRateIntent !== null;
  const isSlow = isTagged ? Number(fullFrameRateIntent) === 0 : make === 'Apple';
  if (!isSlow) {
    return null;
  }

  return fps < EIGHTH_SPEED_MIN_FPS ? 0.25 : 0.125;
};

type SlowMotionRow = {
  rate: number | null;
  /** of the original, in milliseconds */
  duration: number | null;
  /** the kept part of a trimmed video, in seconds */
  trimStart: number | null;
  trimEnd: number | null;
};

/** The slow section in the video that is served, which starts at the trim for a trimmed one. */
export const getSlowMotionSection = ({ rate, duration, trimStart, trimEnd }: SlowMotionRow) => {
  if (!rate || !duration) {
    return;
  }

  const seconds = duration / 1000;
  const offset = trimStart ?? 0;
  const startTime = Math.max(seconds * SECTION_START - offset, 0);
  const endTime = Math.min(seconds * SECTION_END, trimEnd ?? seconds) - offset;
  return endTime > startTime ? { rate, startTime, endTime } : undefined;
};
