import { runMigrations } from '@map-colonies/drizzle-utils';
import type { Logger } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { Client } from 'pg';
import { DB_SCHEMA } from '../common/constants';

/**
 * Applies the pending drizzle migrations on the given client.
 * @param baseFolder - the folder drizzle-utils searches for `db/migrations` or `src/db/migrations`.
 */
export async function applyMigrations(client: Client, baseFolder: string, logger?: Logger): Promise<void> {
  // Session-level, so it holds for every migration in the run: unqualified objects never land in public,
  // regardless of whether a migration sets search_path itself or is applied in its own run.
  await client.query(`SET search_path TO "${DB_SCHEMA}", public`);
  await runMigrations(drizzle({ client, logger: logger ?? false }), DB_SCHEMA, baseFolder);
}
