import { resolve } from 'node:path';

import { defineConfig } from 'tsdown/config';

export default defineConfig({
  entry: { index: './src/index.mjs' },
  format: 'esm',
  platform: 'node',
  outDir: 'dist',
  alias: {
    cosmiconfig: resolve('src/cosmiconfig.cjs'),
  },
  deps: {
    onlyBundle: false,
  },
});
