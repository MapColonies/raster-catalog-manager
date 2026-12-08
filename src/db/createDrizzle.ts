import { initConnection } from '@map-colonies/drizzle-utils';
import type { Logger } from '@map-colonies/js-logger';
import type { commonDbFullV1Type, commonDbFullV3Type } from '@map-colonies/schemas';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { Pool } from 'pg';

export type Db = NodePgDatabase;
export type DbTransaction = Parameters<Parameters<Db['transaction']>[0]>[0];
/** What repositories accept, so the same code runs inside or outside a transaction. */
export type DbExecutor = Db | DbTransaction;

/**
 * Opens a connection pool and verifies it with a first query.
 * Tables are declared with their schema (`pgSchema`), so queries don't depend on the session's `search_path`.
 */
export async function createPool(dbConfig: commonDbFullV3Type, logger: Logger): Promise<Pool> {
  // drizzle-utils is typed for V1, which requires ssl.ca when ssl is enabled (it reads the file unconditionally).
  return initConnection(dbConfig as commonDbFullV1Type, {
    onError: (err) => logger.error({ msg: 'database connection error', err }),
  });
}

export function createDrizzle(pool: Pool): Db {
  return drizzle({ client: pool });
}
