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
    inlineStylesheets: 'auto', // Inline small CSS for better performance
  },
  vite: {
    build: {
      cssMinify: true,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true, // Remove console.log in production
          drop_debugger: true,
        },
      },
      rollupOptions: {
        output: {
          manualChunks: {
            'gsap': ['gsap'], // Separate GSAP into its own chunk
          },
        },
      },
    },
    optimizeDeps: {
      exclude: ['@astrojs/markdown-remark'],
    },
    css: {
      devSourcemap: false,
    },
  },
  compressHTML: true, // Minify HTML
});
