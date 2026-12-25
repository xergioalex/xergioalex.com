# SEO Guide

This guide documents the SEO architecture, patterns, and best practices for XergioAleX.com. It serves as the single reference for all SEO-related work.

## Overview

The site uses a layered SEO architecture:

| Layer | File | Purpose |
|-------|------|---------|
| Global head | `src/components/BaseHead.astro` | Meta tags, OG, Twitter, hreflang, JSON-LD (WebSite, Person, Organization) |
| JSON-LD injector | `src/components/JsonLd.astro` | Reusable `<script type="application/ld+json">` component |
| Page components | `src/components/pages/*Page.astro` | Page-specific schemas (BreadcrumbList, ContactPage, etc.) |
| Blog schemas | `src/components/pages/blog/BlogPostPage.astro` | BlogPosting + BreadcrumbList |
| Blog listing | `src/components/pages/blog/BlogListingPage.astro` | CollectionPage schema |
| Crawl control | `public/robots.txt` | Crawler directives + AI bot allows |
| AI guidance | `src/content-templates/llms*.txt`, `src/lib/llms.ts` | `/llms.txt` and `/llms-full.txt`: prose from the templates, series and post lists from the collections |
| Structured data helpers | `src/lib/structured-data.ts` | Stable `@id`s, author/publisher references, breadcrumb and collection builders |
| URL form | `src/lib/urls.ts` | Trailing slashes and Markdown twin paths |
| Sitemap | `src/integrations/sitemap-options.ts`, `src/lib/sitemap-lastmod.ts` | Indexable pages in both languages, with real dates |
| RSS feeds | `src/lib/rss.ts` (routes: `src/pages/rss.xml.js`, `src/pages/es/rss.xml.js`) | Per-language RSS |
| Manifest | `public/site.webmanifest` | PWA metadata and icons |
| i18n config | `src/lib/i18n.ts` | Language config, hreflang helpers, URL utilities |
| Constants | `src/lib/constances.ts` | SITE_TITLE, SITE_DESCRIPTION |

## Meta Tags

### Required Tags (Auto-Generated via BaseHead)

Every page automatically gets these tags through `MainLayout` → `BaseHead`:

- `<title>` — from page component's `title` prop
- `<meta name="description">` — from page component's `description` prop
- `<link rel="canonical">` — computed from `Astro.url.pathname`; a page that repeats another passes `canonicalPath` (page 1 of the blog pagination points at `/blog/`)
- `<link rel="alternate" type="text/markdown">` — the Markdown twin, on every page that has one
- `<meta name="robots" content="noindex">` — only with the `noindex` prop (404 page), which also drops the canonical and hreflang
- `<meta name="viewport">` — fixed: `width=device-width,initial-scale=1`
- `<meta charset="utf-8">`
- `<meta name="author">` — fixed: Sergio Alexander Florez Galeano
- `<meta name="keywords">` — per-post keywords (from frontmatter `keywords` array) or global fallback

### Character Length Guidelines

- **Title**: 50-60 characters (displayed in search results)
- **Description**: 130-160 characters (displayed as snippet in SERPs)

### Meta Description Standards (MANDATORY)

**Target length:** 130-160 characters per description (both EN and ES).

**Why this range:**
- Under 130 chars: Wastes SERP real estate, lower click-through rate
- 130-160 chars: Optimal — fully displayed in Google/Bing results
- Over 160 chars: Truncated with "..." in search results, losing key information

**Where descriptions are defined:**

| Content Type | Location | Field |
|-------------|----------|-------|
| Pages | `src/lib/translations/{lang}.ts` | `{pageName}.description` |
| Site default | `src/lib/constances.ts` | `SITE_DESCRIPTION` |
| Blog posts | `src/content/blog/{lang}/*.md` | `description` frontmatter |

**Short on-page texts:** tag, series and listing descriptions are visible copy and are often shorter or longer than the window. `fitMetaDescription()` (`src/lib/meta-description.ts`) builds the meta description from them: it appends the first sentence of `metaDescriptionTails` that lands in 130-160 characters, or shortens a long text. A unit test checks every tag and series in both languages. Blog post descriptions are never altered.

**Rules for writing meta descriptions:**
1. **Length:** 130-160 characters (count BEFORE committing)
2. **Content:** Summarize what the page offers and why it matters
3. **Keywords:** Include 1-2 relevant SEO keywords naturally
4. **Action-oriented:** Use compelling language that encourages clicks
5. **Unique:** Every page must have a unique description (no duplicates)
6. **Both languages:** EN and ES descriptions must both be in range independently
7. **Not literal translations:** ES descriptions should be semantically equivalent but natural in Colombian Spanish

