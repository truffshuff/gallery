import { Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { InjectKysely } from 'nestjs-kysely';
import { DummyValue, GenerateSql } from 'src/decorators.js';
import { AssetType } from 'src/enum.js';
import { SLOW_MOTION_MIN_FPS } from 'src/gallery/utils/slow-motion.js';
import { DB } from 'src/schema/index.js';
import { asUuid } from 'src/utils/database.js';

@Injectable()
export class SlowMotionRepository {
  constructor(@InjectKysely() private db: Kysely<DB>) {}

  @GenerateSql({ params: [DummyValue.UUID] })
  get(assetId: string) {
    return this.db
      .selectFrom('asset_slow_motion')
      .innerJoin('asset', 'asset.id', 'asset_slow_motion.assetId')
      .leftJoin('asset_video_trim', 'asset_video_trim.assetId', 'asset.id')
      .select([
        'asset_slow_motion.rate',
        'asset.duration',
        'asset_video_trim.startTime as trimStart',
        'asset_video_trim.endTime as trimEnd',
      ])
      .where('asset_slow_motion.assetId', '=', asUuid(assetId))
      .executeTakeFirst();
  }

  @GenerateSql({ params: [DummyValue.UUID, 0.125] })
  async upsert(assetId: string, rate: number | null) {
    await this.db
      .insertInto('asset_slow_motion')
      .values({ assetId, rate })
      .onConflict((oc) => oc.column('assetId').doUpdateSet({ rate }))
      .execute();
  }

  @GenerateSql({ params: [DummyValue.UUID] })
  async delete(assetId: string) {
    await this.db.deleteFrom('asset_slow_motion').where('assetId', '=', asUuid(assetId)).execute();
  }

  /** High frame rate videos whose metadata was read before slow motion was looked for. */
  @GenerateSql({ params: [], stream: true })
  streamUnread() {
    return this.db
      .selectFrom('asset')
      .innerJoin('asset_exif', 'asset_exif.assetId', 'asset.id')
      .leftJoin('asset_slow_motion', 'asset_slow_motion.assetId', 'asset.id')
      .select('asset.id')
      .where('asset.type', '=', AssetType.Video)
      .where('asset.deletedAt', 'is', null)
      .where('asset_exif.fps', '>=', SLOW_MOTION_MIN_FPS)
      .where('asset_slow_motion.assetId', 'is', null)
      .stream();
  }
}
