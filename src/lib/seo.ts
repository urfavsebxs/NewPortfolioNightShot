import { translations, type Lang, type PageKey } from '../i18n/translations';

export const DEFAULT_SITE = 'https://portfoliosebastian-gamma.vercel.app';
export const SITE_NAME = 'Sebastián Parra';
export const GITHUB_URL = 'https://github.com/urfavsebxs';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/sebasparra940';
export const TUSOFT_URL = 'https://tusoft.tech';
export const FOLLOWUP_URL = 'https://followup.tusoft.tech/';
export const TUSOFT_LINKEDIN_URL = 'https://www.linkedin.com/company/tusoft-s-a-s';

export function pathsFor(page: PageKey) {
	return {
		en: page === 'home' ? '/' : `/${page}/`,
		es: page === 'home' ? '/es/' : `/es/${page}/`,
	};
}

export function absoluteUrl(path: string, site: URL | string) {
	return new URL(path, site).href;
}

const PAGE_TYPES: Record<PageKey, string> = {
	home: 'ProfilePage',
	about: 'AboutPage',
	company: 'AboutPage',
	work: 'WebPage',
	journey: 'WebPage',
	contact: 'ContactPage',
};

export function buildJsonLd(lang: Lang, page: PageKey, siteUrl: string) {
	const t = translations[lang];
	const es = lang === 'es';
	const base = new URL('/', siteUrl).href;
	const paths = pathsFor(page);
	const enUrl = absoluteUrl(paths.en, siteUrl);
	const esUrl = absoluteUrl(paths.es, siteUrl);
	const pageUrl = es ? esUrl : enUrl;
	const homeUrl = absoluteUrl(es ? '/es/' : '/', siteUrl);

	const personId = `${base}#person`;
	const orgId = `${base}#tusoft`;
	const siteId = `${base}#website`;
	const pageId = `${pageUrl}#webpage`;

	const person = {
		'@type': 'Person',
		'@id': personId,
		name: SITE_NAME,
		alternateName: 'sebastian parra',
		url: homeUrl,
		image: absoluteUrl('/avatar.jpg', siteUrl),
		jobTitle: es
			? 'Desarrollador Backend y CEO en TuSoft S.A.S.'
			: 'Backend Developer & CEO at TuSoft S.A.S.',
		description: t.about.lead,
		worksFor: { '@id': orgId },
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Cúcuta',
			addressRegion: 'Norte de Santander',
			addressCountry: 'CO',
		},
		sameAs: [GITHUB_URL, LINKEDIN_URL],
		knowsLanguage: ['es', 'en'],
		knowsAbout: es
			? ['Desarrollo backend', 'Java', 'Spring Boot', 'SaaS', 'PostgreSQL', 'Flutter', 'Go', 'Python']
			: ['Backend development', 'Java', 'Spring Boot', 'SaaS', 'PostgreSQL', 'Flutter', 'Go', 'Python'],
	};

	const organization = {
		'@type': 'Organization',
		'@id': orgId,
		name: 'TuSoft S.A.S.',
		url: TUSOFT_URL,
		founder: { '@id': personId },
		sameAs: [TUSOFT_LINKEDIN_URL],
		description: es
			? 'Empresa de software en Cúcuta, Colombia: software a medida, automatización con N8N, servidores y despliegues, y el estudio de producto detrás de FollowUp.'
			: 'Software company in Cúcuta, Colombia: custom software, N8N automation, servers and deployments, and the product studio behind FollowUp.',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Cúcuta',
			addressRegion: 'Norte de Santander',
			addressCountry: 'CO',
		},
	};

	const website = {
		'@type': 'WebSite',
		'@id': siteId,
		url: base,
		name: es ? 'Sebastián Parra — Portafolio' : 'Sebastián Parra — Portfolio',
		description: t.meta.home.description,
		inLanguage: ['en', 'es'],
		publisher: { '@id': personId },
	};

	const webpage: Record<string, unknown> = {
		'@type': PAGE_TYPES[page],
		'@id': pageId,
		url: pageUrl,
		name: t.meta[page].title,
		description: t.meta[page].description,
		inLanguage: es ? 'es-CO' : 'en',
		isPartOf: { '@id': siteId },
		about: { '@id': personId },
		primaryImageOfPage: {
			'@type': 'ImageObject',
			url: absoluteUrl(`/og-image-${lang}.png`, siteUrl),
			width: 1200,
			height: 630,
		},
	};

	const graph: Array<Record<string, unknown>> = [website, person, organization, webpage];

	if (page === 'company') {
		webpage.mainEntity = { '@id': orgId };
	} else if (page === 'work') {
		const followup = {
			'@type': 'SoftwareApplication',
			'@id': `${pageUrl}#followup`,
			name: 'FollowUp',
			applicationCategory: 'BusinessApplication',
			operatingSystem: 'Web, Android, iOS',
			url: FOLLOWUP_URL,
			description: t.work.productBody,
			featureList: t.work.features.map((feature) => feature.title),
			publisher: { '@id': orgId },
		};
		graph.push(followup);
		webpage.mainEntity = { '@id': followup['@id'] };
	} else {
		webpage.mainEntity = { '@id': personId };
	}

	if (page !== 'home') {
		const breadcrumbId = `${pageUrl}#breadcrumb`;
		const labelMap: Record<Exclude<PageKey, 'home'>, string> = {
			about: t.dock.about,
			company: t.dock.company,
			work: t.dock.work,
			journey: t.dock.journey,
			contact: t.dock.contact,
		};
		graph.push({
			'@type': 'BreadcrumbList',
			'@id': breadcrumbId,
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: t.dock.home, item: homeUrl },
				{ '@type': 'ListItem', position: 2, name: labelMap[page], item: pageUrl },
			],
		});
		webpage.breadcrumb = { '@id': breadcrumbId };
	}

	return { '@context': 'https://schema.org', '@graph': graph };
}
