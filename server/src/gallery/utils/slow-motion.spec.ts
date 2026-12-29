import { getSlowMotionRate, getSlowMotionSection } from 'src/gallery/utils/slow-motion.js';

describe('getSlowMotionRate', () => {
  it.each([
    {
      name: 'iPhone 16 Pro Max, 240 fps slow motion',
      fps: 239.906,
      make: 'Apple',
      fullFrameRateIntent: 0,
      rate: 0.125,
    },
    { name: 'iPhone 13 Pro Max on iOS 17, no tag', fps: 203.974, make: 'Apple', rate: 0.25 },
    { name: 'iPhone 120 fps slow motion', fps: 119.9, make: 'Apple', fullFrameRateIntent: 0, rate: 0.25 },
    { name: 'iPhone 120 fps video at full rate', fps: 119.9, make: 'Apple', fullFrameRateIntent: 1, rate: null },
    { name: 'another camera at 120 fps', fps: 120, make: 'GoPro', rate: null },
    { name: 'another camera that asks for slow motion', fps: 120, make: 'GoPro', fullFrameRateIntent: 0, rate: 0.25 },
    { name: 'just under 210 fps', fps: 209.99, make: 'Apple', rate: 0.25 },
    { name: '210 fps', fps: 210, make: 'Apple', rate: 0.125 },
    { name: '85 fps', fps: 85, make: 'Apple', rate: 0.25 },
    { name: 'an ordinary video with the tag', fps: 60, make: 'Apple', fullFrameRateIntent: 0, rate: null },
    { name: 'no frame rate', fps: null, make: 'Apple', fullFrameRateIntent: 0, rate: null },
  ])('$name', ({ rate, ...source }) => {
    expect(getSlowMotionRate(source)).toBe(rate);
  });
});

describe('getSlowMotionSection', () => {
  const video = { rate: 0.125, duration: 10_000, trimStart: null, trimEnd: null };

  it('slows 15% to 85% of the video', () => {
    expect(getSlowMotionSection(video)).toEqual({ rate: 0.125, startTime: 1.5, endTime: 8.5 });
  });

  it('is absent at normal speed and without a length', () => {
    expect(getSlowMotionSection({ ...video, rate: null })).toBeUndefined();
    expect(getSlowMotionSection({ ...video, duration: null })).toBeUndefined();
  });

  it.each([
    { name: 'around the section', trimStart: 1, trimEnd: 9, section: { rate: 0.125, startTime: 0.5, endTime: 7.5 } },
    { name: 'inside the section', trimStart: 3, trimEnd: 5, section: { rate: 0.125, startTime: 0, endTime: 2 } },
    { name: 'before the section', trimStart: 0, trimEnd: 1, section: undefined },
    { name: 'after the section', trimStart: 9, trimEnd: 10, section: undefined },
  ])('moves with a trim $name', ({ trimStart, trimEnd, section }) => {
    expect(getSlowMotionSection({ ...video, trimStart, trimEnd })).toEqual(section);
  });
});
