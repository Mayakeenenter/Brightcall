import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Defaults to '/' so Vercel and root deployments work out of the box.
// For Bluehost subfolder deployment (https://keenenter.com/brightcall-ai/),
// run: npm run build:bluehost (or set VITE_BASE_PATH=/brightcall-ai/).
const basePath = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  plugins: [react()],
  base: basePath,
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
  },
  server: {
    port: 5173,
    open: true,
  },
});
