import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

const base = process.env.GITHUB_ACTIONS ? '/landing-nothing/' : '/';

export default defineConfig({
  base,
  plugins: [
    vituum({
      pages: {
        dir: './src/pages',
        root: './src/pages',
        normalizeBasePath: true,
      },
    }),
    pug({
      root: './src',
      globals: {
        BASE_URL: base,
      },
    }),
  ],
});
