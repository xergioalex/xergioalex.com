# AGENTS.md - Documentation for AI Agents

**Purpose:** Single source of truth for all AI coding assistants (Claude Code, Cursor AI, OpenAI Codex, Google Gemini, GitHub Copilot, and others). Ensures all agents work with consistent guidelines and patterns.

DWP standard: 8.0.0 (onboarded earlier; upgraded 2026-10-09, 2026-10-11, 2026-10-12, 2026-10-13 and 2026-12-24; skill 8.2.0, vendored 2026-12-24)

## Detailed Documentation

**Comprehensive guides for specific tasks:**

| Category | Guide | Purpose |
|----------|-------|---------|
| Architecture | [Architecture](docs/ARCHITECTURE.md) | Components, Content Collections, Svelte integration, project structure |
| Standards | [Standards](docs/STANDARDS.md) | Canonical coding rules, orthography, import order |
| Blog | [Blog Posts](docs/features/BLOG_POSTS.md) | Tags, series, hero layouts, images, content lifecycle |
| Blog Lifecycle | [Blog Content Lifecycle](docs/features/BLOG_CONTENT_LIFECYCLE.md) | End-to-end blog workflow |
| Authors | [Authors](docs/features/AUTHORS.md) | Multi-author support, YAML schema, AuthorCard, JSON-LD |
| Public API | [Public API & Developer Portal](docs/features/PUBLIC_API.md) | JSON endpoints, OpenAPI generation, agent-friendly errors, versioning policy |
| Writing Voice | [Writing Voice Guide](docs/WRITING_VOICE_GUIDE.md) | Anti-AI-slop checklist, author voice, vocabulary blocklist |
| Writing Craft | [Writing Craft Guide](docs/WRITING_CRAFT_GUIDE.md) | Narrative structure, fact verification, quote handling, figure markup, refinement patterns, case studies |
| Testing | [Testing](docs/TESTING_GUIDE.md) | Vitest setup, conventions, writing tests |
| Commands | [Development Commands](docs/DEVELOPMENT_COMMANDS.md) | npm scripts, Astro CLI, build workflows |
| i18n | [I18N Guide](docs/I18N_GUIDE.md) | Adding languages, translation workflow |
| Performance | [Performance](docs/PERFORMANCE.md) | Astro SSG optimization, image handling, caching |
| Accessibility | [Accessibility](docs/ACCESSIBILITY.md) | WCAG AA, contrast ratios, ARIA patterns |
| SEO | [SEO](docs/SEO.md) | Meta tags, structured data, multilingual SEO, AEO |
| Security | [Security](docs/SECURITY.md) | Static site security best practices |
| Documentation | [Documentation Guide](docs/DOCUMENTATION_GUIDE.md) | When and how to update docs |
| Product | [Product Spec](docs/PRODUCT_SPEC.md) | Product vision, features, website goals |
| Brand | [Brand Guide](docs/BRAND_GUIDE.md) | Visual identity, colors, typography |
| Design System | [Design System](docs/DESIGN.md) | Design tokens, color roles, type scale, component patterns for agent-generated UI |
| Analytics | [Analytics](docs/ANALYTICS.md) | Tracking, GSC, verification |
| AI Agents | [Agent Onboarding](docs/AI_AGENT_ONBOARDING.md), [Agent Collaboration](docs/AI_AGENT_COLLAB.md) | Setup, handoff, coordination |
| Skills/Agents | [Skills & Agents Catalog](.agents/docs/skills_agents_catalog.md) | Available skills and agents |
| Commands | [Commands Reference](.agents/docs/COMMANDS_REFERENCE.md) | All slash commands with procedure files |

## Project Overview

**XergioAleX.com** — Personal website and blog built with Astro. Modern design with dark mode, multilingual content (en/es), static site architecture deployed to Cloudflare Pages.

**Technology Stack:**

- **Astro 7.x** — Static site generator (islands architecture)
- **Svelte 5.x** — Interactive components
- **TypeScript 6.x** — Type-safe development
- **Tailwind CSS 4.x** — Utility-first styling with dark mode
- **Biome 2.x** — Linter and formatter (replaces ESLint + Prettier)
- **Vitest 4.x** — Unit and component testing

## Project Structure

