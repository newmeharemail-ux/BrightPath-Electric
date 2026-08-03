import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://newmeharemail-ux.github.io',
  base: '/BrightPath-Electric',
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: false })],
});
