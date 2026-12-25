import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jaypatel.app',
  redirects: { '/about': '/' }, // the homepage is the About page
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: 'dark' } },
});