### Keywords (Dynamic)

Blog posts can provide per-post keywords via the `keywords` frontmatter field. These are specific search phrases (distinct from categorical tags) that match how users search for the content.

- **Blog posts with `keywords`:** Rendered as `<meta name="keywords" content="phrase 1, phrase 2, ...">`
- **Pages without `keywords`:** Falls back to global site keywords (XergioAleX, Sergio Florez, DailyBot, etc.)
- **JSON-LD:** BlogPosting `keywords` field uses the `keywords` array when present, tags as fallback

**Tags vs Keywords:**

| Aspect | Tags | Keywords |
|--------|------|----------|
| Purpose | Categorical navigation | SEO search discovery |
| Source | Controlled taxonomy (18 tags) | Free-form per post |
| Example | `tech`, `web-development` | `replace ESLint with Biome`, `Biome linter setup` |
| Internationalized | No (same slugs in EN/ES) | Yes (adapted per language) |
| Used in | Filtering, navigation, search index | `<meta name="keywords">`, JSON-LD |

### Customizing Per-Page

Page components pass `title` and `description` through `MainLayout`:

```astro
<MainLayout lang={lang} title={t.aboutPage.title} description={t.aboutPage.description}>
```

For custom OG images, pass `image` prop:

```astro
<MainLayout lang={lang} title="..." description="..." image="/images/custom-og.png">
```

## Structured Data (JSON-LD)

### Available Schemas

| Schema | Location | Scope |
|--------|----------|-------|
| WebSite | `BaseHead.astro` | Global (all pages), `@id` `/#website` |
| Person | `BaseHead.astro` | Global (all pages), `@id` `/#person` |
| Organization | `BaseHead.astro` | Global: the site publisher (`/#organization`) and DailyBot |
| ProfilePage | `AboutPage.astro` | About page only; its main entity is `/#person` |
| BlogPosting | `BlogPostPage.astro` | Individual blog posts |
| BreadcrumbList | Most page components | Per-page navigation hierarchy |
| CollectionPage | Blog listing, pagination, tag, series and slides pages | Listing pages |
| PresentationDigitalDocument / CreativeWork | `SlideDeckPage.astro` | Native / external slide decks |
| ContactPage | `ContactPage.astro` | Contact page |

Never define the author or the publisher again: spread `AUTHOR_REF` / `PUBLISHER_REF`, or point at `SCHEMA_IDS`, from `src/lib/structured-data.ts`.

### Adding a New Schema

Use the `JsonLd` component in your page component:

```astro
---
import JsonLd from '@/components/JsonLd.astro';

const mySchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'My Event',
  // ... schema properties
};
---

<MainLayout ...>
  <Fragment slot="head">
    <JsonLd data={mySchema} />
  </Fragment>
  <!-- page content -->
</MainLayout>
```

### BreadcrumbList Pattern

Every non-blog page should have a BreadcrumbList. Standard pattern:

```astro
import { buildBreadcrumbSchema } from '@/lib/structured-data';

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: t.nav.home, path: `${prefix}/` },
  { name: t.pageName.title, path: `${prefix}/page-slug/` },
]);
```

### Validation

- **Google Rich Results Test**: https://search.google.com/test/rich-results
- **Schema.org Validator**: https://validator.schema.org/
- View page source → search for `application/ld+json` to inspect schemas

## Multilingual SEO

### Languages

| Language | Code | URL Prefix | OG Locale | RSS Feed |
|----------|------|------------|-----------|----------|
| English | `en` | (none) | `en_US` | `/rss.xml` |
| Spanish | `es` | `/es` | `es_ES` | `/es/rss.xml` |

### Hreflang

Automatically generated in `BaseHead.astro` using `getAlternateUrls()` from `src/lib/i18n.ts`. Every page gets:

- `<link rel="alternate" hreflang="en" href="...">` — English version
- `<link rel="alternate" hreflang="es" href="...">` — Spanish version
- `<link rel="alternate" hreflang="x-default" href="...">` — Points to English (default)

### RSS Discovery

The RSS `<link>` tag in BaseHead is language-aware: English pages discover `/rss.xml`, Spanish pages discover `/es/rss.xml`.

### Canonical URLs

