const en = {
	meta: {
		home: {
			title: 'Sebastián Parra — Backend Developer & CEO at TuSoft S.A.S.',
			description:
				'Portfolio of Sebastián Parra — backend developer and CEO at TuSoft S.A.S., building FollowUp, a SaaS platform for gyms.',
		},
		about: {
			title: 'About — Sebastián Parra',
			description: 'About Sebastián Parra — backend developer and CEO at TuSoft S.A.S., building FollowUp.',
		},
		company: {
			title: 'Company — TuSoft S.A.S. · Sebastián Parra',
			description:
				'TuSoft S.A.S. — custom software, N8N automation, servers and deployments, and a product studio behind FollowUp.',
		},
		work: {
			title: 'FollowUp — Sebastián Parra',
			description:
				'FollowUp — a complete platform for gyms: admin panel, member app and one calm system to run the whole business.',
		},
		journey: {
			title: 'Journey — Sebastián Parra',
			description: 'Education, certifications and open-source activity of Sebastián Parra.',
		},
		contact: {
			title: 'Contact — Sebastián Parra',
			description:
				'Get in touch with Sebastián Parra — open to backend challenges, SaaS products and good tech conversations.',
		},
	},
	common: {
		homeAria: 'Sebastián Parra — home',
		homeTitle: 'Back to the portfolio hub',
		email: 'Email',
		socialLinks: 'Social links',
		language: 'Language',
		switchLang: 'Read in Spanish',
		langOption: 'ESPAÑOL',
		pages: 'Pages',
		backToHub: 'BACK TO ~/PORTFOLIO',
		menu: 'Quick menu',
		menuTitle: 'quick_actions',
		copyEmail: 'COPY EMAIL',
		copied: 'EMAIL COPIED!',
	},
	dock: {
		home: 'Home',
		about: 'About',
		company: 'Company',
		work: 'Work',
		journey: 'Journey',
		contact: 'Contact',
	},
	hub: {
		role1: 'BACKEND DEVELOPER',
		role2: 'CEO @ TUSOFT S.A.S.',
		dialogLines: ["Welcome to my place! I'm Sebastián —", 'backend developer & CEO at TuSoft S.A.S. =w='],
		cards: {
			about: 'About Me',
			work: 'Projects',
			contact: 'Contact',
			company: 'Company',
			journey: 'Journey',
			github: 'GitHub',
		},
		vimAll: 'All',
	},
	about: {
		label: 'ABOUT ME',
		title: 'ABOUT ME',
		subtitle: 'Backend developer · CEO at TuSoft S.A.S. · Cúcuta, Colombia',
		lead: "I'm a backend developer with 2 years of experience building scalable systems with Java and Spring Boot — and I love turning complex problems into simple, reliable products.",
		body: "I care about products that solve real problems, backends that stay calm as they grow and details that make software feel effortless. Right now I run my own software company and I'm pouring most of my energy into FollowUp, a SaaS platform for gyms.",
		moreGithub: 'MORE ON GITHUB',
		code: {
			role: '"Backend Developer"',
			focus: '"SaaS products · Scalable backends"',
			fuel: '"coffee + good code"',
		},
		stats: [
			{ value: '2+', label: 'YEARS BUILDING BACKENDS' },
			{ value: '163', label: 'GITHUB CONTRIBUTIONS' },
			{ value: '18', label: 'PUBLIC REPOSITORIES' },
			{ value: '1', label: 'SAAS PRODUCT LIVE' },
		],
	},
	company: {
		label: 'COMPANY',
		title: 'TUSOFT S.A.S',
		subtitle: 'CEO & Founder · Custom software · Automation · Product studio',
		tag: '● CEO & FOUNDER',
		body: "My own software company based in Cúcuta, Colombia. We help businesses build custom software, automate operations and run reliable infrastructure — and we craft our own products, with FollowUp as the flagship.",
		visit: 'VISIT TUSOFT.TECH',
		linkedin: 'LINKEDIN',
		prompt: 'C:\\tusoft> services --list',
		services: [
			{ title: 'Custom software', desc: 'Tailor-made systems for real business problems.' },
			{ title: 'Process automation', desc: 'N8N workflows that remove repetitive manual work.' },
			{ title: 'Servers & deployments', desc: 'Infrastructure, Docker and deployments that stay up.' },
			{ title: 'Product studio', desc: 'We build our own products — FollowUp is the flagship.' },
		],
	},
	work: {
		label: 'SELECTED WORK',
		title: 'FOLLOWUP',
		subtitle:
			'A complete platform for gyms — admin panel, member app and one calm system to run the whole business.',
		tags: ['● LIVE SAAS PRODUCT', 'WEB + MOBILE / PWA'],
		problemLabel: '[ THE PROBLEM ]',
		problemHeading: 'GYMS RUN ON SPREADSHEETS AND PAPER LOGS.',
		problemBody:
			'Memberships, payments, access, routines and reports live in different places — and growth makes the mess worse.',
		productLabel: '[ THE PRODUCT ]',
		productBody:
			'FollowUp brings memberships, payments, access control, routines, measurements, reports and white-label branding into one calm system for single gyms and multi-location chains.',
		highlights: ['Multi-tenant by design', 'Offline-first access control', 'White-label across panel & app'],
		visit: 'VISIT LIVE PRODUCT',
		liveLink: 'FOLLOWUP.TUSOFT.TECH',
		achievementsLabel: '[ ACHIEVEMENTS ]',
		achievements: [
			'Live product at followup.tusoft.tech',
			'One platform for admins and members',
			'Works offline & without complex hardware',
			'Member app on web, Android and iOS',
			'White-label branding across panel & app',
		],
		visionLabel: '[ THE VISION ]',
		visionBefore: 'Every gym — from a single studio to a multi-location chain — running on ',
		visionHighlight: 'one modern, reliable system',
		visionAfter: '.',
		visionNote: 'Simple for members. Powerful for owners. Calm for teams.',
		whatsInside: "WHAT'S INSIDE",
		builtWith: 'BUILT WITH',
		features: [
			{
				title: 'MULTI-TENANT SAAS',
				desc: 'Tenant isolation by gym_id, locations, team roles and RBAC for owners, admins, reception and trainers.',
			},
			{
				title: 'MEMBERSHIPS & PAYMENTS',
				desc: 'Plans, renewals, payment receipts, manual approvals, refunds and PDF receipts in one flow.',
			},
			{
				title: 'ACCESS CONTROL',
				desc: 'Rotating QR credentials bound to the device, offline mode, manual entry and occupancy tracking.',
			},
			{
				title: 'OPTIONAL FACE ID',
				desc: 'Liveness and anti-spoofing with explicit biometric consent, revocation and embedding-only storage.',
			},
			{
				title: 'MEMBER APP',
				desc: 'Flutter app for web, Android and iOS: onboarding, payments, routines, offline mode and notifications.',
			},
			{
				title: 'WHITE-LABEL',
				desc: 'Persistent gym branding and theme applied across the admin panel and the member app.',
			},
			{
				title: 'SECURITY BY DESIGN',
				desc: 'Separate JWT types, opaque rotating refresh tokens, rate limiting, strict CSP/HSTS headers and audit logs.',
			},
			{
				title: 'SMART MIGRATION',
				desc: 'Async CSV/JSON/XLSX imports with enrichment, duplicate detection and one-time activation QR codes.',
			},
		],
	},
	journey: {
		label: 'JOURNEY & SIGNALS',
		title: 'STILL LEARNING. ALWAYS SHIPPING',
		subtitle: 'Education, certifications and open-source activity.',
		inProgress: '● IN PROGRESS',
		degree: 'TECHNOLOGIST IN SOFTWARE ANALYSIS AND DEVELOPMENT',
		location: 'Cúcuta, Colombia',
		dates: 'JUN 2025 — SEP 2027',
		percent: '60%',
		fcc: 'FREECODECAMP',
		certifications: '[ CERTIFICATIONS ]',
		certs: ['Data Analysis with Python', 'Scientific Computing with Python'],
		ghStats: [
			{ value: '163', label: 'GITHUB CONTRIBUTIONS' },
			{ value: '130', label: 'COMMITS LAST YEAR' },
			{ value: '13', label: 'PULL REQUESTS' },
			{ value: '18', label: 'PUBLIC REPOSITORIES' },
		],
		ghFooter: 'OPEN SOURCE · ALWAYS SHIPPING',
		follow: 'FOLLOW',
	},
	contact: {
		label: 'CONTACT',
		title: "LET'S BUILD SOMETHING RELIABLE",
		prompt: '$ ./contact.sh --open',
		copy: 'Open to backend challenges, SaaS products and good tech conversations.',
		send: 'SEND AN EMAIL',
		connect: 'CONNECT ON LINKEDIN',
	},
};

