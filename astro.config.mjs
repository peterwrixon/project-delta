import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://peterwrixon.github.io',
  base: '/project-delta',
  output: 'static',
  trailingSlash: 'ignore',
});
