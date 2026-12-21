import type { APIRoute } from 'astro';
import { DEFAULT_SITE } from '../lib/seo';

export const GET: APIRoute = ({ site }) => {
	const base = site ?? new URL(DEFAULT_SITE);
	const sitemapUrl = new URL('/sitemap-index.xml', base).href;
	const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
