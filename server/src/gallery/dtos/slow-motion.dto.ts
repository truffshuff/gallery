import z from 'zod';

const seconds = (description: string) => z.number().meta({ format: 'double' }).min(0).describe(description);

const AssetSlowMotionResponseSchema = z
  .object({
    rate: z.number().meta({ format: 'double' }).describe('Playback speed of the slow section, for example 0.125'),
    startTime: seconds('Start of the slow section, in seconds from the start of the played video'),
    endTime: seconds('End of the slow section, in seconds from the start of the played video'),
  })
  .meta({ id: 'AssetSlowMotionResponseDto' });

export const SlowMotionAssetResponseExtension = {
  slowMotion: AssetSlowMotionResponseSchema.optional().describe(
    'The section a player slows down, for a video recorded to be watched in slow motion. Present only on single-asset reads of such a video; absent on servers that predate it.',
  ),
};
