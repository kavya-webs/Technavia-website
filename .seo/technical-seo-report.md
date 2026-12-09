# Technavia Technical SEO Report

- **Date:** 2026-12-09
- **Framework:** Next.js 16.4.6 App Router (`React 19`, Server-Side Rendering + Static Generation)
- **Canonical Domain:** `https://technaviatechnology.com`

---

## 1. Indexability, Canonicalization & Crawler Rules

| Layer | File | Verified Behavior |
|---|---|---|
| **Domain & Protocol Redirects** | [src/middleware.ts](../../src/middleware.ts), [next.config.mjs](../../next.config.mjs) | `http://` and `https://www.technaviatechnology.com` enforce `301` redirects to apex `https://technaviatechnology.com`; legacy `/services/llm-visibility`, `/services/web-development-seo`, `/workflows*` 301-redirect cleanly to canonical targets. |
| **Robots Directives** | [src/app/robots.ts](../../src/app/robots.ts) | `User-Agent: *` allows `/`, blocks `/api/`, `/private/`, `/lp/`, and `/blogs/`. Static CSS/JS under `/_next/static/` remain unblocked so Googlebot and AI web fetchers render full pages properly. |
| **Draft Isolation** | [src/app/blogs/[slug]/page.tsx](../../src/app/blogs/[slug]/page.tsx) | Enforces `robots: { index: false, follow: false }` and omits `ArticleJsonLd` and `sitemap.xml` inclusion for all staged `DRAFT_ARTICLES`. |
| **Noindex Utility Routes** | `careers`, `privacy`, `terms`, `cookies` | Intentionally set `index: false, follow: true` and are excluded from `sitemap.xml`. |
| **XML Sitemap** | [src/app/sitemap.ts](../../src/app/sitemap.ts) | Generates canonical-only URLs across `17` core routes + dynamic `RESULTS` (`5`) + dynamic `ARTICLES` (`12` published), totaling `34` canonical indexable entries with verified ISO-8601 `lastmod` timestamps. |

---

## 2. Metadata & Pixel Budget Hygiene

Resolved SERP `<title>` overflow caused by combining `~60` char page titles with the root layout template `" | Technavia Technology"` (`+23` chars):

- Switched `about`, `blogs`, `contact`, `faq`, `process`, `services`, `services/seo`, `services/web-development`, `services/ai-automations`, and `tools` to explicit `{ absolute: "..." }` SERP titles verified against `seo.py meta --json` (`<= 580px`, zero truncation).
- Tightened meta descriptions across the above pages (`<= 920px`) while aligning intent wording (`professional SEO & AI visibility services`, `SEO audit & AI visibility tool stack`, `SEO, AEO & AI visibility articles`).
- Case studies (`/results/[slug]`) now emit unique `${res.client}: ${res.headline}` `<title>` and `<h1>` tags across paired Web Development and SEO reports.

---

## 3. Schema.org JSON-LD Graph Audit

- `OrganizationJsonLd` ([src/components/seo/JsonLd.tsx](../../src/components/seo/JsonLd.tsx)): Emits persistent `#organization` (`["Organization", "ProfessionalService"]`), `#website`, `#service-seo`, `#service-web-development`, `#service-ai-automations`.
- `WebPageJsonLd`: Added across `/`, `/about` (`AboutPage`), `/contact` (`ContactPage`), `/blogs` (`CollectionPage`), and already active on `/pricing` (`WebPage` + `OfferCatalog`), all linked to `#website` and `#organization`.
- `ArticleJsonLd` & `CaseStudyJsonLd`: Normalized legacy month strings to ISO-8601 (`YYYY-MM-01`), connected `publisher` and `isPartOf` via `@id`s.
- `FaqJsonLd`: Validated visible content parity on `/`, `/faq` (`63` Q&As), `/pricing` (`14` Q&As), `/services/seo` (`8` Q&As), `/services/web-development`, `/services/ai-automations`, `/results/[slug]`, and `ARTICLES` containing `faqs`.
