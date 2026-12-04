// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Deployed to GitHub Pages as a project site. `site` is used for canonical
  // URLs and absolute Open Graph image links; `base` is the repo name, since
  // project sites are served from https://<user>.github.io/<repo>/.
  // If you later move to a custom domain, set `site` to it and remove `base`.
  site: 'https://ekothavale.github.io',
  base: '/video_portfolio',
});
