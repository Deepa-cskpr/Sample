import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base ensures assets load properly when bundled with Capacitor (Android WebView)
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    host: 'localhost',
    port: 5173,
    open: false,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
});
