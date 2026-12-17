import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'

export default defineConfig([
  ...config.default,
  ...config.recommendedActions,
  {
    files: ['packages/e2e/typings/**/*.d.ts'],
    rules: {
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },
  {
    // @lvce-editor/test-with-playwright 12 pins @playwright/test 1.57.0; the override keeps the 1.60.0 needed for Node 26 CI.
    files: ['package.json'],
    rules: {
      'eslint-config/no-overrides': 'off',
    },
  },
])
