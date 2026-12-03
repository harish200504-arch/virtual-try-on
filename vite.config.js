import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Repository name on GitHub. The site will be served from
// https://<username>.github.io/shade-ar/
const REPO_NAME = 'shade-ar';

export default defineConfig(({ command }) => ({
  plugins: [react()],
  // '/' on localhost (npm run dev), '/shade-ar/' for the production build.
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
  server: {
    host: true, // lets you open the dev server from a phone on the same Wi-Fi
    port: 5173,
  },
  preview: {
    port: 4173,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1500,
  },
}));
