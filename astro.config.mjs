import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL to the live domain at build time, e.g. SITE_URL=https://example.com npm run build
const site = process.env.SITE_URL;

export default defineConfig({ site, integrations: site ? [sitemap()] : [] });