Built from `Astro.url.pathname` + `Astro.site`. Each language version has its own canonical URL (no cross-language canonicals).

### Trailing Slashes (MANDATORY)

Cloudflare Pages serves pages at `/about/` and answers `/about` with a 308. Canonicals, hreflang, JSON-LD, the sitemap, RSS and every internal link use the trailing slash. Links written in posts and page twins without it are fixed at build time (`satteriInternalLinks`, `normalizeMarkdownLinks`); links in components must be written with it (`${prefix}/contact/`, `${prefix}/trading/#timeline`).

### Content Parity

All content MUST exist in both languages:
- Pages: `src/pages/` (EN) + `src/pages/es/` (ES)
- Blog posts: `src/content/blog/en/` + `src/content/blog/es/`
- Translations: `src/lib/translations/en.ts` + `src/lib/translations/es.ts`

## Social Media (OG + Twitter)

### Open Graph Tags (Auto-Generated)

- `og:type` — `article` for blog posts, `website` for everything else
- `og:url` — current page URL
- `og:title` — page title
- `og:description` — page description
- `og:image` — defaults to `/images/og-default.png`, customizable via `image` prop
- `og:image:width`, `og:image:height` — read from the real file at build time (`src/lib/public-image.ts`)
- `og:site_name` — from SITE_TITLE
- `og:locale` — language-specific (en_US / es_ES)
- `og:locale:alternate` — the other language

### Twitter Card Tags

- `twitter:card` — `summary_large_image`
- `twitter:site` — `@XergioAleX`
- `twitter:creator` — `@XergioAleX`

### OG Image Guidelines

- Recommended: 1200x630px
- Default fallback: `/images/og-default.png`
- For blog posts: can set `heroImage` in frontmatter

## AI Engine Optimization (AEO)

For comprehensive AEO documentation, see `docs/aeo/`:
- **[AEO Audit](aeo/AUDIT.md)** — Full audit grading 4 AEO dimensions (Discoverability, Extractability, Trust, Citability)
- **[Target Queries](aeo/QUERIES.md)** — 30 target queries mapped to site URLs (TOFU/MOFU/BOFU)
- **[Monthly Checklist](aeo/CHECKLIST.md)** — Maintenance checklist for ongoing AEO health
- **[Markdown for Agents](aeo/MARKDOWN_FOR_AGENTS.md)** — Native Markdown endpoints for AI agent consumption

### Markdown for Agents (Endpoints & Content Negotiation)

Every page and blog post serves native Markdown for AI consumption:

| Type | URL pattern (EN) | URL pattern (ES) |
|------|------------------|-------------------|
| Pages | `/{page}.md` | `/es/{page}.md` |
| Blog posts | `/blog/{slug}.md` | `/es/blog/{slug}.md` |
| Blog index | `/blog/index.md` | `/es/blog/index.md` |

**Content Negotiation:** Agents can send `Accept: text/markdown` header to get Markdown without changing URLs. The Cloudflare Pages middleware (`functions/_middleware.ts`) resolves the `.md` path and serves it with `Content-Type: text/markdown; charset=utf-8` and `Vary: Accept`.

**Maintenance:** When page components or translation strings change, update corresponding files in `src/content/pages/{en,es}/`. Blog posts auto-sync from `post.body`. See **[Markdown for Agents](aeo/MARKDOWN_FOR_AGENTS.md)** for details.

### Files

| File | Purpose | Update When |
|------|---------|-------------|
| `src/content-templates/llms.txt` | Short-form site description for AI crawlers | Adding/removing pages or sections |
| `src/content-templates/llms-full.txt` | Comprehensive site description | Major content or structure changes |
| `public/robots.txt` | AI crawler allow directives | New AI crawlers emerge |

### Maintenance

When adding a new page section:
1. Add the page to the Core Sections list of `src/content-templates/llms.txt`
2. Add a description to the Pages section of `src/content-templates/llms-full.txt`
3. No robots.txt change needed (global `Allow: /` covers new pages)

Series and posts need no edit: the `{{series-list}}`, `{{series-details}}` and `{{post-list}}` markers are filled from the collections, with the same visibility rules as the blog.

### Current AI Crawlers Allowed

GPTBot, ChatGPT-User, ClaudeBot, anthropic-ai, Google-Extended, Bytespider, CCBot, PerplexityBot, Applebot-Extended, Amazonbot, Meta-ExternalAgent, cohere-ai.

## Images & Performance

### Alt Text

