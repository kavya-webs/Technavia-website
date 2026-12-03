# Site profile

Site configuration for **Technavia Technology** (`https://technaviatechnology.com`).
Populated from verified codebase files (`src/app/layout.tsx`, `src/components/seo/JsonLd.tsx`, `src/app/pricing/page.tsx`, `src/lib/data.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `COPY_REWRITE_CHANGELOG.md`, `FACTS_TO_VERIFY.md`).

---

## 1. Site

- **Brand name:** Technavia Technology (public short form in prose: Technavia)
- **Primary domain:** `technaviatechnology.com` (`https://technaviatechnology.com`)
- **CMS / platform:** Custom Next.js 16.4.6 App Router (`React 19`, TypeScript, Tailwind CSS 3.4, Webpack build). Public articles live in `src/lib/data.ts` rendered via `/blogs/[slug]`; drafts preview at `/blogs/drafts/[slug]` (`noindex, nofollow`).
- **Who can publish:** Kavya Mavani (Founder & Lead Web Architect) — explicit user approval required before moving any draft to live `ARTICLES` or `sitemap.ts`, deploying, or overwriting live pages.
- **Analytics and search data available:** Manual Google Search Console CSV exports placed in `.seo/data/gsc/` (live GSC API/MCP not connected); Ahrefs & Peec AI MCP `<unknown - provider unavailable>`; live Meta Pixel ID `1461324179545667` active in `src/components/analytics/MetaPixel.tsx`.

## 2. Markets

| Market | Language variant | Domain or path | Primary search engine |
|--------|-----------------|----------------|----------------------|
| India (HQ: Surat, Gujarat) | English (clear business English, INR pricing supported) | `technaviatechnology.com/` | Google (`google.co.in`) |
| International (global B2B & service clients) | English | `technaviatechnology.com/` | Google (`google.com`) |

- **hreflang pairs in use:** none (single English canonical site)
- **Market priority order:** India and international English-language search markets evaluated equally unless scoped per topic.

## 3. Who this is for

- **Primary buyer:** Business owners, founders, marketing leads, and decision-makers evaluating SEO/AEO/GEO partners, conversion-focused website builds, or lead-handling workflow automation.
- **Secondary buyer or influencer:** Operations managers, ecommerce managers, and agency partners checking technical proof and pricing structure.
- **The job they are trying to get done:** Get found consistently on Google, improve how AI search experiences (ChatGPT, Gemini, Perplexity, Google AI Overviews) understand and represent their business, and turn website visits cleanly into qualified enquiries.
- **What disqualifies a visitor:** Buyers looking for cheap fixed-task SEO tricks, guaranteed `#1` Google positions, guaranteed ChatGPT citations, mass programmatic doorway pages, or free bespoke website builds bundled automatically inside basic SEO retainers.
- **How they search:** Business problem queries (low organic visibility, slow/non-converting websites, entity confusion), service evaluation queries (SEO + AEO + GEO, Next.js/Shopify websites, lead automation workflows), pricing comparisons, and proof/case-study inspections.

## 4. What we offer

- **Category we compete in:** Search Growth Partnerships (SEO, AEO & GEO), Website Development & Optimization, and AI & Workflow Automation.
- **What it actually does:** Technavia helps businesses improve their visibility across traditional Google search and AI-powered discovery, engineer fast conversion-ready websites, and connect lead-intake workflows reliably to CRM and communication tools.
- **How it is paid for:**
  - **Search Visibility** (Monthly): `₹25,000 / month` (SEO + AEO + GEO + monthly reporting).
  - **Growth & Conversion** (Monthly, highlighted recommended plan): `₹35,000 / month` (everything in Search Visibility plus ongoing CRO & agreed minor site improvements).
  - **Custom Growth Systems** (Project / Custom Scoped): Full website builds, Shopify/Next.js architecture, and AI/workflow automation scoped per requirements.
- **Proof we can cite (Verified Only):**
  - **Seravolve** (`https://seravolve.com/`, D2C Skincare): Built Shopify storefront + SEO from zero (`June – Oct 2026`). Ahrefs verified `DR 4.3 -> DR 32`, `1 -> 1.2K` keywords, `0 -> 1.5K` monthly organic visits (`$1.2K` est. value); live Google Lighthouse desktop `92` Perf / `86` A11y / `74` Best Practices / `92` SEO (`0.7 s` FCP, `1.4 s` LCP).
  - **TGmedia** (Marketing Agency — **confidential production domain & legal name redacted; always reference hosted mirror `https://marketing-agency-neon.vercel.app/`**): Built Next.js platform + SEO from zero (`June 2026 onward`). Ahrefs redacted verified `DR 0 -> DR 29`, `0 -> 1.3K` keywords (`39` Top 3), `0 -> 13.4K` monthly visits (`$5.6K` est. value); hosted mirror Lighthouse desktop `96` Perf / `94` A11y / `100` Best Practices / `100` SEO.
  - **CosmoSolar** (Iranian Clean Energy — **Website Development ONLY, July 2026; local domain private; always reference hosted mirror `https://concept-cosmoenergy.vercel.app/`**): Next.js build Lighthouse desktop `95` Perf / `96` A11y / `100` Best Practices / `100` SEO, mobile `90` Perf (`0` CLS). **Never cite CosmoSolar for SEO/Ahrefs.**
  - Official public links: LinkedIn, Crunchbase, Clutch, GoodFirms, Instagram (`@technavia`), Pinterest (`@technaviatechnology`), Contact: `inquiry@technaviatechnology.com`, `+91 7048617190`.
- **Claims we may not make:**
  - Zero `#1` Google ranking guarantees or fixed traffic/AI-citation guarantees (AI answers vary by platform, prompt, location, context, and time).
  - Zero fabricated client quotes, fake years founded (`2019` removed), legacy `"21-day sprint"` or `"sub-60s guarantee"` SLAs, or `AI Automation` client case study claims until real client automation work is added.
  - Never expose redacted client domains (`tgmedia.ae`, `Yaqoot Arabia Trading Company`, `cosmosolar.ir`).

## 5. Product vocabulary

| Always write | Never write |
|-------------|-------------|
| Technavia Technology / Technavia | Technavia Pvt Ltd, Technavio, TECHNAVIA agency |
| Search Growth Partnership | Cheap fixed-task SEO package, guaranteed SEO, Basic/Advanced/Enterprise tier |
| Answer Engine Optimization (AEO) & Generative Engine Optimization (GEO) | AI ranking hacks, guaranteed ChatGPT placement |
| Website Development & Optimization | Free website included with SEO |
| AI & Workflow Automation | Sub-60s SLA guarantee, zero-failure bots |
| Insights & Guides (`/blogs`) | AI blog farm, auto-generated feed |

## 6. Language rules

- **Spelling variant:** Standard US/International business English (consistent across codebase: `optimization`, `prioritize`, `organization`, while respecting verified India INR currency notation `₹25,000`).
- **Banned characters:** Avoid decorative HTML entities or spammy emojis in headings/meta; moderate em-dashes cleanly in prose (`never spam` multiple em-dashes per paragraph).
- **Banned words and phrases:** `in today's digital landscape`, `game-changer`, `revolutionize`, `seamlessly`, `delve`, `tapestry`, `multifaceted`, `harness the power of`, `leverage` (as filler verb), `guaranteed #1`, `secret hack`.
- **Numbers:** Always use numerals with explicit units/dates/sources (e.g., `96 / 100 Lighthouse`, `DR 4.3 → 32`, `June – Oct 2026`).
- **Tone in one line:** Direct, practical, commercially grounded engineering clarity written for business owners — never academic fluff or dev jargon walls.
- **Voice position:** Senior digital growth partner who builds real websites, audits real search data, and explains trade-offs plainly.
- **Reader address:** Business owners and teams (`"your website"`, `"your business"`, `"you"`); never patronize.

## 7. Competitive landscape

### Product alternatives

| Name | What they do instead | Where they beat us |
|------|---------------------|-------------------|
| Generalist SEO / Freelance agencies | Low-cost link/article packages | Lower upfront retainer price |
| Web-only dev studios | Build visual websites without search/entity architecture | Dedicated large design teams |
| In-house marketing hires | Full-time embedded execution | Dedicated single-company bandwidth |

### Organic search competitors

| Domain | Verified by | Why they show up | Where they beat us |
|--------|-------------|-----------------|-------------------|
| `<unknown - provider unavailable>` | `<unknown - provider unavailable>` | Awaiting GSC / SERP export analysis | `<unknown - requires research>` |

### Information alternatives

| Source | Why it wins | Can we compete for this query |
|--------|------------|------------------------------|
| Google Search Central documentation | Official engineering & crawling truth | No — cite directly as Tier 1 authority |
| Established industry studies (e.g., Ahrefs, Pew, Semrush, HTTP Archive) | Large-scale empirical datasets | Cite accurately; add practical implementation perspective |

### Comparison-content policy

- **Comparison pages we will write:** Architectural, approach, or platform comparisons (e.g., `SEO vs AEO vs GEO`, `Server-Rendered vs CSR for SEO`, retainer vs project scoping) that help buyers decide cleanly.
- **Competitors we will not name in copy:** Do not write smear articles against named local agencies or violate client confidentiality.

## 8. Site structure

- **Pillar pages:** `/` (Home), `/services` (Services Hub), `/services/seo` (Search Growth Partnership), `/services/web-development` (Website Development), `/services/ai-automations` (AI & Workflow Automation), `/pricing` (Pricing Plans & Comparison)
- **Proof & Authority pages:** `/results`, `/case-studies`, `/portfolio`, `/results/seravolve-seo`, `/results/seravolve`, `/results/tg-media-seo`, `/results/tg-media`, `/results/cosmo-solor`
- **Trust & Action pages:** `/process` (How We Work), `/faq` (55 FAQs Hub), `/about`, `/contact`, `/book`, `/industries`, `/tools`
- **Blog / Insights path:** `https://technaviatechnology.com/blogs` and `/blogs/[slug]` (`/blog` and `/insights` redirect 301/Next redirect to `/blogs`)
- **Pages that must never be indexed:** `/api/`, `/private/`, `/lp/`, `/blogs/drafts/` (`noindex, nofollow`, excluded from `sitemap.ts`)
- **Legacy paths / redirects:** Keep all canonical URLs unchanged (`/blogs/[slug]`, `/results/[slug]`, `/process`).

## 9. This quarter

- **Primary SEO outcome:** Capture qualified organic impressions and buyer trust on Google and AI answer engines for SEO/AEO/GEO, Next.js/Shopify performance builds, and business workflow automation.
- **Success metric:** `<unknown - not yet decided>` (pending GSC baseline import into `.seo/data/gsc/`).
- **Target market and language for new work:** English — India & International B2B / D2C decision-makers.
- **Content capacity:** Draft-by-draft with thorough SERP research, custom page design, and manual editorial review before publishing.
- **No-go areas:** No unverified stats, no fabricated client automation case studies, no confidential client domain leaks, no thin query-churn pages.

## 10. AI visibility

- **Engines that matter to this buyer:** Google AI Overviews, ChatGPT, Perplexity, Gemini.
- **Tracked prompt set lives in:** `.seo/` workflow & manual audit runs (`<unknown - provider unavailable>` for Peec / Ahrefs Brand Radar).
- **Verified AI crawler policy (`src/app/robots.ts`):** Public pages allowed (`allow: /`, disallow `/api/`, `/private/`, `/lp/`), server-rendered HTML via Next.js App Router, clean Organization/Service/FAQ/Article JSON-LD + `public/llms.txt` & `public/llms-full.txt`.

## 11. Data providers

| Need | Provider | How to reach it |
|------|----------|-----------------|
| `page` & `robots-sitemap` | `.agents/seo-skills-tools/seo.py` | `python .agents/seo-skills-tools/seo.py page <url> --json` / `robots` / `sitemap` |
| `traffic` (Queries, Impressions, Clicks, CTR, Position, Pages) | Google Search Console manual CSV export | Place CSVs in `.seo/data/gsc/` and parse via `python .agents/seo-skills-tools/seo.py gsc <csv> --json` |
| `serp` | Live Web Search inspection | Antigravity `search_web` during research phase (cite URLs + retrieval date) |
| `keywords` / `backlinks` / `ai-visibility` | `none` | Mark gap honestly or use user-supplied CSV/export; never invent figures |
| `vitals` | Local Chrome Lighthouse CLI (when auditing live URLs) | Record exact run date & Desktop/Mobile strategy |

## 12. Last verified

- Profile initialized from repository source truth on **2026-12-03**. Update this file via `/seo-profile-setup` whenever business positioning, GSC availability, or verified client proof changes.
