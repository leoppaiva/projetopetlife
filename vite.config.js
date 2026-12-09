import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar a pasta "dist" em qualquer lugar (ex.: GitHub Pages)
export default defineConfig({
  base: './',
  plugins: [react()],
});
