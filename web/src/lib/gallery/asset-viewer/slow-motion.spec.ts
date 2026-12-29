import { slowMotionPlayback, slowMotionRateAt } from '#lib/gallery/asset-viewer/slow-motion.ts';

const slowMotion = { rate: 0.125, startTime: 1.5, endTime: 8.5 };

class FakeVideo extends EventTarget {
  currentTime = 0;
  paused = true;
  preservesPitch = true;
  readyState: number = HTMLMediaElement.HAVE_ENOUGH_DATA;
  #rate = 1;
  get playbackRate() {
    return this.#rate;
  }
  set playbackRate(rate: number) {
    this.#rate = rate;
    this.dispatchEvent(new Event('ratechange'));
  }
}

describe('slowMotionRateAt', () => {
  it('is slow inside the section only', () => {
    expect(slowMotionRateAt(slowMotion, 0)).toBe(1);
    expect(slowMotionRateAt(slowMotion, 1.5)).toBe(1);
    expect(slowMotionRateAt(slowMotion, 5)).toBe(0.125);
    expect(slowMotionRateAt(slowMotion, 8.5)).toBe(1);
    expect(slowMotionRateAt(slowMotion, 10)).toBe(1);
  });

  it('eases in and out', () => {
    expect(slowMotionRateAt(slowMotion, 1.6)).toBeCloseTo(0.5625);
    expect(slowMotionRateAt(slowMotion, 8.4)).toBeCloseTo(0.5625);
  });

  it('reaches the slow speed in a very short section', () => {
    expect(slowMotionRateAt({ rate: 0.25, startTime: 0.1, endTime: 0.4 }, 0.25)).toBe(0.25);
  });

  it('starts slow when a trim cut into the section', () => {
    expect(slowMotionRateAt({ rate: 0.25, startTime: 0, endTime: 2 }, 0)).toBe(0.25);
  });
});

describe('slowMotionPlayback', () => {
  let frame: (() => void) | undefined;
  let video: FakeVideo;
  let detach: (() => void) | void;

  const at = (time: number) => {
    video.currentTime = time;
    frame?.();
  };

  beforeEach(() => {
    vi.stubGlobal('requestAnimationFrame', (callback: () => void) => {
      frame = callback;
      return 1;
    });
    vi.stubGlobal('cancelAnimationFrame', () => (frame = undefined));
    video = new FakeVideo();
    detach = slowMotionPlayback(slowMotion)(video as unknown as HTMLVideoElement);
    video.dispatchEvent(new Event('play'));
  });

  afterEach(() => {
    detach?.();
    vi.unstubAllGlobals();
  });

  it('slows the section and goes back to normal, again when it loops', () => {
    for (let round = 0; round < 2; round++) {
      at(0);
      expect(video.playbackRate).toBe(1);
      at(5);
      expect(video.playbackRate).toBe(0.125);
      at(9);
      expect(video.playbackRate).toBe(1);
    }
  });

  it('lets the sound get deeper, until a speed is chosen in the menu', () => {
    expect(video.preservesPitch).toBe(false);
    at(5);
    video.playbackRate = 2;
    expect(video.preservesPitch).toBe(true);
  });

  it('leaves a speed chosen in the menu alone', () => {
    at(5);
    video.playbackRate = 1;
    at(5.1);
    expect(video.playbackRate).toBe(1);
  });

  it('goes on after the stream was loaded again', () => {
    at(5);
    video.readyState = HTMLMediaElement.HAVE_NOTHING;
    video.playbackRate = 1;
    video.readyState = HTMLMediaElement.HAVE_ENOUGH_DATA;
    at(5);
    expect(video.playbackRate).toBe(0.125);
  });

  it('gives the normal speed back when it lets go', () => {
    at(5);
    detach?.();
    expect(video.playbackRate).toBe(1);
  });

  it('does nothing to other videos', () => {
    const other = new FakeVideo();
    expect(slowMotionPlayback(undefined)(other as unknown as HTMLVideoElement)).toBeUndefined();
  });
});