> Full tree with all files: **[Architecture Guide](docs/ARCHITECTURE.md#project-structure)**

```
src/
├── components/          # UI components (Astro + Svelte)
│   ├── blog/            # Blog components (BlogCard, BlogGrid, Search)
│   ├── home/            # Homepage sections (Hero, Projects, Blog preview)
│   ├── layout/          # Header.svelte, MobileMenu.svelte
│   └── pages/           # Shared page components (*Page.astro)
├── content/             # Content Collections (blog posts, tags, series, authors)
│   ├── authors/         # Author definitions (.yaml files, one per author)
│   ├── blog/{en,es}/    # Blog posts by language (YYYY-MM-DD_slug.md)
│   ├── slides/{en,es}/  # Slide decks by language (2 types: native/external)
│   ├── tags/            # Tag definitions (.md files with tier/order)
│   └── series/          # Series definitions
├── layouts/             # MainLayout, InternalLayout, ShowcaseLayout
├── lib/                 # Utilities (blog.ts, i18n.ts, translations/)
├── pages/               # File-based routing (EN root, ES in /es/)
│   ├── internal/        # Dev-only hub (excluded from production)
│   └── api/             # JSON endpoints
└── styles/              # global.css (Tailwind config)

public/images/blog/      # Blog images: posts/{slug}/, shared/, _staging/
scripts/                 # Build utilities (image optimization)
docs/                    # Project documentation
.agents/                 # Cross-agent skills, commands, agents, settings (canonical)
.claude → .agents        # Backward-compat symlink for Claude Code
.review/extension.md     # Repo-specific rules for the local AI Diff Reviewer
.dwp/                    # Deep Work Plan outputs (git-ignored: plans/, drafts/)
tmp/                     # Temporary workspace (git-ignored, see below)
```

## Temporary Workspace (`tmp/`)

`tmp/` is a **git-ignored scratch space** (only `.gitkeep` is tracked) for temporary prompts, drafts, one-off analysis and debug logs; subdirectories are fine (`tmp/prompts/`, `tmp/analysis/`). When asked for a temporary file or scratch artifact, **write it to `tmp/`**. Never store anything permanent there. It is distinct from `.dwp/`, which holds the structured outputs of Deep Work Plans.

## Skills, Commands, and Agents (`.agents/`)

The `.agents/` directory is the **canonical, cross-agent home** for everything that defines how AI assistants behave in this repo: skills, slash commands, agent definitions, internal documentation, and settings. The same content is consumed by Claude Code, Cursor AI, OpenAI Codex, Gemini, and any other coding agent that picks up local skills/commands.

Layout: `agents/` (personas), `commands/` (slash commands incl. `dwp-*`), `skills/` (procedures), `docs/` (catalog and commands reference), `README.md`, `settings.json` (Claude Code env), `settings.local.json` (Claude Code permissions, git-tracked).

**Symlinks and authoring rules:** `.claude` and `.cursor` are symlinks to `.agents` (backward compatibility for Claude Code and Cursor), so `.claude/...` paths resolve to `.agents/...`. Use `.agents/...` as the canonical path in all new docs, prompts, skills and commands, and edit the real files under `.agents/`, never through a symlink. Settings files (`settings.json`, `settings.local.json`) are Claude Code-specific and a no-op for other agents. Rationale and how to add skills, commands and agents: [`.agents/README.md`](.agents/README.md).

## CRITICAL: Mandatory Requirements

### 1. Language Standards

**ALL code, comments, and documentation MUST be in English.** Always update documentation after important changes.

### 2. Orthography & Diacritical Marks (MANDATORY)

**All user-facing text MUST use proper orthography.** Spanish content MUST include ñ (e.g., pequeño, diseño, español), accented vowels (e.g., análisis, código, página, versión), and interrogative accents (e.g., cómo, qué, cuál).

**Quick validation** before committing Spanish text:

```bash
grep -rn 'pequeno\|tamano\|diseno\|espanol\|manana' src/content/blog/es/ src/lib/translations/es.ts
grep -rn 'analisis\|numero\|codigo\|ejecucion\|version\|pagina\|titulo' src/content/blog/es/ src/lib/translations/es.ts
```

If any match is found, fix it before committing. Full word lists in **[Standards Guide](docs/STANDARDS.md)**.

### 3. Import Order Convention (MANDATORY)

```typescript
// 1. Node.js native modules
import { dirname, resolve } from 'node:path';

// 2. Third-party packages
import { defineConfig } from 'astro/config';
import { z } from 'astro:content';

// 3. Internal project modules (using @ alias)
import Header from '@/components/layout/Header.svelte';
import { SITE_TITLE } from '@/lib/constances';
import { getBlogPosts } from '@/lib/blog';

// 4. Type imports (separate group)
import type { APIRoute } from 'astro';
import type { CollectionEntry } from 'astro:content';
```

### 4. Type Hints (RECOMMENDED)

Prefer explicit types on function signatures. Biome allows `any` for flexibility but explicit types are better. See **[Standards Guide](docs/STANDARDS.md)** for examples.

### 5. Code Quality (MANDATORY)

```bash
pnpm run biome:check        # Check linting and formatting
pnpm run biome:fix          # Auto-fix issues
pnpm run biome:fix:unsafe   # Fix with unsafe transformations
```

**DO NOT use ESLint or Prettier** — this project uses Biome exclusively.

### 6. Testing

```bash
pnpm run test               # Run all tests (single run)
pnpm run test:watch         # Watch mode
pnpm run test:coverage      # With coverage report
```

Tests use `*.test.ts` naming in `tests/unit/`. Coverage target: 80%+ on `src/lib/`. See **[Testing Guide](docs/TESTING_GUIDE.md)**.

### 7. Multilingual Content Synchronization (MANDATORY)

**ALL content changes MUST be synchronized across all active languages (en/es).** No exceptions.

**Content type rules:**

- **Pages:** Create 1 shared `*Page.astro` in `src/components/pages/` + thin 3-line wrappers in `src/pages/` and `src/pages/es/` passing `lang` as string literal
- **Blog Posts:** Both `src/content/blog/en/` and `src/content/blog/es/` MUST have the equivalent post. Translate `title`, `description`, and body. Preserve `pubDate`, `heroImage`, `tags`, `author`, code blocks. **Use `/add-blog-post` skill for new posts.**
- **Authors:** Defined as YAML in `src/content/authors/{slug}.yaml`. Localization lives inside the YAML — both `role.en`/`role.es` and `bio.en`/`bio.es` are required by the schema. Posts reference an author by slug; the same slug applies to EN and ES versions. See [Authors](docs/features/AUTHORS.md).
- **Translation Strings:** Add to BOTH `src/lib/translations/en.ts` and `es.ts`. Update `types.ts` with any new interface keys
- **Components:** Use `getTranslations(lang)` from `@/lib/translations`. Never hardcode user-visible strings
- **Agent-Friendly Markdown (MANDATORY):** When page or translation content changes, update the corresponding `src/content/pages/{en,es}/*.md` files. These serve as Markdown endpoints for AI agents and MUST stay in sync with the HTML content. See **[Markdown for Agents](docs/aeo/MARKDOWN_FOR_AGENTS.md)**.

**Compliance checklist:**

- [ ] Pages exist in both `src/pages/` and `src/pages/es/`
- [ ] Blog posts exist in both `src/content/blog/en/` and `src/content/blog/es/`
- [ ] Same `author` slug used in EN and ES versions of a post
- [ ] New/updated authors have both `role.en`/`role.es` and `bio.en`/`bio.es` filled in (`src/content/authors/`)
- [ ] UI strings in both `en.ts` and `es.ts`
- [ ] No hardcoded user-visible text
- [ ] Page Markdown files updated in both `src/content/pages/en/` and `src/content/pages/es/`

**Tools:** `/translate-sync` skill, `i18n-guardian` agent. Adding a new language: see **[I18N Guide](docs/I18N_GUIDE.md)**.

### 8. Performance-First Mindset (MANDATORY)

1. **Prefer static over dynamic** — use `.astro` for non-interactive content
2. **Choose the laziest hydration** — `client:visible` or `client:idle` over `client:load`
3. **Minimize JavaScript** — prefer CSS-only solutions over JS
4. **Use native browser APIs** — IntersectionObserver over scroll listeners, native `loading="lazy"`
5. **Optimize images** — always include dimensions, lazy load below-fold content
6. **Avoid layout shifts** — reserve space for async content, `font-display: swap`
7. **Keep search payload lean** — use language-sharded endpoints, minimal index schema
8. **Protect Lighthouse scores** — run `pnpm run search:budgets` after search changes

See **[Performance Guide](docs/PERFORMANCE.md)**.

### 9. Accessibility Standards (MANDATORY)

1. **WCAG AA contrast** — 4.5:1 normal text, 3:1 large text
2. **Approved text colors** — `text-gray-600 dark:text-gray-300` for secondary text. **NEVER** `text-gray-400`, `text-gray-500`, `dark:text-gray-400`, `dark:text-gray-500`
3. **Image dimensions** — every `<img>` must have `width` and `height`
4. **Semantic HTML** — proper heading hierarchy, landmarks, button vs link
5. **Text alternatives** — meaningful `alt` for informative images, `alt=""` for decorative
6. **Keyboard navigation** — all interactive elements focusable and operable
7. **ARIA** — disclosure pattern for nav dropdowns (not `role="menu"`)

See **[Accessibility Guide](docs/ACCESSIBILITY.md)**.

### 10. Analytics Verification Policy (MANDATORY)

1. Do not add or reintroduce `PUBLIC_GOOGLE_SITE_VERIFICATION`
2. Do not add `google-site-verification` meta tags in templates/components
3. Keep Bing verification as optional env-based meta tag (`PUBLIC_BING_SITE_VERIFICATION`)
4. GSC verification is DNS-only (Domain property DNS TXT)

## Deep Work Plans — invocation

Structured work runs through the local DWP flows (`.agents/commands/dwp-*` delegators; the flows live in `.agents/skills/deepworkplan/`; discovery is local, no network service is consulted):

| Intent | Route |
|---|---|
| "plan this work", "create a plan" | `/dwp-create` |
| "execute / run the plan" | `/dwp-execute` |
| "continue / resume the interrupted plan" | `/dwp-resume` |
| "plan status", "what's left" | `/dwp-status` (read-only) |
| "verify the repo / the plan" | `/dwp-verify` (read-only) |
| "upgrade DWP" | `/dwp-upgrade` (asks before installing) |
| ordinary direct edit ("fix this", "rename that") | done directly; never silently becomes a plan |

Hosts without slash commands invoke the same flows by name (`#deepworkplan-create` or plain text). `trust`/`auto` authorizes unattended continuation within the requested flow; it is not a flow selector, and read-only routes stay read-only. Task validation gates come from the touched surface and the mapping in the [Testing Guide](docs/TESTING_GUIDE.md#validation-gates-full-and-scoped-commands), with a fallback to the full suite.

The Final Review of every plan runs the local AI Diff Reviewer (`.agents/skills/ai-diff-reviewer/`, rules in `.review/extension.md`) over the plan's accumulated change set. The CI surface (`pr-review.yml`, Flow B) is not installed. A `critical` finding verified by a completed review blocks completion; an incomplete or failed review is recorded, never counted as a clean pass.

Optional addons a developer accepted are recorded in the tracked addon registry `.dwp/config.json` (the one `.dwp/` file not git-ignored) (written with `python3 .agents/skills/deepworkplan/shared/config.py enable <key> --repo .`; read with `... show`). The registry only offers or amplifies: every flow works with no file or with every addon disabled, and machine-level addons (`vim`, `herdr`, `agentkit`) contribute abilities only when their product is detected on the machine.

## Working principles

Work with autonomy, ownership and sound judgment. These are defaults within the current request; they never override the mandatory rules, host permissions, plan gates or read-only requests.

- **Own the outcome.** Carry authorized work through investigation, execution and validation until it is complete or a concrete blocker stops it.
- **Be resourceful before asking.** Inspect code, docs, tools and prior decisions before asking the user.
- **Decide routine matters independently.** Choose sensible approaches within scope, state consequential assumptions, and do not re-ask for authorized steps.
- **Ask when judgment or authorization is missing.** Bring the investigation, options and a recommendation.
- **Make approvals concrete.** Finish authorized preparation first, then name the action needing approval and why.
- **Work through obstacles.** Investigate failures and recover within scope; escalate when progress needs user input or an external change.
- **Respect intent and scope.** Analysis stays analysis. Propose broader improvements separately and preserve the user's existing work and uncommitted changes.
- **Apply proportionate rigor.** Fix underlying causes, avoid unrelated changes, and match validation to impact.
- **Communicate directly.** Lead with the result and separate verified facts from assumptions.
- **Verify before declaring completion.** Check the result against the request, run the right gates, and report what was validated and what remains. Never claim checks that did not run.

## Shared Agent Coordination

Multiple AI agents collaborate on this codebase. When updating agent guidance, mirror changes across all relevant files. See **[AI Agent Collaboration](docs/AI_AGENT_COLLAB.md)**.

### Optional — Dailybot reporting (best-effort, never blocks)

The DWP **Dailybot addon** is wired: the `dailybot` skill is vendored under `.agents/skills/dailybot/` (pinned in `skills-lock.json`), and `.dailybot/profile.json` signs reports as `xergioalex.com`. When the Dailybot CLI is present and authenticated, DWP work emits standup-style updates at four plan lifecycle points — **kickoff** (a plan is approved: what is being built), **significant task** (a feature or fix ships mid-plan), **blocked** (a run halts; `state.json.blocked` says what it needs) and **completion** (the only milestone: what was built) — with `--json-data` derived from the plan's `state.json`. If Dailybot is absent, unauthenticated or unreachable, or `.dailybot/disabled` exists, skip silently and continue: **reporting never blocks any work.** Describe outcomes for the team, never plan IDs, task numbers, file paths or git stats.

`.agents/settings.json` wires the Dailybot lifecycle hooks (`dailybot hook session-start | activity | stop`, CLI >= 3.9.0) so the harness reminds the agent about unreported work at the end of a turn. When a reminder fires, send a report if a meaningful unit of work is done, or run `dailybot hook dismiss` if not. The hooks are local-only, always exit 0 and respect `.dailybot/disabled`.

## Quick Commands

```bash
pnpm run dev                # Dev server (http://localhost:4444)
pnpm run build              # Production build (prebuild runs images:webp)
pnpm run astro:preview      # Preview production build
pnpm run biome:check        # Lint and format check (full)
pnpm run biome:fix          # Auto-fix lint issues
pnpm run astro:check        # TypeScript type checking (full only)
pnpm run test               # Run unit tests (full)
pnpm exec vitest run tests/unit/lib/blog.test.ts  # Unit tests (scoped)
pnpm exec vitest related --run src/lib/blog.ts    # Tests affected by a source file (scoped)
pnpm exec biome check src/lib/blog.ts             # Lint and format (scoped)
pnpm run test:coverage      # Tests with coverage
pnpm run images:optimize    # Process staged images
pnpm run md:check           # Verify every HTML page has a matching .md for agents
pnpm run md:check:strict    # Same as above; exits 1 on missing (for CI)
pnpm run lighthouse         # Lighthouse audit
pnpm run release            # Bump version and release commit
pnpm run ncu:check          # Check for package updates
```

Full command reference: **[Development Commands](docs/DEVELOPMENT_COMMANDS.md)**.

## Architecture Patterns

> Full patterns with code examples: **[Architecture Guide](docs/ARCHITECTURE.md)**

### 1. Astro Components

`.astro` files are the foundation. Script block (frontmatter) runs at build time. Use for all non-interactive content. Svelte is only for interactive components.

```astro
---
interface Props {
  title: string;
  count?: number;
}
const { title, count = 5 } = Astro.props;
---

<section class="py-12">
  <h2 class="text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h2>
</section>
```

### 2. Content Collections

Blog posts, tags, and series use Astro Content Collections with Zod schemas defined in `src/content.config.ts`.

### 3. Svelte Integration

Use Svelte for interactive components. Always include a `client:*` directive (`client:visible` preferred over `client:load`).

### 4. Page Wrapper Pattern (MANDATORY)

Pages in `src/pages/` are ultra-minimal 3-line routing wrappers. All logic lives in `*Page.astro` components in `src/components/pages/`.

**Key rules:**

- Page components handle `MainLayout` internally — wrappers **never** import `MainLayout`
- The `lang` prop is passed as a **string literal** (`"en"`, `"es"`), not a variable
- For a new page: create **1 `*Page.astro` component** + **N thin wrappers** (one per language)
- All user-visible text uses `getTranslations(lang)`, all URLs use `getUrlPrefix(lang)`

**Page component** (`src/components/pages/AboutPage.astro`):

```astro
---
import MainLayout from '@/layouts/MainLayout.astro';
import { getTranslations } from '@/lib/translations';
import { getUrlPrefix, type Language } from '@/lib/i18n';

interface Props { lang: Language; }
const { lang } = Astro.props;
const t = getTranslations(lang);
const prefix = getUrlPrefix(lang);
---

<MainLayout lang={lang} title={t.aboutPage.title} description={t.aboutPage.description}>
  <!-- page content using t.* for text, prefix for URLs -->
</MainLayout>
```

**Wrapper** (`src/pages/about.astro` — 3 lines):

```astro
---
import AboutPage from '@/components/pages/AboutPage.astro';
---
<AboutPage lang="en" />
```

### 5. i18n Routing

English pages at root (`src/pages/`), Spanish in `src/pages/es/`. Page components in `src/components/pages/` receive `lang` and handle translations internally.

### 6. Internal Hub (Dev-Only)

Dev-only portal at `/internal/`. Uses `InternalLayout` or `ShowcaseLayout` (never `MainLayout`). English-only, no Page Wrapper pattern. Automatically excluded from production builds via three layers (post-build deletion, sitemap filter, noindex meta).

## Blog Post Conventions

> Full reference: **[Blog Posts Guide](docs/features/BLOG_POSTS.md)**

**File naming:** `YYYY-MM-DD_slug.{md,mdx}` in `src/content/blog/{en,es}/`. Date prefix stripped from URLs. **Slugs MUST always be in English** — both `en/` and `es/` versions use the same English slug.

**MANDATORY — date must match in both places:** the `YYYY-MM-DD` filename prefix and the frontmatter `pubDate` are one fact in two locations and must always be identical. **When changing a post's date (rescheduling/publishing/correcting), you MUST update BOTH the `pubDate` AND `git mv` the filename prefix, in both `en/` and `es/`.** Editing only the frontmatter is a defect — a stale filename prefix silently misleads anyone listing the directory. Scheduling = a future `pubDate` + `draft: false` (hidden in production until that date in `America/Bogota`). Full rule and checklist: [BLOG_POSTS.md → File Naming Convention](docs/features/BLOG_POSTS.md#file-naming-convention).

**Tags:** Flat `tags` array in frontmatter. Three tiers (primary / secondary / subtopic) resolved at build time from `src/content/tags/*.md`. Per-post tag caps: **1-3 primary, 0-10 secondary, 0-15 subtopic** (≥ 1 primary required; no fixed total cap — tag only what the post genuinely covers, never tag for the sake of tagging). Never auto-create tags without user approval — propose with [`/audit-taxonomy`](.agents/skills/audit-taxonomy/SKILL.md) and let the user approve. See [Tag Taxonomy in BLOG_POSTS.md](docs/features/BLOG_POSTS.md#tag-taxonomy-unified-collection) for the full tier table.

**Series:** Posts reference `series: "{slug}"` and `seriesOrder: {n}` in frontmatter. Series defined in `src/content/series/`. Navigation renders automatically. **Series slugs MUST be in English** (e.g., `the-library-of-tomorrow`, not `la-biblioteca-del-manana`).

**Authors:** Posts reference `author: "{slug}"` (optional, defaults to `sergio-florez`). Authors defined as YAML in `src/content/authors/{slug}.yaml` with localized `role`/`bio` (en/es) and avatar at `public/images/authors/{slug}.webp`. Both EN and ES versions of a post must use the same `author` slug. Full reference: [features/AUTHORS.md](docs/features/AUTHORS.md). Internal directory: `/internal/authors`.

**Resources section:** Include external links (docs, repos, tools). Do NOT list related articles or previous chapters — they appear in the series navigation below.

**Hero layouts:** `banner` (default, landscape), `side-by-side` (square), `minimal` (thumbnail), `none` (text-only). Set based on image aspect ratio.

**Demo posts:** In `_demo/` folders only. Never shown in listings/search. Accessible by direct URL in dev only.

**Images:** Stored in `public/images/blog/posts/{slug}/`. Hero: `hero.{ext}`. Use `pnpm run images:optimize` for staged images.

**Generated images:** Use `/blog-visuals` for heroes, illustrations and diagrams. Each theme has its own visual world, kept in `.agents/skills/blog-visuals/worlds/{slug}.json`; never generate photos of real people or events.

**New post workflow:** Use `/add-blog-post` skill (mandatory). Do not create blog post files manually.

## Slides Conventions

> Full reference: **[Slides Guide](docs/features/SLIDES.md)** (canvas and chrome UI: [Deck canvas and chrome UI](docs/features/SLIDES.md#deck-canvas-and-chrome-ui))

**Two deck types:** `native` (Reveal.js Markdown rendered in-site) and `external` (hosted elsewhere: `externalUrl`, optional `provider`). Both share one `slides` Zod discriminated-union collection (`type` is the discriminator) in `src/content.config.ts`.

**File naming:** `YYYY-MM-DD_slug.md` in `src/content/slides/{en,es}/`. **Slugs MUST be in English** on both languages. **Images:** `public/images/slides/<slug>/`, hero `hero.{ext}`.

**URL surface:** `/slides/<slug>` (and `/es/slides/<slug>`). Catalog at `/slides` and `/es/slides`.

**Asset isolation:** Reveal.js CSS/JS only loads on native deck pages via `SlideLayout.astro`. Never import Reveal CSS in `MainLayout` or other layouts.

**Hydration:** `RevealDeck.svelte` uses `client:only="svelte"` (documented exception to `client:visible` preference — Reveal needs DOM).

**Slide references (dev-only):** in `astro dev` the deck toolbar has a bug button that copies `[slide-ref] deck=… lang=… id=… position=n/total text="…"` for the current slide. When a user pastes one, locate the slide by `id` (`data-slide-id` / `data-aod-id` / `<!-- ID · slug -->`) in both language files and **always apply the requested change to BOTH languages (`es` and `en`), even though the reference shows one `lang`** — see [Slides Guide → Dev-only slide reference](docs/features/SLIDES.md#dev-only-slide-reference-copy-the-current-slide-id). Not rendered in production.

**New deck workflow:** Use `/add-slide-deck` skill (mandatory). Do not create slide deck files manually.

## Documentation Standards

Update docs after: adding components/pages, changing schemas, updating config, adding npm scripts, establishing patterns. See **[Documentation Guide](docs/DOCUMENTATION_GUIDE.md)**.

## Common Mistakes to Avoid

### DON'T:

1. Put interactive logic in `.astro` files (use Svelte)
2. Skip `client:*` directive for interactive Svelte components
3. Import `MainLayout` in page wrappers (it belongs inside `*Page.astro`)
4. Hardcode translatable text in templates
5. Create content without covering all active languages
6. Use `client:load` when `client:visible` or `client:idle` would suffice
7. Add JS solutions when CSS can achieve the same result
8. Use `text-gray-400`, `dark:text-gray-400`, or `dark:text-gray-500` for body text (fails WCAG AA)
9. Use `role="menu"` for nav dropdowns (use disclosure pattern)
10. Skip heading levels (e.g., h1 -> h3 without h2)
11. Forget `alt=""` on decorative images or `aria-label` on icon-only links
12. Use `MainLayout` for internal hub pages (use `InternalLayout` or `ShowcaseLayout`)
13. Add multilingual variants for internal pages (English-only, dev-only)
14. Reference `/internal/` pages from public pages
15. Name blog post files without date prefix (use `YYYY-MM-DD_slug.md`), or change a post's `pubDate` without also `git mv`-ing the filename prefix to match — the date MUST be identical in frontmatter **and** filename, in both `en/` and `es/`
16. Put blog images outside `public/images/blog/posts/{slug}/`
17. Put demo posts outside `_demo/` folders
18. Write Spanish content without proper accents/tildes/ñ
19. List related articles or previous chapters in the Resources section when the post belongs to a series — they already appear in `#series-navigation` below; listing them is redundant
20. **Leave placeholder content in blog posts** — `[AUTHOR: ...]`, `[TODO: ...]`, `[TBD]`, or any bracketed "fill in later" text. Published posts must be complete. Zero tolerance.
21. **Use Spanish slugs for blog posts or series** — all slugs (filenames, series names, image directories) MUST be in English, even for Spanish content
22. **Create deck routes outside `/slides/*`** — decks live at `/slides/<slug>` (and `/es/slides/<slug>`); `/tech-talks` is a listing page, not a deck route
23. **Import Reveal CSS outside `SlideLayout`** — Reveal styles must not leak to non-deck routes
24. **Add a new top-level page without updating `src/middleware.ts`** — the middleware has a hardcoded allowlist (`KNOWN_ROOT_PATHS` / `KNOWN_ES_PATHS`). New top-level routes (`/foo`, `/es/foo`) return 404 until added to the allowlist. Symptom: dev log shows `[404] (rewrite) /foo` (the `(rewrite)` is the smoking gun — it comes from `context.rewrite()` in the middleware, not from Astro routing). Multi-segment paths like `/foo/bar` and any path containing `.` bypass the rule, which is why deck detail pages can work while the listing page 404s. See [Architecture → Middleware Allowlist](docs/ARCHITECTURE.md#middleware-allowlist-critical).

### DO:

1. Use Biome for linting (`pnpm run biome:check` before commits)
2. Use Svelte for interactive components with appropriate `client:*` directive
3. Support dark mode with Tailwind's `dark:` variant
4. Use `@` path alias for imports
5. Use the Page wrapper pattern (thin wrappers + `*Page.astro`)
6. Create/update content in all active languages
7. Use `text-gray-600 dark:text-gray-300` for secondary text (WCAG AA)
8. Include `width` and `height` on all `<img>` elements
9. Use date-prefix naming for blog posts (`YYYY-MM-DD_slug.md`)
10. Verify Spanish diacritical marks before committing
11. Ensure no placeholder content in blog posts (`grep -rn '\[AUTHOR:\|\[AUTOR:\|\[TODO:\|\[TBD\]\|\[FIXME\]' src/content/blog/` → zero matches)
12. Use discriminated union narrowing for deck type checks (`if (deck.data.type === 'native')`)
13. Add both EN and ES versions for all slide deck types

## Pre-Commit Checklist

- [ ] All code in English
- [ ] `pnpm run test` passes
- [ ] `pnpm run biome:check` passes
- [ ] `pnpm run astro:check` passes
- [ ] `pnpm run build` succeeds
- [ ] Dark mode works in new components
- [ ] Content in both English and Spanish
- [ ] Translation strings in both locale files
- [ ] Spanish content has correct diacritical marks
- [ ] No placeholder content in blog posts (`[AUTHOR:`, `[TODO:`, etc.)
- [ ] Meta descriptions: 130-160 characters (pages in translations, blog posts in frontmatter)
- [ ] Accessibility: approved text contrast, image dimensions, heading hierarchy
- [ ] Performance: lightest hydration, minimal JS
- [ ] Commit message in English (conventional format)

## Skills & Agents

- **Skills** — Reusable procedures via slash commands: `quick-fix`, `doc-edit`, `pr-review-lite`, `fix-lint`, `write-tests`, `type-fix`, `refactor-safe`, `security-check`, `git-commit-push`, `translate-sync`, `add-blog-post`, `add-slide-deck`, `promote-post`, `blog-visuals`, `optimize-image`
- **Agents** — Specialized workers: `reviewer`, `executor`, `architect`, `security-auditor`, `i18n-guardian`, `content-writer`
- **Critical policy:** New blog posts MUST use `/add-blog-post` skill; new slide decks MUST use `/add-slide-deck` skill
- **Management:** `/skill-list`, `/agent-list`, `/skill-create`, `/agent-create`
- **Full catalog:** [Skills & Agents Catalog](.agents/docs/skills_agents_catalog.md)

### Execution Modes

Sequential (all agents, default), Subagents and Team Agents (Claude Code), and Orchestrator (child DWPs in sub-repos). Selection guidance: [Team Agents Reference](docs/technical/TEAM_AGENTS_REFERENCE.md).

## ⚡ Slash Commands (All Agents)

**This section applies to ALL agents** — Claude Code, OpenAI Codex, Cursor AI, Gemini, and any other assistant.

### How to Invoke Commands

Claude Code uses `/<name>` natively. Codex, Cursor, Gemini and other agents that intercept `/` use `#<name>` (for example `#add-blog-post`) or plain text ("run add-blog-post").

When a command is invoked (via `/`, `#`, or by name), the agent MUST:

1. **Look up** the command in **[Commands Reference](.agents/docs/COMMANDS_REFERENCE.md)** to find its procedure file
2. **READ** the linked procedure file completely
3. **FOLLOW** its step-by-step instructions exactly
4. **DO NOT** improvise or skip steps — the procedure file IS the spec

> **If a user prompt starts with `#`** (e.g., `#add-blog-post`, `#quick-fix`), treat it as a command invocation — look up the command name (without `#`) in the [Commands Reference](.agents/docs/COMMANDS_REFERENCE.md) and execute its procedure.

## Conventional Commits

**Format:** `<type>: <description>`

**Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`

Examples: `feat: add blog search functionality`, `fix: resolve dark mode toggle on mobile`
