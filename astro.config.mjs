// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in Vercel when using a custom domain (e.g. https://sebastianparra.dev).
const site = process.env.SITE_URL || 'https://portfoliosebastian-gamma.vercel.app';

// https://astro.build/config
export default defineConfig({
	site,
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'en',
				locales: { en: 'en', es: 'es' },
			},
		}),
	],
});
