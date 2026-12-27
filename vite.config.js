import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Hannah-Portfolio-Site/',
  plugins: [react()],
});