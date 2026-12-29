import { Kysely, sql } from 'kysely';

// Slow-motion playback (specs/2026-12-29-slow-motion-playback-design.md).
export async function up(db: Kysely<any>): Promise<void> {
  await sql`CREATE TABLE "asset_slow_motion" (
  "assetId" uuid NOT NULL,
  "rate" real,
  CONSTRAINT "asset_slow_motion_assetId_fkey" FOREIGN KEY ("assetId") REFERENCES "asset" ("id") ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT "asset_slow_motion_pkey" PRIMARY KEY ("assetId")
);`.execute(db);
}

// Read from the original files, which are untouched, and read again after an upgrade, so nothing is moved back.
export async function down(db: Kysely<any>): Promise<void> {
  await sql`DROP TABLE "asset_slow_motion";`.execute(db);
}
