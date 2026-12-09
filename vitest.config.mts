import path from 'node:path';
import { defineConfig } from 'vitest/config';
import tsconfig from './tsconfig.json';

// Create an alias object from the paths in tsconfig.json
const pathAlias = Object.fromEntries(
  Object.entries(tsconfig.compilerOptions.paths).map(([key, [value]]) => [key.replace('/*', ''), path.resolve(__dirname, value.replace('/*', ''))])
);

export default defineConfig({
  test: {
    // The unit project has no tests yet; remove this once it does.
    passWithNoTests: true,
    projects: [
      {
        test: {
          name: 'unit',
          setupFiles: ['./tests/configurations/initJestOpenapi.setup.ts', './tests/configurations/vite.setup.ts'],
          include: ['tests/unit/**/*.spec.ts'],
          environment: 'node',
        },
        resolve: {
          alias: pathAlias,
        },
      },
      {
        test: {
          name: 'integration',
          globalSetup: ['./tests/configurations/integration/globalSetup.ts'],
          setupFiles: [
            './tests/configurations/initJestOpenapi.setup.ts',
            './tests/configurations/vite.setup.ts',
            './tests/configurations/integration/db.setup.ts',
          ],
          include: ['tests/integration/**/*.spec.ts'],
          environment: 'node',
        },
        resolve: {
          alias: pathAlias,
        },
      },
    ],
    coverage: {
      enabled: true,
      reporter: ['text', 'html', 'json', 'json-summary'],
      reportsDirectory: './reports/coverage',
      include: ['src/**/*.ts'],
      exclude: ['src/openapi.d.ts', 'src/migrate.ts', '**/vendor/**', 'node_modules/**'],
      reportOnFailure: true,
      // The boilerplate's 80% thresholds return with the first table and endpoint tests (MAPCO-12967).
    },
  },
});
