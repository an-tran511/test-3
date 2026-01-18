import { defineConfig } from 'vite';
import solid from 'vite-plugin-solid';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import devtools from 'solid-devtools/vite';
import path from 'path';
import { fileURLToPath } from 'url';
import tailwindcss from '@tailwindcss/vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [devtools(), tanstackRouter({ target: 'solid' }), solid(), tailwindcss()],
  resolve: {
    alias: {
      '@erp/ui': path.resolve(__dirname, '../../packages/ui/src'),
    },
  },
});