const es: typeof en = {
	meta: {
		home: {
			title: 'Sebastián Parra — Desarrollador Backend y CEO en TuSoft S.A.S.',
			description:
				'Portafolio de Sebastián Parra — desarrollador backend y CEO en TuSoft S.A.S., construyendo FollowUp, una plataforma SaaS para gimnasios.',
		},
		about: {
			title: 'Sobre mí — Sebastián Parra',
			description:
				'Sobre Sebastián Parra — desarrollador backend y CEO en TuSoft S.A.S., construyendo FollowUp.',
		},
		company: {
			title: 'Empresa — TuSoft S.A.S. · Sebastián Parra',
			description:
				'TuSoft S.A.S. — software a medida, automatización con N8N, servidores y despliegues, y un estudio de producto detrás de FollowUp.',
		},
		work: {
			title: 'FollowUp — Sebastián Parra',
			description:
				'FollowUp — una plataforma completa para gimnasios: panel de administración, app para socios y un solo sistema tranquilo para operar todo el negocio.',
		},
		journey: {
			title: 'Trayectoria — Sebastián Parra',
			description: 'Educación, certificaciones y actividad open source de Sebastián Parra.',
		},
		contact: {
			title: 'Contacto — Sebastián Parra',
			description:
				'Contacta con Sebastián Parra — abierto a retos de backend, productos SaaS y buenas conversaciones de tecnología.',
		},
	},
	common: {
		homeAria: 'Sebastián Parra — inicio',
		homeTitle: 'Volver al hub del portafolio',
		email: 'Correo',
		socialLinks: 'Redes sociales',
		language: 'Idioma',
		switchLang: 'Read in English',
		langOption: 'ENGLISH',
		pages: 'Páginas',
		backToHub: 'VOLVER A ~/PORTFOLIO',
		menu: 'Menú rápido',
		menuTitle: 'acciones_rápidas',
		copyEmail: 'COPIAR CORREO',
		copied: '¡CORREO COPIADO!',
	},
	dock: {
		home: 'Inicio',
		about: 'Sobre mí',
		company: 'Empresa',
		work: 'Proyecto',
		journey: 'Trayectoria',
		contact: 'Contacto',
	},
	hub: {
		role1: 'DESARROLLADOR BACKEND',
		role2: 'CEO @ TUSOFT S.A.S.',
		dialogLines: [
			'¡Bienvenido a mi lugar! Soy Sebastián —',
			'desarrollador backend y CEO',
			'en TuSoft S.A.S. =w=',
		],
		cards: {
			about: 'Sobre mí',
			work: 'Proyectos',
			contact: 'Contacto',
			company: 'Empresa',
			journey: 'Trayectoria',
			github: 'GitHub',
		},
		vimAll: 'Todo',
	},
	about: {
		label: 'SOBRE MÍ',
		title: 'SOBRE MÍ',
		subtitle: 'Desarrollador backend · CEO de TuSoft S.A.S. · Cúcuta, Colombia',
		lead: 'Soy desarrollador backend con 2 años de experiencia construyendo sistemas escalables con Java y Spring Boot — y me encanta convertir problemas complejos en productos simples y confiables.',
		body: 'Me importan los productos que resuelven problemas reales, los backends que se mantienen tranquilos al crecer y los detalles que hacen que el software se sienta natural. Hoy dirijo mi propia empresa de software y estoy poniendo casi toda mi energía en FollowUp, una plataforma SaaS para gimnasios.',
		moreGithub: 'MÁS EN GITHUB',
		code: {
			role: '"Desarrollador Backend"',
			focus: '"Productos SaaS · Backends escalables"',
			fuel: '"café + buen código"',
		},
		stats: [
			{ value: '2+', label: 'AÑOS CONSTRUYENDO BACKENDS' },
			{ value: '163', label: 'CONTRIBUCIONES EN GITHUB' },
			{ value: '18', label: 'REPOSITORIOS PÚBLICOS' },
			{ value: '1', label: 'PRODUCTO SAAS EN VIVO' },
		],
	},
	company: {
		label: 'EMPRESA',
		title: 'TUSOFT S.A.S',
		subtitle: 'CEO y fundador · Software a medida · Automatización · Estudio de producto',
		tag: '● CEO Y FUNDADOR',
		body: 'Mi propia empresa de software con sede en Cúcuta, Colombia. Ayudamos a negocios a construir software a medida, automatizar operaciones y operar infraestructura confiable — y creamos nuestros propios productos, con FollowUp como insignia.',
		visit: 'VISITAR TUSOFT.TECH',
		linkedin: 'LINKEDIN',
		prompt: 'C:\\tusoft> services --list',
		services: [
			{ title: 'Software a medida', desc: 'Sistemas hechos a medida para problemas reales de negocio.' },
			{ title: 'Automatización de procesos', desc: 'Flujos con N8N que eliminan el trabajo manual repetitivo.' },
			{ title: 'Servidores y despliegues', desc: 'Infraestructura, Docker y despliegues que se mantienen en pie.' },
			{ title: 'Estudio de producto', desc: 'Construimos nuestros propios productos — FollowUp es la insignia.' },
		],
	},
	work: {
		label: 'TRABAJO DESTACADO',
		title: 'FOLLOWUP',
		subtitle:
			'Una plataforma completa para gimnasios — panel de administración, app para socios y un solo sistema tranquilo para operar todo el negocio.',
		tags: ['● PRODUCTO SAAS EN VIVO', 'WEB + MÓVIL / PWA'],
		problemLabel: '[ EL PROBLEMA ]',
		problemHeading: 'LOS GIMNASIOS OPERAN CON HOJAS DE CÁLCULO Y PAPEL.',
		problemBody:
			'Membresías, pagos, accesos, rutinas y reportes viven en lugares distintos — y el crecimiento empeora el desorden.',
		productLabel: '[ EL PRODUCTO ]',
		productBody:
			'FollowUp reúne membresías, pagos, control de acceso, rutinas, mediciones, reportes y marca blanca en un solo sistema tranquilo para gimnasios independientes y cadenas con varias sedes.',
		highlights: ['Multi-tenant por diseño', 'Control de acceso offline primero', 'Marca blanca en panel y app'],
		visit: 'VISITAR PRODUCTO EN VIVO',
		liveLink: 'FOLLOWUP.TUSOFT.TECH',
		achievementsLabel: '[ LOGROS ]',
		achievements: [
			'Producto en vivo en followup.tusoft.tech',
			'Una plataforma para administradores y socios',
			'Funciona offline y sin hardware complejo',
			'App para socios en web, Android e iOS',
			'Marca blanca en el panel y la app',
		],
		visionLabel: '[ LA VISIÓN ]',
		visionBefore: 'Cada gimnasio — desde un estudio independiente hasta una cadena con varias sedes — operando sobre ',
		visionHighlight: 'un sistema moderno y confiable',
		visionAfter: '.',
		visionNote: 'Simple para los socios. Potente para los dueños. Tranquilo para los equipos.',
		whatsInside: 'QUÉ INCLUYE',
		builtWith: 'CONSTRUIDO CON',
		features: [
			{
				title: 'SAAS MULTI-TENANT',
				desc: 'Aislamiento por gym_id, sedes, roles de equipo y RBAC para dueños, administradores, recepción y entrenadores.',
			},
			{
				title: 'MEMBRESÍAS Y PAGOS',
				desc: 'Planes, renovaciones, recibos de pago, aprobaciones manuales, reembolsos y recibos PDF en un solo flujo.',
			},
			{
				title: 'CONTROL DE ACCESO',
				desc: 'Credenciales QR rotativas vinculadas al dispositivo, modo offline, entrada manual y control de ocupación.',
			},
			{
				title: 'FACE ID OPCIONAL',
				desc: 'Prueba de vida y antisuplantación con consentimiento biométrico explícito, revocación y almacenamiento solo de embeddings.',
			},
			{
				title: 'APP PARA SOCIOS',
				desc: 'App en Flutter para web, Android e iOS: registro, pagos, rutinas, modo offline y notificaciones.',
			},
			{
				title: 'MARCA BLANCA',
				desc: 'Identidad y tema del gimnasio aplicados de forma persistente en el panel y en la app.',
			},
			{
				title: 'SEGURIDAD POR DISEÑO',
				desc: 'Tipos de JWT separados, refresh tokens opacos y rotativos, rate limiting, cabeceras CSP/HSTS estrictas y registros de auditoría.',
			},
			{
				title: 'MIGRACIÓN INTELIGENTE',
				desc: 'Importaciones asíncronas CSV/JSON/XLSX con enriquecimiento, detección de duplicados y códigos QR de activación de un solo uso.',
			},
		],
	},
	journey: {
		label: 'TRAYECTORIA Y SEÑALES',
		title: 'SIEMPRE APRENDIENDO. SIEMPRE ENTREGANDO',
		subtitle: 'Educación, certificaciones y actividad open source.',
		inProgress: '● EN CURSO',
		degree: 'TECNÓLOGO EN ANÁLISIS Y DESARROLLO DE SOFTWARE',
		location: 'Cúcuta, Colombia',
		dates: 'JUN 2025 — SEP 2027',
		percent: '60%',
		fcc: 'FREECODECAMP',
		certifications: '[ CERTIFICACIONES ]',
		certs: ['Análisis de Datos con Python', 'Computación Científica con Python'],
		ghStats: [
			{ value: '163', label: 'CONTRIBUCIONES EN GITHUB' },
			{ value: '130', label: 'COMMITS ÚLTIMO AÑO' },
			{ value: '13', label: 'PULL REQUESTS' },
			{ value: '18', label: 'REPOSITORIOS PÚBLICOS' },
		],
		ghFooter: 'OPEN SOURCE · SIEMPRE ENTREGANDO',
		follow: 'SEGUIR',
	},
	contact: {
		label: 'CONTACTO',
		title: 'CONSTRUYAMOS ALGO CONFIABLE',
		prompt: '$ ./contact.sh --open',
		copy: 'Abierto a retos de backend, productos SaaS y buenas conversaciones de tecnología.',
		send: 'ENVIAR UN CORREO',
		connect: 'CONECTAR EN LINKEDIN',
	},
};

export type Lang = 'en' | 'es';
export type PageKey = 'home' | 'about' | 'company' | 'work' | 'journey' | 'contact';
export type Dict = typeof en;

export const translations: Record<Lang, Dict> = { en, es };
