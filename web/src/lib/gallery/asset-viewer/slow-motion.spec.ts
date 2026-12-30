import { slowMotionPlayback, slowMotionRateAt, slowMotionVolumeAt } from '#lib/gallery/asset-viewer/slow-motion.ts';

const slowMotion = { rate: 0.125, startTime: 1.5, endTime: 8.5 };

class FakeVideo extends EventTarget {
  currentTime = 0;
  paused = true;
  preservesPitch = true;
  readyState: number = HTMLMediaElement.HAVE_ENOUGH_DATA;
  #rate = 1;
  #volume = 1;
  get volume() {
    return this.#volume;
  }
  set volume(volume: number) {
    this.#volume = volume;
  }
  get heard() {
    return this.#volume;
  }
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

  it('changes at once, as each change makes Safari stop for a moment', () => {
    const rates = Array.from({ length: 1000 }, (_, index) => slowMotionRateAt(slowMotion, index / 100));
    expect(rates.filter((rate, index) => index > 0 && rate !== rates[index - 1])).toEqual([0.125, 1]);
  });

  it('reaches the slow speed in a very short section', () => {
    expect(slowMotionRateAt({ rate: 0.25, startTime: 0.1, endTime: 0.4 }, 0.25)).toBe(0.25);
  });

  it('starts slow when a trim cut into the section', () => {
    expect(slowMotionRateAt({ rate: 0.25, startTime: 0, endTime: 2 }, 0)).toBe(0.25);
  });
});

describe('slowMotionVolumeAt', () => {
  it('is quieter in the section, and quietest on the way there and back', () => {
    const volumes = [0, 1.5, 1.6, 5, 8.4, 8.5, 10].map((time) => slowMotionVolumeAt(slowMotion, time));
    for (const [index, volume] of [1, 1, 0.15, 0.25, 0.15, 1, 1].entries()) {
      expect(volumes[index]).toBeCloseTo(volume);
    }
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

  it('turns the sound down in the section, and still shows the volume that was chosen', () => {
    at(5);
    expect(video.heard).toBe(0.25);
    expect(video.volume).toBe(1);
    video.volume = 0.5;
    expect(video.heard).toBe(0.125);
    expect(video.volume).toBe(0.5);
    at(9);
    expect(video.heard).toBe(0.5);
  });

  it('gives the volume back when a speed is chosen or it lets go', () => {
    video.volume = 0.8;
    at(5);
    video.playbackRate = 2;
    expect(video.heard).toBe(0.8);
    video.volume = 0.6;
    detach?.();
    expect(video.heard).toBe(0.6);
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
