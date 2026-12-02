import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function copyStaticAssetsAndSpaFallback() {
  return {
    name: 'copy-static-assets-and-spa-fallback',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const srcAssets = path.resolve(__dirname, 'assets');
      const destAssets = path.resolve(distDir, 'assets');

      if (fs.existsSync(srcAssets)) {
        fs.cpSync(srcAssets, destAssets, { recursive: true });
      }

      const indexHtml = path.join(distDir, 'index.html');
      const notFoundHtml = path.join(distDir, '404.html');
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, notFoundHtml);
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), copyStaticAssetsAndSpaFallback()],
  base: process.env.VITE_BASE_PATH || '/',
  server: {
    port: 5173,
    open: false
  }
});
