import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://acrelane-prototype.pages.dev',
  integrations: [tailwind()],
  build: {
    format: 'directory',
  },
});
