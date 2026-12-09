# Technavia Content & Technical SEO Audit

- **Domain:** `https://technaviatechnology.com`
- **Audit Date:** 2026-12-09
- **GSC / Data Availability:** Live Google Search Console API/MCP is **not connected** and `.seo/data/gsc/` currently contains no exported CSVs. Query-volume, CTR, and impression metrics are marked `<requires GSC CSV export>` and never fabricated. Technical & content findings below come from direct inspection of the Next.js 16.4.6 App Router codebase and `seo.py meta` pixel checks.

---

## 1. Executive Summary

Technavia Technology has a strong technical foundation (server-rendered Next.js App Router pages, `www.` and `http://` 301 canonicalization, clean `robots.ts` allowing AI/search bots and excluding `/api/`, `/private/`, `/lp/`, `/blogs/drafts/`, working `sitemap.ts` synced to live `ARTICLES` + `RESULTS`, `public/llms.txt` & `public/llms-full.txt`, and an `@id`-linked `OrganizationJsonLd`).

However, four structural gaps limit organic ranking breadth, internal PageRank flow, and AI search extraction:

1. **Title & Meta Pixel Overflows From Root Template Stacking:** [src/app/layout.tsx](../../src/app/layout.tsx) sets `title.template: "%s | Technavia Technology"` (+23 characters / ~210px). Almost every subpage metadata title was written ~55–66 chars long *without* factoring in that suffix—pushing rendered SERP `<title>` tags to **78–89 chars (~730–840px)** against Google's ~580px limit (`about`, `services`, `services/seo`, `services/web-development`, `services/ai-automations`, `faq`, `process`, `tools`). Description widths on `about` (201 chars) and `services` (179 chars) also exceed the ~920px SERP truncation threshold.
2. **Six Legacy Blog Posts Are Thin Plain-Text Stubs:** While the 2 newest Dec 2026 articles (`brand-tracking-chatgpt-perplexity-gemini` and `perplexity-ai-ranking-factors`) use structured headings, tables, takeaways, FAQs, and citations, the 6 older articles in [src/lib/data.ts](../../src/lib/data.ts) (`ranking-in-chatgpt-perplexity`, `core-web-vitals-100-guide`, `automating-b2b-lead-pipeline`, `entity-graph-optimization-geo`, `nextjs-15-server-components-seo`, `autonomous-crm-sync-agents`) contain only 3–6 flat paragraphs (`content: string[]`), zero H2/H3 subsections, zero tables, zero inline internal links, and zero FAQs or sources.
3. **Under-Linked Hub & Supporting Pages:** Static internal link counts across `src/` showed `/faq` (1 static `<Link>`), `/tools` (0 static body `<Link>`s outside sitemap/`llms.txt`), `/industries` (2 static `<Link>`s), and `/blogs` articles needed tighter contextual cross-links between educational guides, FAQs, case studies, `/services/seo`, and `/pricing`. Meanwhile `/services/seo` lacks an explicit educational link block to the core SEO/AEO/GEO/Entity guides and AI-visibility FAQs.
4. **Missing Topic Cluster Coverage for Commercial + Informational SEO/AI-Visibility Demand:** The 39-keyword target inventory breaks cleanly into informational definitional intent (*SEO vs AI visibility*, *what is SEO visibility*), actionable strategy/audit intent (*AI visibility SEO checklist & signals*), software/tracker comparison intent (*AI SEO visibility tools & trackers compared*), entity SEO depth, and service-page commercial coverage (*professional SEO & AI visibility services*, *AI visibility SEO agency*). None of these dedicated informational hubs exist as full articles yet.

---

## 2. Page-by-Page Inventory & Audit Findings

