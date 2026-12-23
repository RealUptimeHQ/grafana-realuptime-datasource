import { defineConfig } from 'eslint/config';
import baseConfig from './.config/eslint.config.mjs';

export default defineConfig([
  {
    ignores: ['**/node_modules/', '**/dist/', '**/.eslintcache'],
  },
  ...baseConfig,
  {
    // eslint-plugin-react 7.37 cannot detect the version under ESLint 10.
    settings: { react: { version: '19.3' } },
  },
]);
