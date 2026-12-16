import { jsLogger } from '@map-colonies/js-logger';
import { initConfig } from '@src/common/config';
import { SERVICES } from '../../../src/common/constants';
import { getTracing } from '../../../src/common/tracing';
import { registerExternalValues } from '../../../src/containerConfig';
import { getTerminusOptions } from '../../../src/terminusOptions';

jest.mock('../../../src/common/tracing');

describe('terminus options', function () {
  beforeAll(async function () {
    await initConfig(true);
  });

  beforeEach(function () {
    jest.restoreAllMocks();
  });

  it('should register only the health check paths', async function () {
    const container = await registerExternalValues({
      override: [{ token: SERVICES.LOGGER, provider: { useValue: await jsLogger({ enabled: false }) } }],
      useChild: true,
    });

    const options = getTerminusOptions(container);

    expect(Object.keys(options.healthChecks ?? {})).toEqual(['/liveness']);
  });

  it('should stop tracing when terminus calls onSignal', async function () {
    const stopTracing = jest.fn().mockResolvedValue(undefined);
    jest.mocked(getTracing).mockReturnValue({ stop: stopTracing } as unknown as ReturnType<typeof getTracing>);
    const container = await registerExternalValues({
      override: [{ token: SERVICES.LOGGER, provider: { useValue: await jsLogger({ enabled: false }) } }],
      useChild: true,
    });

    await getTerminusOptions(container).onSignal?.();

    expect(stopTracing).toHaveBeenCalledTimes(1);
  });
});
