// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Cambia esto por tu dominio real (se usa para la URL canónica).
  site: 'https://example.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
