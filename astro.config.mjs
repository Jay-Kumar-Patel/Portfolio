import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set `site` to your domain once you have one, e.g. 'https://example.com'
  redirects: { '/about': '/' }, // the homepage is the About page
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: 'dark' } },
});
