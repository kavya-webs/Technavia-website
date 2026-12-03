# COPY REWRITE CHANGELOG — Technavia Technology

Complete record of the brand-wide copywriting, commercial positioning, metadata, schema, and truth-hygiene overhaul across **Technavia Technology** (`https://technaviatechnology.com`).

---

## Positioning & Messaging Shifts Implemented

- **Unified Brand:** Positioned consistently as **Technavia Technology** (formal/brand) and **Technavia** (natural prose) serving India and international markets from **Surat, Gujarat, India**.
- **Core Headline & Tagline:** Aligned primary positioning around `"Get found in search. Earn trust in AI answers. Turn more visits into enquiries."` and `"Search visibility. Better websites. Smarter growth systems."`
- **4 Connected Capabilities (Plain Business English):**
  1. Search Engine Optimization (SEO)
  2. Answer Engine Optimization (AEO)
  3. Generative Engine Optimization (GEO)
  4. Website Development & AI Automation
- **Commercial Structure:**
  - Flagship offer: recurring monthly **Search Growth Partnership** (SEO + AEO + GEO tailored to business competition, website condition, market, and priorities; internal pricing guidelines excluded).
  - Supporting project services: **Website Development & Optimization** (`/services/web-development`) and **AI & Workflow Automation** (`/services/ai-automations`, with optional ongoing maintenance support).
- **CTAs:** Standardized around `"Discuss Your Growth Goals"`, `"Explore Our Services"`, `"View Our Work"`, `"Read the Insights"`, and `"Contact Technavia"`. Removed `"Free 5-Min Audit"`, `"Book a Free 20-Min Audit Call"`, `"Loom"` video audit hooks, and `Basic / Advanced / Enterprise` tiers.

---

## Updated Files & Routes

### 1. Metadata, Schema, Layout Shell & Intake API
- `src/app/layout.tsx` — Updated root metadata title, description, Open Graph, and Twitter copy.
- `src/components/seo/JsonLd.tsx` — Rewrote `#organization` description/slogan, entity disambiguation (`Technavia Pvt Ltd`, `Technavio`), `knowsAbout`, `#website`, and `#service-*` catalog descriptions around Search Growth Partnership, Website Development, and AI & Workflow Automation.
- `src/components/layout/Navbar.tsx` — Updated navigation labels (`How We Work`, `Insights`, `Selected Work`), service menu items, `SEO · AEO · GEO FIRST` pill, `SURAT HQ · INDIA & INTERNATIONAL`, and `"Discuss Your Growth Goals"` CTA.
- `src/components/layout/Footer.tsx` — Updated footer headline, link labels, `SURAT, INDIA HQ` indicator, and brand tagline.
- `src/components/layout/FloatingContactButton.tsx` & `src/components/ui/AdHeaderBar.tsx` — Updated WhatsApp greeting message and top bar banner copy.
- `src/components/forms/TopAuditMicroForm.tsx`, `src/components/forms/InquiryForm.tsx`, `src/components/forms/ServiceBookingForm.tsx` — Refactored around Search Growth Partnership / Website Development / AI & Workflow Automation while keeping `Website URL` optional.
- `src/app/api/inquiry/route.ts` — Updated fallback service name (`Search Growth Partnership (SEO, AEO & GEO)`) and internal/client confirmation email templates (`Enquiry Received — Technavia Technology`).
- `public/llms.txt` & `public/llms-full.txt` — Rewrote machine-readable brand summaries with accurate services, honest AI-visibility framing, and no unverified stats or fixed guarantees.

