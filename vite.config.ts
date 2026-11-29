import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'cjs' ? 'index.cjs' : 'index.es.js'),
      cssFileName: 'styles',
    },
    emptyOutDir: false,
    rolldownOptions: {
      external: [
        /^react(?:-dom)?(?:\/|$)/,
        /^@ui-sdk\//,
        '@internationalized/date',
        'cn',
        'cn/config',
        'tailwind-variants/lite',
      ],
      output: { banner: '"use client";' },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
