# Technavia SEO, AEO & GEO Content Architecture & Roadmap

- **Last Updated:** 2026-12-09
- **GSC Limitation Note:** Live Google Search Console API/MCP is not connected and `.seo/data/gsc/` contains no CSV exports. Topic priorities combine the owner-supplied 39-keyword inventory, Google Search Central official guidance, and live SERP analysis retrieved Dec 2026. Once GSC CSV exports are added to `.seo/data/gsc/`, re-run `python .agents/seo-skills-tools/seo.py gsc <file.csv> --json` to re-score opportunities using impression/CTR data.

---

## Topic Cluster Architecture

```
[/services/seo] (Commercial Hub: Search Growth Partnership — SEO, AEO & GEO)
   ├── [/pricing] (Commercial Comparison: ₹25,000 / ₹35,000 / Custom)
   ├── [/faq] (55+ Long-Tail AEO Knowledge Hub)
   ├── [/tools] (Stack & Audit Tooling Philosophy)
   └── [/blogs] (Editorial Hub)
        ├── Cluster 1: Foundations — SEO vs AI Visibility & What Is SEO Visibility
        ├── Cluster 2: AI Answer Discovery — SEO for AI Search (ChatGPT, Gemini, Perplexity)
        ├── Cluster 3: Strategy & Audits — Best Practices, Signals & Visibility Checklist
        ├── Cluster 4: Tools & Tracking — AI Visibility Trackers & Brand Tracking
        └── Cluster 5: Entity & Schema — Increasing Entity Visibility Across Search & AI
```

---

## Prioritized Content Roadmap

