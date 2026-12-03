# FACTS TO VERIFY — Technavia Technology

This checklist tracks claims removed, softened, or left for stakeholder & legal verification during the brand-wide copywriting overhaul for **Technavia Technology** (`https://technaviatechnology.com`).

No unverified business numbers, guaranteed outcome claims, fabricated testimonials, or internal commercial pricing guides were left in public marketing copy. Items below require confirmation from the business owner or legal counsel before adding real proof back in or updating statutory pages.

---

## 1. Company Identity, Entity Details & Directory Profiles

- **Legal Entity & Registered Name:** Confirm exact legal registration name (`Technavia Technology` vs sole proprietorship / LLP / Pvt Ltd wording in invoices and legal footers).
- **Physical Office Address:** Public copy lists `Surat, Gujarat, India (IST / UTC+5:30)`. Confirm whether a street-level office address should be published on Contact / Organization schema / Google Business Profile, or kept city-level.
- **Founding Year Removed:** Prior copy displayed `since 2019`, `FOUNDED 2019`, and `EST. 2019` on `/about`. Removed from public pages until an exact incorporation / launch year is verified.
- **Public Contact Details:** Verify active routing, monitoring, and SLA for `inquiry@technaviatechnology.com`, phone/WhatsApp contact destination in [FloatingContactButton.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/layout/FloatingContactButton.tsx), and SMTP environment variables used by `/api/inquiry`.
- **External Directory Profiles:** Verify profile accuracy, branding alignment, and active status on all `sameAs` links in [JsonLd.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/seo/JsonLd.tsx) and [CaseStudyTrustSection.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/results/CaseStudyTrustSection.tsx):
  - LinkedIn: `https://www.linkedin.com/company/technavia-technology/`
  - Clutch: `https://clutch.co/profile/technavia-technology`
  - GoodFirms: `https://www.goodfirms.co/company/technavia-technology`
  - Crunchbase: `https://www.crunchbase.com/organization/technavia-b25e`
  - GitHub (verify whether still public/linked in `sameAs`).

---

## 2. Portfolio, Case Studies & Client Proof Assets

### A. Live Production vs Concept Demonstration Separation
- **Seravolve (`https://seravolve.com/`):** Presented as a live production D2C skincare build (`PRODUCTION BUILD`). Confirm permission to display live preview/screenshots and verify exact written permission for any metrics or client quote before publishing performance numbers.
- **TG media (`https://marketing-agency-neon.vercel.app/`):** Labelled honestly as `CONCEPT DEMO` across `/portfolio`, `/case-studies`, `/results`, and `src/lib/data.ts`. Confirm whether Vercel preview URL should remain live publicly or move behind private demo links.
- **COSMO SOLOR (`https://concept-cosmoenergy.vercel.app/`):** Labelled honestly as `CONCEPT DEMO`. Same check: verify branding spelling (`COSMO SOLOR` vs `Cosmo Solar`) if kept as a sample project.

### B. Removed Unverified Metrics, Testimonials & Placeholders
- **Unverified Numerical Metrics Removed:** `+64%`, `2.4x`, `3.4s`, `78%`, `+310%`, `42s` / `42-second`, `+185%`, `0.58s`, `0.42s`, `sub-400ms`, `< 1.0s`, `< 0.6s`, `100/100 CORE WEB VITALS`, `98/100`, `95+`. Restore **only** with verifiable Google Search Console, GA4, CRM, or Lighthouse/CrUX screenshots.
- **Removed Placeholder Slots:** Deleted upcoming/empty cards (`Multi-Category Storefront + AI Search`, `Enterprise B2B Multi-Location Hub`, `Basic & Advanced SEO Blueprint`, `Enterprise SEO Blueprint`) from [PortfolioShowcase.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/results/PortfolioShowcase.tsx) and [CaseStudiesExplorer.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/results/CaseStudiesExplorer.tsx).
- **Removed Unverified Testimonials:** Removed unverified/attributed quote names (`Sarah Al-Mansoor`, `Tyler Graham`, `Christian Cole`) and sample company mentions (e.g., `Harbour Dental`). Replace with genuine, written client testimonials when signed approvals are available.
- **Reserved Evidence Screenshot Slots (`/results/[slug]`):** [EvidenceScreenshotFrame.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/results/EvidenceScreenshotFrame.tsx) renders white blank screenshot frames (`Slot #01`–`#06` per project) ready to accept genuine before/after GSC, GA4, PageSpeed Insights, or CRM captures once supplied.

