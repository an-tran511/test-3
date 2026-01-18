import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    button: 'src/components/button.tsx',
    theme: 'src/theme.css',
  },

  format: ['esm'],
  platform: 'browser',
  target: 'es2020',

  // 🔑 keeps file-per-entry instead of one big bundle
  treeshake: true,

  // Types
  dts: true,

  // CSS stays external (Vite handles it)
  external: ['solid-js', 'solid-js/web'],

  clean: true,
  sourcemap: true,
});
