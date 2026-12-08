// this import must be called before the first import of tsyring
import 'reflect-metadata';
import { createServer } from 'http';
import { createTerminus } from '@godaddy/terminus';
import type { Logger } from '@map-colonies/js-logger';
import { container } from 'tsyringe';
import { DEFAULT_SERVER_PORT, SERVICES } from './common/constants';
import { getApp } from './app';
import { ConfigType } from './common/config';

async function main(): Promise<void> {
  const app = await getApp();

  const logger = container.resolve<Logger>(SERVICES.LOGGER);
  const config = container.resolve<ConfigType>(SERVICES.CONFIG);
  const serverConfig = config.get('server');
  const port: number = serverConfig.port || DEFAULT_SERVER_PORT;

  const stubHealthcheck = async (): Promise<void> => Promise.resolve();

  const server = createTerminus(createServer(app), { healthChecks: { '/liveness': stubHealthcheck }, onSignal: container.resolve('onSignal') });

  server.listen(port, () => {
    logger.info(`app started on port ${port}`);
  });
}

void main();
