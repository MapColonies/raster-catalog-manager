// Standalone entrypoint that applies pending Drizzle migrations and exits.
// It is not part of the service runtime; it is run manually from the service image with the command overridden (see README).
import { createConnectionOptions } from '@map-colonies/drizzle-utils';
import { jsLogger } from '@map-colonies/js-logger';
import type { commonDbFullV1Type } from '@map-colonies/schemas';
import { getOtelMixin } from '@map-colonies/tracing-utils';
import type { Logger } from 'drizzle-orm';
import { Client } from 'pg';
import { getConfig, getDbConfig, initConfig } from './common/config';
import { SERVICE_NAME } from './common/constants';
import { applyMigrations } from './db/applyMigrations';

async function main(): Promise<void> {
  await initConfig();
  const configInstance = getConfig();
  const loggerConfig = configInstance.get('telemetry.logger');

  const logger = await jsLogger({ ...loggerConfig, mixin: getOtelMixin() });
  const dbConfig = getDbConfig();

  logger.info({ msg: 'applying migrations', database: dbConfig.database, host: dbConfig.host });
  let client: Client | undefined;
  try {
    const clientConfig = createConnectionOptions(dbConfig as commonDbFullV1Type); // drizzle-utils is typed for V1, which requires ssl.ca when ssl is enabled (it reads the file unconditionally).
    clientConfig.application_name = `${SERVICE_NAME}-migration`;
    client = new Client(clientConfig);
    await client.connect();

    const drizzleLogger: Logger = {
      logQuery(query, params) {
        logger.info({ msg: query, params });
      },
    };

    // Looks for db/migrations next to this file (dist/db/migrations after the build).
    await applyMigrations(client, __dirname, drizzleLogger);
    logger.info({ msg: 'migrations applied successfully' });
  } catch (error) {
    logger.error({ msg: 'failed to apply migrations', err: error });
    process.exitCode = 1;
  } finally {
    await client?.end();
  }
}

void main();