| Priority | Title | Primary Keyword | Supporting Cluster | Search Intent | Target URL (Draft Staging -> Live Target) | Content Type | Linked Service Pages |
|---|---|---|---|---|---|---|---|
| **P1 (Service)** | Search Growth Partnership — SEO & AI Visibility Services | `professional seo & ai visibility services` | `ai visibility seo agency`, `seo and ai engine visibility for websites` | Commercial / Service | `/services/seo` | Existing Pillar Service Page (Updated) | `/pricing`, `/case-studies`, `/book`, `/tools`, `/faq` |
| **P1 (New Draft)** | SEO vs AI Visibility: What Changed, What Overlaps, and Where Google Stands | `seo vs ai visibility` | `seo and ai visibility`, `impact of ai on seo`, `seo and online visibility`, `seo and visibility` | Informational Comparison | `/blogs/seo-vs-ai-visibility` → `/blogs/seo-vs-ai-visibility` | Pillar Comparison Guide + SVG + Table + FAQs | `/services/seo`, `/pricing`, `/results/seravolve-seo` |
| **P1 (New Draft)** | SEO and AI Visibility Strategy & Checklist: Signals That Actually Matter | `seo ai visibility checklist` | `ai visibility seo strategy`, `ai and seo best practices`, `ai visibility seo signals`, `seo audit and ai visibility tool` | Tactical How-To / Checklist | `/blogs/seo-and-ai-visibility-strategy-checklist` → `/blogs/seo-and-ai-visibility-strategy-checklist` | Actionable Strategy & Checklist + SVG + FAQs | `/services/seo`, `/tools`, `/book`, `/pricing` |
| **P1 (Upgrade Draft)** | How to Improve Website Visibility in AI Search Engines (ChatGPT, Gemini & Perplexity) | `seo for ai search` | `visibility in ai search engines`, `visibility in ai`, `seo and ai search`, `visibility in ai search` | Informational How-To Pillar | `/blogs/ranking-in-chatgpt-perplexity` → `/blogs/ranking-in-chatgpt-perplexity` | Major Pillar Rewrite + Table + Diagram + FAQs | `/services/seo`, `/case-studies`, `/pricing` |
| **P2 (New Draft)** | What Is SEO Visibility? How Search Engine Visibility Differs From Keyword Rankings | `what is seo visibility` | `visibility in seo`, `visibility and rankings`, `google seo search engine visibility`, `visibility on search engine` | Definitional Informational | `/blogs/what-is-seo-visibility` → `/blogs/what-is-seo-visibility` | Explainer + Formula Comparison + FAQs | `/services/seo`, `/results/seravolve-seo`, `/results/tg-media-seo` |
| **P2 (New Draft)** | AI SEO Tools & Visibility Trackers Compared: Suites, Trackers, and Content Tools | `ai seo tools visibility optimization` | `ai seo visibility tracker`, `best seo for ai visibility products`, `ai seo tools for brand visibility in chatgpt`, `best ai for seo content`, `ai for seo optimization` | Commercial Investigation | `/blogs/ai-seo-tools-visibility-comparison` → `/blogs/ai-seo-tools-visibility-comparison` | Objective Software Comparison + Pricing Table + FAQs | `/services/seo`, `/tools`, `/blogs/brand-tracking-chatgpt-perplexity-gemini` |
| **P2 (Upgrade Draft)** | Entity SEO & Structured Data: How to Increase Entity Visibility With SEO | `how to increase entity visibility with seo` | `how to increase entity visibility using seo`, entity SEO, Knowledge Graph, Schema.org `@id` | Technical How-To Guide | `/blogs/entity-graph-optimization-geo` → `/blogs/entity-graph-optimization-geo` | Major Pillar Rewrite + Entity Diagram + FAQs | `/services/seo`, `/about`, `/services/web-development` |
| **P2 (Hub & FAQ)** | Long-Tail AI Search, Audit & Visibility FAQ Expansion | Long-tail ChatGPT / Google / Entity / Audit questions | AI discovery, small business AI visibility, audit frequency, schema truth | AEO Question Cluster | `/faq`, `/services/seo`, `/tools` | Structured Q&A Knowledge Expansion | `/services/seo`, `/pricing`, `/book` |
| **P3 (Backlog)** | Core Web Vitals, Next.js HTML Structure & CRM Automation Upgrades | `core web vitals ux`, `crawlable html`, `crm lead sync` | Refresh older 2025 Web Engineering & Automation posts | Supporting Education | `/blogs/core-web-vitals-100-guide`, `/blogs/nextjs-15-server-components-seo`, `/blogs/automating-b2b-lead-pipeline`, `/blogs/autonomous-crm-sync-agents` | Future Rich Editorial Upgrade | `/services/web-development`, `/services/ai-automations` |
| **Published (Dec 15)** | How to Do SEO for a Website Step-by-Step | `How to do SEO` | `how to do seo for website step-by-step` | Informational Tutorial | `/blogs/how-to-do-seo` | Published Live Pillar + SVG Diagrams + Tables | `/services/seo`, `/pricing`, `/book?type=audit` |
| **Published (Dec 15)** | How to Increase Website Traffic: 12 Prioritized Strategies | `how to increase traffic to your website` | 5 bring/get traffic variants + `how to get more organic traffic` | Informational Growth | `/blogs/how-to-increase-website-traffic` | Published Live Guide + 2×2 Matrix + Flywheel SVG | `/pricing`, `/book?type=audit`, `/services/seo` |
| **Published (Dec 15)** | How to Do SEO for Google Business Profile | `how to do seo for google my business profile` | Local Map Pack, SAB, UTMs, Nov 2025 Q&A deprecation | Local Tutorial | `/blogs/google-business-profile-seo-guide` | Published Live Local Guide + Diagrams + Table | `/pricing`, `/contact`, `/services/seo` |
| **Published (Dec 15)** | How to Do Off-Page SEO Step-by-Step | `how to do off page seo step by step` | Competitor gap, digital PR, unlinked mentions | Tactical Tutorial | `/blogs/how-to-do-off-page-seo` | Published Live Playbook + Proof + SVG | `/services/seo`, `/pricing`, `/results/seravolve-seo` |
| **Published (Dec 15)** | How to Do Ecommerce Website SEO | `how to do seo for ecommerce website` | `improve seo of ecommerce website`, `ecommerce website seo` | Store Architecture | `/blogs/ecommerce-seo-guide` | Published Live Guide + 2 SVGs + Stock SKU Table | `/services/web-development`, `/pricing`, `/results/seravolve-seo` |
| **Published (Dec 15)** | How to Do SEO for a Shopify Website | `how to do seo for shopify website` | Liquid canonicals, `robots.txt.liquid`, Seravolve | Platform Playbook | `/blogs/shopify-seo-guide` | Published Live Playbook + Proof + SVG | `/pricing`, `/book?type=audit`, `/results/seravolve` |
