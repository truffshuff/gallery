import { AssetType } from 'src/enum.js';
import { MetadataService } from 'src/services/metadata.service.js';
import { AssetFactory } from 'test/factories/asset.factory.js';
import { videoInfoStub } from 'test/fixtures/media.stub.js';
import { getForMetadataExtraction } from 'test/mappers.js';
import { newTestService } from 'test/utils.js';

describe(`${MetadataService.name} slow motion of an iPhone video`, () => {
  // The name of the tag is the one the bundled exiftool gives it, which other versions write differently.
  it.each([
    { intent: 0, rate: 0.125 },
    { intent: 1, rate: null },
  ])('saves the rate $rate for FullFrameRatePlaybackIntent $intent', async ({ intent, rate }) => {
    const { sut, mocks } = newTestService(MetadataService);
    const asset = AssetFactory.create({ type: AssetType.Video });
    const { videoStreams, ...info } = videoInfoStub.videoStreamH264;
    mocks.assetJob.getForMetadataExtraction.mockResolvedValue(getForMetadataExtraction(asset));
    mocks.storage.stat.mockResolvedValue({ size: 1, mtime: new Date(), birthtime: new Date() } as any);
    mocks.media.probe.mockResolvedValue({ ...info, videoStreams: [{ ...videoStreams[0], frameRate: 239.9 }] });
    mocks.metadata.readTags.mockResolvedValue({ Make: 'Apple', FullFrameRatePlaybackIntent: intent });

    await sut.handleMetadataExtraction({ id: asset.id });

    expect(mocks.slowMotion.upsert).toHaveBeenCalledWith(asset.id, rate);
  });
});