| Route | Indexable | Canonical & Schema | Key Audit Findings |
|---|---|---|---|
| `/` | Yes | Clean canonical, `OrganizationJsonLd`, `FaqJsonLd` | Strong conversion hero; internal links point cleanly to `/services`, `/pricing`, `/book`; needs clearer internal text pathways to `/faq`, `/tools`, and cluster guides in Insights. |
| `/services` | Yes | Clean canonical, `ServiceJsonLd`, `BreadcrumbJsonLd` | Title `62c + template = 85c` truncates in SERPs; description `179c` exceeds `920px`. Needs tighter meta + link to `/pricing` and educational hub. |
| `/services/seo` | Yes | Clean canonical, `Service` + `OfferCatalog`, `FAQPage`, `BreadcrumbList` | Title `59c + template = 82c` truncates. Good AEO/GEO copy, **gap:** missing explicit coverage of "professional SEO & AI visibility services", "SEO and AI engine visibility for websites", "AI visibility agency" positioning, audit checklist deliverables, and links to `/pricing`, `/faq`, and Entity/Strategy guides. |
| `/services/web-development` | Yes | Clean canonical, `ServiceJsonLd`, `FAQPage`, `BreadcrumbList` | Title `66c + template = 89c` truncates; description `176c`. Strong proof strip; add contextual link to `/pricing` and `core-web-vitals-100-guide`. |
| `/services/ai-automations` | Yes | Clean canonical, `ServiceJsonLd`, `FAQPage`, `BreadcrumbList` | Title `63c + template = 86c` truncates. Add link to `/pricing`. |
| `/pricing` | Yes | `WebPage`, `OfferCatalog`, `BreadcrumbList`, `FAQPage` | Best meta structure (`61c` absolute title, `163c` description), strong 14 FAQs and comparison matrix. Add link from `/services/*` and educational guides. |
| `/results`, `/case-studies`, `/portfolio` | Yes | `BreadcrumbList` | Three overlapping showcase entry routes covering Seravolve, TGmedia, and CosmoSolar. Keep distinct angles (Overview vs Category Explorer vs Interactive Obsidian Frames) to avoid thinning/cannibalization; ensure titles stay <580px. |
| `/results/[slug]` | Yes | `BreadcrumbList`, `Article`, `FAQPage` | Fixed in commit `ff858db` + `b47954f` so each paired Web/SEO page has a unique `<h1>`, `<title>`, and `CaseStudyJsonLd`. |
| `/blogs` | Yes | `CollectionPage`, `BreadcrumbList` | Hub lists `8` published articles. Needs cluster/topic pathways once approved drafts publish. |
| `/blogs/[slug]` | Yes | `BlogPosting`/`TechArticle`, `BreadcrumbList`, conditional `FAQPage` | 2 newest guides (`brand-tracking-chatgpt-perplexity-gemini`, `perplexity-ai-ranking-factors`) pass high bar; **6 older posts are thin 3–6 paragraph plain text stubs** needing rich upgrades. |
| `/blogs/drafts/[slug]` | No (`noindex`) | Draft preview route | Used cleanly for staging new guides & major rewrites before owner approval. |
| `/faq` | Yes | `FAQPage` (55 Q&As), `BreadcrumbList` | Rich knowledge hub (55 Q&As) but severely under-linked (`1` static internal link in Footer) and title `61c + template = 84c` truncates. Expand with long-tail AI search & visibility FAQs and cross-link from `/services/seo` & blogs. |
| `/tools` | Yes | `BreadcrumbList` | Orphan risk (barely linked inside site copy); covers tooling philosophy at high level; needs links from `/services/seo`, Footer, and cluster articles + tighter SERP title. |
| `/industries` | Yes | `BreadcrumbList` | Low internal link equity (`2` links); tighten meta and add contextual link from Footer/Services. |
| `/about`, `/process`, `/contact`, `/book` | Yes | `BreadcrumbList` (+ `AboutPage`/`ContactPage` candidates) | `about` meta description (`201c`) and title (`62c + template = 85c`) truncate; `process` title (`61c + template = 84c`) truncates. |
| `/careers`, `/privacy`, `/terms`, `/cookies`, `/lp/*` | No (`noindex` / `robots` disallow) | Intentionally non-indexed | Valid. Excluded cleanly from `sitemap.ts`. |

---

## 3. Technical SEO, Schema & AI Discovery Review

- **Crawlability (`robots.ts`):** Clean (`Allow: /`, `Disallow: /api/, /private/, /lp/, /blogs/drafts/`). Never blocks `/_next/static/`, allowing Googlebot and AI web fetchers to render JS/CSS assets properly.
- **Sitemap (`src/app/sitemap.ts`):** Dynamically imports `ARTICLES` and `RESULTS` from `src/lib/data.ts`, emits `30` canonical indexable URLs with accurate ISO-8601 dates.
- **Structured Data (`JsonLd.tsx`):** `Organization` (`["Organization", "ProfessionalService"]`), `WebSite`, `Service`, `OfferCatalog`, `BlogPosting`/`TechArticle`, `Article` (case studies), `BreadcrumbList`, and `FAQPage` all connect via `#organization` and `#website` `@id`s. Opportunity: add `WebPage` / `AboutPage` / `ContactPage` schemas where meaningful and ensure `FAQPage` markup strictly maintains 100% content parity with visible DOM text (compliance with Google's 2023–2026 FAQ guidelines).
- **Entity Disambiguation:** Clean `disambiguatingDescription` clarifying **Technavia Technology** (Surat, Gujarat, India) vs unrelated "Technavia Pvt Ltd" or "Technavio", paired with `sameAs` across LinkedIn, Crunchbase, Clutch, GoodFirms, Instagram, and Pinterest.
- **Google AI Search & GEO Alignment:** Following Google Search Central (*"AI features and your website"* / AI optimization guidance), Google requires no special "AI schema" or hack tags; AI Overviews / AI Mode ground on indexed, crawlable pages via RAG query fan-out. Independent answer engines (ChatGPT, Perplexity) additionally rely heavily on accessible SSR text, self-contained direct answers, transparent citations, and third-party corroboration.

---

## 4. Prioritized Action Plan (Implemented in Phases 2–10)

1. **Metadata Pixel Hygiene (`<= 580px` titles, `<= 920px` descriptions):** Tighten truncated titles and meta descriptions on `/services`, `/services/seo`, `/services/web-development`, `/services/ai-automations`, `/about`, `/faq`, `/process`, and `/tools`.
2. **Service Page Commercial + Intent Upgrade (`/services/seo`, `/services`):** Integrate natural commercial coverage for *professional SEO & AI visibility services*, *SEO and AI engine visibility for websites*, *AI visibility agency*, and audit deliverables, plus links to `/pricing`, `/faq`, `/tools`, and core guides.
3. **Structured Topic-Cluster Drafts (Saved to `DRAFT_ARTICLES` for Preview):**
   - Create **4 new comprehensive cluster guides** covering Clusters 1, 3, and 4 without keyword cannibalization.
   - Create **2 major upgrade rewrites** for existing thin articles (`ranking-in-chatgpt-perplexity` and `entity-graph-optimization-geo`) covering Clusters 2 and 5 cleanly.
4. **Long-Tail AEO/GEO FAQ Expansion:** Add genuinely helpful long-tail AI search, entity, tool-tracking, and audit FAQs distributed appropriately across `/faq`, `/services/seo`, and the new/upgraded guides.
5. **Internal Linking Hub Architecture:** Connect `/faq`, `/tools`, `/industries`, `/pricing`, `/services/seo`, `/case-studies`, and `/blogs/*` without orphan pages or robotic exact-match anchor spam.
