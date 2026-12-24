import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { PostgreSqlContainer } from '@testcontainers/postgresql';
import { Client } from 'pg';
import type { TestProject } from 'vitest/node';
import { applyMigrations } from '../../../src/db/applyMigrations';

interface TestDbConnection {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

declare module 'vitest' {
  export interface ProvidedContext {
    db: TestDbConnection;
  }
}

const DEFAULT_POSTGIS_IMAGE = 'postgis/postgis:15-3.3';
const MIGRATIONS_FOLDER = path.resolve(process.cwd(), 'src/db/migrations');

function hasMigrations(): boolean {
  if (!existsSync(MIGRATIONS_FOLDER)) {
    return false;
  }
  return readdirSync(MIGRATIONS_FOLDER, { withFileTypes: true }).some(
    (entry) => entry.isDirectory() && existsSync(path.join(MIGRATIONS_FOLDER, entry.name, 'migration.sql'))
  );
}

async function migrate(connection: TestDbConnection): Promise<void> {
  // drizzle-utils throws when there is no migration at all; the first one arrives with the v8 tables.
  if (!hasMigrations()) {
    console.warn(`no migrations in ${MIGRATIONS_FOLDER}, skipping`);
    return;
  }
  const client = new Client({ ...connection, user: connection.username });
  await client.connect();
  try {
    await applyMigrations(client, process.cwd());
  } finally {
    await client.end();
  }
}

function connectionFromEnv(): TestDbConnection {
  const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env;
  if (DB_HOST === undefined || DB_USER === undefined || DB_PASSWORD === undefined || DB_NAME === undefined) {
    throw new Error('USE_EXTERNAL_DB=true requires DB_HOST, DB_USER, DB_PASSWORD and DB_NAME');
  }
  return { host: DB_HOST, port: Number(DB_PORT ?? '5432'), username: DB_USER, password: DB_PASSWORD, database: DB_NAME };
}

/**
 * Starts a PostGIS container (image from POSTGIS_IMAGE) once per run and applies the migrations.
 * With USE_EXTERNAL_DB=true it uses the database given by the DB_* variables instead.
 */
export default async function setup(project: TestProject): Promise<(() => Promise<void>) | undefined> {
  if (process.env.USE_EXTERNAL_DB === 'true') {
    const connection = connectionFromEnv();
    await migrate(connection);
    project.provide('db', connection);
    return undefined;
  }

  const container = await new PostgreSqlContainer(process.env.POSTGIS_IMAGE ?? DEFAULT_POSTGIS_IMAGE).start();
  const connection: TestDbConnection = {
    host: container.getHost(),
    port: container.getPort(),
    username: container.getUsername(),
    password: container.getPassword(),
    database: container.getDatabase(),
  };

  try {
    await migrate(connection);
  } catch (error) {
    await container.stop();
    throw error;
  }
  project.provide('db', connection);

  return async (): Promise<void> => {
    await container.stop();
  };
}

export type { TestDbConnection };
