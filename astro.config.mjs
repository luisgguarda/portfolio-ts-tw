// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://github.io',
  base: '/portfolio-ts-tw', // Omit if repo is named your-name.github.io
  vite: {
    plugins: [tailwindcss()]
  }
});