- **Required**: Every `<img>` must have an `alt` attribute
- **Content images**: Descriptive alt text (e.g., `alt={post.data.title}`)
- **Decorative images**: `alt=""` only when truly decorative

### Dimensions

Always include `width` and `height` attributes to prevent CLS (Cumulative Layout Shift). Images in posts that lack them get the real size of the file at build time (`satteriImageDimensions`).

### Lazy Loading

- **Below-fold images**: `loading="lazy"`
- **Above-fold images** (hero, LCP): Do NOT add `loading="lazy"`

### Optimization Workflow

```bash
# Drop images in public/images/blog/_staging/ with naming: {slug}--{name}.{ext}
pnpm run images:optimize
```

## PageSpeed & Core Web Vitals

### Target Scores

90+ across Performance, Accessibility, Best Practices, and SEO.

### Hydration Directives

| Directive | Use When |
|-----------|----------|
| `client:load` | Immediate interactivity needed (Header, search, typewriter) |
| `client:visible` | Below-fold interactive components (timelines, ScrollToTimeline) |
| `client:idle` | Non-urgent interactivity (defer until browser is idle) |

**Rule**: Always use the laziest hydration that works. Prefer `client:visible` over `client:load`.

### Font Loading

- Fonts preloaded in BaseHead: `atkinson-regular.woff`, `atkinson-bold.woff`
- `font-display: swap` in CSS (prevents FOIT)

### CLS Prevention

- All images have explicit dimensions
- Font preloads prevent font-swap shifts
- Theme script runs inline before paint (no FOUC)

## Web App Manifest

**File**: `public/site.webmanifest`

Contains: name, short_name, description, start_url, display mode, theme colors, and icons.

**Icons**: Generated from `public/favicon.svg`:
- `public/icons/icon-192x192.png` — Android/PWA
- `public/icons/icon-512x512.png` — Android/PWA splash
- `public/icons/apple-touch-icon.png` — iOS (180x180)

**Links in BaseHead**:
- `<link rel="manifest" href="/site.webmanifest">`
- `<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">`

## Sitemap & Robots.txt

### Sitemap

Auto-generated by `@astrojs/sitemap` during build, with the options of `src/integrations/sitemap-options.ts`. Produces `sitemap-index.xml` with every indexable page in both languages.

`lastmod` is the date the content changed, never the build date: `updatedDate` or `pubDate` for posts and decks, the newest visible post for listings (home, blog, tags, series, timeline pages), and `lastUpdated` of the Markdown twin for static pages. A page without a known date gets no `lastmod`.

### Robots.txt

**Location**: `public/robots.txt`

Structure:
1. Default `Allow: /` with `Disallow: /api/`
2. Sitemap reference
3. Individual `Allow: /` for each AI crawler

**When to update**: Only when adding new AI crawler entries or changing crawl rules.

## Checklists

### New Page SEO Checklist

- [ ] Page component has `title` and `description` props passed to MainLayout
- [ ] Meta description is 130-160 characters (EN and ES independently)
- [ ] BreadcrumbList JSON-LD schema added via `<Fragment slot="head">`
- [ ] Page exists in both `src/pages/` (EN) and `src/pages/es/` (ES)
- [ ] Translation strings added to both `en.ts` and `es.ts`
- [ ] `llms.txt` Core Sections updated with new page
- [ ] `llms-full.txt` Pages section updated
- [ ] Verify hreflang in generated HTML
- [ ] Verify OG tags in generated HTML

### New Blog Post SEO Checklist

- [ ] Frontmatter complete: title, description, pubDate, tags, keywords, heroImage
- [ ] Description frontmatter is 130-160 characters (EN and ES independently)
- [ ] Keywords: 5-8 specific search phrases per language version
- [ ] ES keywords adapted to Spanish search behavior (not literal translations)
- [ ] Hero image optimized and in `public/images/blog/posts/{slug}/`
- [ ] Post exists in both `src/content/blog/en/` and `src/content/blog/es/`
- [ ] Tags are valid (defined in tags collection)
- [ ] BlogPosting + BreadcrumbList schemas auto-generated (verify in HTML)

### Pre-Deploy SEO Checklist

- [ ] `pnpm run biome:check` passes
- [ ] `pnpm run astro:check` passes
- [ ] `pnpm run build` succeeds
- [ ] Sitemap generates correctly
- [ ] `llms.txt` and `llms-full.txt` are current
- [ ] No empty alt attributes on content images
