import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function copyAssetsOnBuild() {
  return {
    name: 'copy-p3r-assets',
    closeBundle() {
      const src = path.resolve(__dirname, 'assets');
      const dest = path.resolve(__dirname, 'dist', 'assets');
      if (fs.existsSync(src)) {
        fs.cpSync(src, dest, { recursive: true });
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), copyAssetsOnBuild()],
  server: {
    port: 5173,
    strictPort: false
  }
});
