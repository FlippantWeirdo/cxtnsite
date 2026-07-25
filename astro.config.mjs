// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The domain stamped into canonical URLs, the sitemap and OG tags.
// Deployed on Cloudflare Pages, which exposes at build time:
//   CF_PAGES_BRANCH — the branch being built (this project's production
//                     branch — set the same in the Cloudflare dashboard — is `production`)
//   CF_PAGES_URL    — this deployment's unique *.pages.dev URL
// The production build and local builds use the real domain, so canonicals/
// sitemap/OG all point at caxtenengineering.com. Any other branch is a preview:
// it uses its own pages.dev URL, and robots.txt.ts keeps it out of search
// (crawling is only allowed when the host is the real domain).
const PRODUCTION_BRANCH = 'production';
const branch = process.env.CF_PAGES_BRANCH;
const previewUrl =
  branch && branch !== PRODUCTION_BRANCH ? process.env.CF_PAGES_URL : undefined;

// https://astro.build/config
export default defineConfig({
  site: previewUrl ?? 'https://caxtenengineering.com',
  integrations: [sitemap()],
});
