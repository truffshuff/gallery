import { Injectable } from '@nestjs/common';
import { OnEvent } from 'src/decorators.js';
import { ImmichWorker, JobName } from 'src/enum.js';
import { BaseService } from 'src/services/base.service.js';
import { batched } from 'src/utils/misc.js';

/** Slow-motion playback (specs/2026-12-29-slow-motion-playback-design.md). */
@Injectable()
export class SlowMotionService extends BaseService {
  // Videos from before the feature: only their files say how they are meant to be played.
  @OnEvent({ name: 'AppBootstrap', workers: [ImmichWorker.Microservices] })
  async onBootstrap() {
    for await (const assets of batched(this.slowMotionRepository.streamUnread())) {
      await this.jobRepository.queueAll(
        assets.map((asset) => ({ name: JobName.AssetExtractMetadata, data: { id: asset.id } })),
      );
    }
  }
}
