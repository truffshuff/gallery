import { Column, ForeignKeyColumn, Table } from '@immich/sql-tools';
import { AssetTable } from 'src/schema/tables/asset.table.js';

// How a high frame rate video is meant to be played (specs/2026-12-29-slow-motion-playback-design.md). One row per video
// recorded at 85 fps or more; the row is also the "looked at" stamp.
@Table('asset_slow_motion')
export class AssetSlowMotionTable {
  @ForeignKeyColumn(() => AssetTable, { onDelete: 'CASCADE', onUpdate: 'CASCADE', primary: true, index: false })
  assetId!: string;

  // speed of the slow section; null plays the whole video at normal speed
  @Column({ type: 'real', nullable: true })
  rate!: number | null;
}