---

## 3. Commercial Scope, Claims & Operational Promises Removed

- **Internal Pricing Range Excluded:** Kept the internal monthly commercial positioning (`₹25,000–₹30,000` reference) completely off all public pages, schemas, and `llms*.txt` as requested.
- **Removed Old Tier Structure:** Replaced `Basic SEO`, `Advanced SEO`, and `Enterprise SEO` tier cards with the single flagship recurring **Search Growth Partnership (SEO, AEO & GEO)** scoped per business competition, website baseline, and market priorities. Verify commercial proposal templates match this positioning.
- **Removed Fixed Sprint & Response SLAs:** Removed `21-day sprint` (`5 days website + 16 days SEO`), `sub-60s inbound guarantee`, `48-hour delivery`, `Free 5-Min Audit` / `Free 20-Min Audit Call` / `Loom` funnel promises, `REPLY < 24H`, `zero monthly fees`, and `never fail` wording across pages, forms, emails, and schema.
- **Removed Aggregate Agency Volume Numbers:** Removed `48,200+` tasks/mo, `214`, `31h` saved, `15 to 30 hours`, `60 tools`, `1,284`, `50k events`, and `>99.8% uptime`.
- **AI Search & Ranking Disclaimers:** Replaced `#1 on Google`, `TOP 1 CITATION RANK`, and `ChatGPT will recommend you` claims with accurate explanations stating no ranking or fixed AI placement is guaranteed because search algorithms and AI answers vary by platform, user, location, context, and time, and progress is evaluated with a consistent buyer prompt set alongside search and analytics performance.

---

## 4. Legal, Privacy, Terms & Analytics Compliance (NOT Edited)

Per scope rules, statutory legal pages (`/privacy`, `/terms`, `/cookies`) and tracking scripts (`MetaPixel.tsx`) were **not modified**. Flagged below for legal counsel & compliance review:

1. **[src/app/privacy/page.tsx](file:///e:/Websites-concepts/Technavia-Website/src/app/privacy/page.tsx):**
   - Website intake forms ([TopAuditMicroForm.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/forms/TopAuditMicroForm.tsx), [ServiceBookingForm.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/forms/ServiceBookingForm.tsx)) collect phone / WhatsApp numbers, optional website / competitor URLs, diagnostic selections, and UTM parameters.
   - [src/app/api/inquiry/route.ts](file:///e:/Websites-concepts/Technavia-Website/src/app/api/inquiry/route.ts) records visitor IP addresses in runtime logs / notification emails, and [src/components/analytics/MetaPixel.tsx](file:///e:/Websites-concepts/Technavia-Website/src/components/analytics/MetaPixel.tsx) loads Meta Pixel (`1461324179545667`).
   - Current Privacy Policy wording does not explicitly disclose phone/WhatsApp intake, IP logging, UTM capture, or Meta Pixel tracking. Update with legal counsel.
2. **[src/app/terms/page.tsx](file:///e:/Websites-concepts/Technavia-Website/src/app/terms/page.tsx):**
   - Metadata and body text still reference legacy `21-day sprint agreements (5 days website + 16 days SEO)` and `"fixed-price statements of work"`, which omit recurring monthly Search Growth Partnership engagements and separate project scopes for Website Development and AI & Workflow Automation. Update Terms copy with legal counsel.
3. **[src/app/cookies/page.tsx](file:///e:/Websites-concepts/Technavia-Website/src/app/cookies/page.tsx):**
   - Discloses Meta Pixel (dated 26 Nov 2026) and includes legacy metadata phrasing (`guarantee secure web engineering performance`). Verify GDPR / CCPA / DPDP consent-banner requirements and metadata wording with legal counsel.

---

## 5. Third-Party Platform & Integration Mentions

- **Supported Stacks & Tools:** Verify current team delivery coverage and licensing for all platforms referenced across [src/lib/data.ts](file:///e:/Websites-concepts/Technavia-Website/src/lib/data.ts), [src/data/faqs.ts](file:///e:/Websites-concepts/Technavia-Website/src/data/faqs.ts), and `ToolsStack`: `Next.js`, `React`, `WordPress`, `Shopify`, `WooCommerce`, `HubSpot`, `Zoho`, `Pipedrive`, `Google Workspace`, `Slack`, `Microsoft Teams`, and `WhatsApp` Business integrations.
