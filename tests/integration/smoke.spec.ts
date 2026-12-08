import { healthCheck } from '@map-colonies/drizzle-utils';
import { jsLogger } from '@map-colonies/js-logger';
import { trace } from '@opentelemetry/api';
import type { Application } from 'express';
import httpStatusCodes from 'http-status-codes';
import type { Pool } from 'pg';
import { agent } from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { getApp } from '@src/app';
import { initConfig } from '@src/common/config';
import { SERVICES } from '@src/common/constants';

describe('service smoke test', function () {
  let app: Application;
  let pool: Pool;

  beforeAll(async function () {
    await initConfig(true);
    const [builtApp, container] = await getApp({
      override: [
        { token: SERVICES.LOGGER, provider: { useValue: await jsLogger({ enabled: false }) } },
        { token: SERVICES.TRACER, provider: { useValue: trace.getTracer('testTracer') } },
      ],
      useChild: true,
    });
    app = builtApp;
    pool = container.resolve<Pool>(SERVICES.PG_POOL);
  });

  afterAll(async function () {
    await pool.end();
  });

  it('should connect to the database', async function () {
    await expect(healthCheck(pool)()).resolves.toBeUndefined();
  });

  it('should serve the v8 OpenAPI spec', async function () {
    const response = await agent(app).get('/docs/api.json');

    expect(response.status).toBe(httpStatusCodes.OK);
    expect(response.body).toHaveProperty('paths./records');
  });
});
