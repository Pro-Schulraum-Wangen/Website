// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://pro-schulraum-wangen.ch',
	integrations: [sitemap()],
	// Old addresses keep working (no 404s from flyers, QR codes, shared links).
	redirects: {
		'/fakten': '/argumente',
		// campaign-only pages, retired after the vote on 29 November 2026
		'/abstimmen': '/rueckblick/',
		'/mitmachen': '/',
	},
});
