// this import must be called before the first import of tsyring
import 'reflect-metadata';
import { createServer } from 'node:http';
import { createTerminus } from '@godaddy/terminus';
import { healthCheck } from '@map-colonies/drizzle-utils';
import type { Logger } from '@map-colonies/js-logger';
import type { Pool } from 'pg';
import { DEFAULT_SERVER_PORT, LIVENESS_PATH, READINESS_PATH, SERVICES } from './common/constants';
import { getApp } from './app';
import type { ConfigType } from './common/config';

async function main(): Promise<void> {
  const [app, container] = await getApp();

  const logger = container.resolve<Logger>(SERVICES.LOGGER);
  const config = container.resolve<ConfigType>(SERVICES.CONFIG);
  const serverConfig = config.get('server');
  const port: number = serverConfig.port || DEFAULT_SERVER_PORT;

  const pool = container.resolve<Pool>(SERVICES.PG_POOL);

  const stubHealthCheck = async (): Promise<void> => Promise.resolve();
  const server = createTerminus(createServer(app), {
    healthChecks: { [LIVENESS_PATH]: stubHealthCheck, [READINESS_PATH]: healthCheck(pool) },
    onSignal: container.resolve('onSignal'),
  });

  server.listen(port, () => {
    logger.info(`app started on port ${port}`);
  });
}

main().catch((error: unknown) => {
  console.error('failed initializing the server');
  console.error(error);
  process.exit(1);
});