### 2. Core Data, Homepage & Interactive Mockups
- `src/lib/data.ts` — Rewrote `WORKFLOWS`, `RESULTS`, `INDUSTRIES`, `TOOLS`, `FAQS`, `ARTICLES`, and `PROCESS_STEPS` using plain business-owner English, removing fabricated metrics/testimonials and preserving screenshot slot metadata (`slotId` `"01"`–`"06"`).
- `src/app/page.tsx` & `src/components/sections/*` (`Hero.tsx`, `WhyTechnavia.tsx`, `WorksWithStrip.tsx`, `WorkflowsAccordion.tsx`, `ProcessSection.tsx`, `ToolsStack.tsx`, `IndustriesSection.tsx`, `ResultsSection.tsx`, `NightLog.tsx`, `ReviewsSection.tsx`, `InsightsGrid.tsx`, `FaqSection.tsx`, `BookSection.tsx`) — Rewrote headings, cards, descriptions, and CTAs across the full homepage flow.
- `src/components/mockups/LlmHeroMockup.tsx`, `WebDevHeroMockup.tsx`, `AutomationsHeroMockup.tsx` — Reframed visual UI mockups as illustrative examples with honest disclaimers (`"ANSWERS VARY BY PLATFORM & CONTEXT"` / `"No fixed guarantee"`), removing `#1` and sub-second guarantees.

### 3. Service Pages, Process, Tools & Company Pages
- `src/app/services/page.tsx` & `src/components/sections/ServicesHero.tsx`, `WorkflowsNightShift.tsx`, `ServiceRelatedStrip.tsx`, `SeoPackagesAndForm.tsx` — Positioned Search Growth Partnership first and supporting Website Development & AI Automation as separately scoped projects (preserving `#seo-packages` DOM id for deep links).
- `src/app/services/seo/page.tsx`, `src/app/services/web-development/page.tsx`, `src/app/services/ai-automations/page.tsx` — Rewrote service breakdowns, deliverables, prompt-testing framing, and FAQs.
- `src/app/process/page.tsx` & `src/app/tools/page.tsx` — Updated `/process` presentation as **How We Work** (keeping canonical `/process` URL) and rewrote `/tools` copy cleanly.
- `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/book/page.tsx`, `src/app/careers/page.tsx`, `src/app/lp/[slug]/page.tsx`, `src/app/industries/page.tsx` — Aligned identity, Surat HQ messaging, role descriptions, and metadata without unverified years or volume numbers.

### 4. Selected Work, Case Studies, Portfolio, Insights & 55-FAQ Knowledge Hub
- `src/app/results/page.tsx` & `src/app/results/[slug]/page.tsx` — Updated headings, breadcrumbs, `03 · Initial Website & Search Findings`, `05 · Key Improvements & Focus`, `06 · Project Notes`, and replaced `"21-Day Build Process"` link text with `"See How We Work →"`.
- `src/components/results/PortfolioShowcase.tsx`, `CaseStudiesExplorer.tsx`, `ResultsGridWithPreview.tsx`, `CaseStudyStickySidebar.tsx`, `CaseStudyTrustSection.tsx`, `EvidenceScreenshotFrame.tsx` — Removed empty/upcoming placeholder cards, removed unverified numeric metrics, clearly separated `PRODUCTION BUILD` (`Seravolve`) from `CONCEPT DEMO` (`TG media`, `COSMO SOLOR`), and updated blank slot captioning and CTAs.
- `src/app/blogs/page.tsx`, `src/app/blogs/[slug]/page.tsx`, `src/components/sections/BlogExplorer.tsx` — Rebranded blog hub copy around practical **Insights** (`FIELD NOTES / PRACTICAL FIELD GUIDE`), updated OG/Twitter metadata, and kept `/blogs/[slug]` canonical routes intact.
- `src/app/faq/page.tsx`, `src/components/sections/FaqKnowledgeHub.tsx`, `src/data/faqs.ts` — Rewrote all 55 FAQ answers (`Q1–Q55`) across all 5 clusters, plus page metadata and hub header/search/CTA copy.

### 5. Intentionally Preserved Unchanged (Documented in `FACTS_TO_VERIFY.md`)
- `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/cookies/page.tsx`, `src/components/analytics/MetaPixel.tsx` — Left untouched for legal review.
- `next.config.mjs`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/middleware.ts`, `src/app/pricing/page.tsx`, `src/app/blog/page.tsx`, `src/app/insights/*` — Preserved canonical routing, HTTP 301 redirects, and metadata structure.
