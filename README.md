# Sebastián Parra — NightShot Portfolio

Personal portfolio of **Sebastián Parra**, backend developer and CEO at **TuSoft S.A.S.**, built around a retro CRT interface with a dark green “NightShot” palette.

Live: [portfoliosebastian-gamma.vercel.app](https://portfoliosebastian-gamma.vercel.app)

![Sebastián Parra — NightShot portfolio](public/og-image-en.png)

## Features

- **Retro CRT design** — pixel typography, scanlines, pixel frame, plus-pattern background and hard shadows.
- **Bilingual (EN / ES)** — static routes for both languages with a working language switcher that keeps you on the same page.
- **Page-based navigation** — hub with cards to separate pages (`/about`, `/company`, `/work`, `/journey`, `/contact`).
- **Product-focused FollowUp page** — problem, product, achievements, vision, features and stack.
- **Quick dock menu** — contact, copy email, GitHub, LinkedIn and language switch.
- **Responsive** — desktop hub fits a single viewport; content pages scroll only when needed; mobile layout adapts.
- **Static and self-contained** — self-hosted fonts via `@fontsource`, local avatar and no runtime backend.
- **SEO ready** — canonical URLs, `hreflang` alternates, sitemap, `robots.txt`, Open Graph/Twitter cards, JSON-LD structured data and semantic headings.

## Tech stack

- [Astro](https://astro.build) 7 (static output)
- TypeScript
- Plain CSS (custom properties, `clamp()` / `vh` responsive sizing)
- [`@fontsource`](https://fontsource.org) — Pixelify Sans, Silkscreen, JetBrains Mono
- [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/)

## Routes

| Page | English | Español |
| --- | --- | --- |
| Hub | `/` | `/es/` |
| About | `/about/` | `/es/about/` |
| Company | `/company/` | `/es/company/` |
| FollowUp | `/work/` | `/es/work/` |
| Journey | `/journey/` | `/es/journey/` |
| Contact | `/contact/` | `/es/contact/` |

## Project structure

```text
public/
  avatar.jpg          Profile photo
  favicon.svg         Pixel viewfinder mark
  og-image-en.png     Open Graph image (English)
  og-image-es.png     Open Graph image (Spanish)
src/
  components/         Titlebar, Dock, HubSection and page sections
  i18n/translations.ts  All copy, metadata and labels (EN + ES)
  layouts/Layout.astro  Head, SEO tags, JSON-LD, fonts and CRT frame
  lib/seo.ts          Site constants, URL helpers and JSON-LD builder
  pages/[...path].astro Localized routes for both languages
  pages/robots.txt.ts Dynamic robots.txt pointing to the sitemap
  styles/global.css   Design tokens, layout and responsive styles
astro.config.mjs      Site URL + sitemap integration
```

## Getting started

```bash
bun install
bun dev        # http://localhost:4321
bun build      # static build in dist/
bun preview    # preview the production build
```

## SEO

- **Site URL**: `astro.config.mjs` reads `SITE_URL` (falls back to `https://portfoliosebastian-gamma.vercel.app`). Set it in Vercel when you connect a custom domain.
- **Sitemap**: generated at `/sitemap-index.xml` with `xhtml:link` alternates for English and Spanish.
- **robots.txt**: generated at `/robots.txt` with the sitemap URL.
- **Canonical & hreflang**: every page declares `canonical`, `hreflang="en"`, `hreflang="es"` and `x-default`.
- **Social cards**: Open Graph and Twitter `summary_large_image` tags use `og-image-en.png` / `og-image-es.png` (1200×630).
- **Structured data**: JSON-LD graph with `WebSite`, `Person`, `Organization` (TuSoft S.A.S.), page types (`ProfilePage`, `AboutPage`, `ContactPage`), `SoftwareApplication` (FollowUp) and `BreadcrumbList`.
- **Semantics**: one `h1` per page, localized `<html lang>`, descriptive titles/descriptions and `rel="me"` on social profiles.

All copy and metadata live in [`src/i18n/translations.ts`](src/i18n/translations.ts). SEO helpers live in [`src/lib/seo.ts`](src/lib/seo.ts).

## Deploy on Vercel

1. Import this repository in Vercel.
2. Framework preset: **Astro**.
3. Build command: `bun run build` (or `astro build`); output directory: `dist`.
4. Optional: add `SITE_URL` in **Project Settings → Environment Variables** once you connect a custom domain, e.g. `https://sebastianparra.dev`.
5. Add the domain in **Settings → Domains** and point your DNS to Vercel. SSL certificates are issued and renewed automatically.

## Customization

- **Colors, spacing and effects**: CSS custom properties at the top of `src/styles/global.css`.
- **Content and translations**: `src/i18n/translations.ts`.
- **Avatar**: replace `public/avatar.jpg` (square image recommended).
- **Social image**: replace `public/og-image-en.png` and `public/og-image-es.png` (1200×630).
