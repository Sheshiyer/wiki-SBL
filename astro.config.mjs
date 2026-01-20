// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      theme: 'one-dark-pro',
      wrap: true,
    },
  },
  output: 'static',
  build: {
    assets: '_assets',
  },
  vite: {
    optimizeDeps: {
      exclude: ['@astrojs/markdown-remark'],
    },
  },
});
