import { healthCheck } from '@map-colonies/drizzle-utils';
import { jsLogger } from '@map-colonies/js-logger';
import { trace } from '@opentelemetry/api';
import type { Pool } from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { getApp } from '@src/app';
import { initConfig } from '@src/common/config';
import { SERVICES } from '@src/common/constants';

describe('service smoke test', function () {
  let pool: Pool;

  beforeAll(async function () {
    await initConfig(true);
    const [, container] = await getApp({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: await jsLogger({ enabled: false }) } },
        { token: SERVICES.TRACER, provider: { useValue: trace.getTracer('testTracer') } },
      ],
      useChild: true,
    });
    pool = container.resolve<Pool>(SERVICES.PG_POOL);
  });

  afterAll(async function () {
    await pool.end();
  });

  it('should connect to the database', async function () {
    await expect(healthCheck(pool)()).resolves.toBeUndefined();
  });
});
