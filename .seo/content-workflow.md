# Technavia Content & Article Engineering Workflow

This document explains how Technavia's permanent SEO + Blog Skill System works, how the installed skills coordinate, and how to safely review and publish articles.

---

## 1. Architecture Overview

| Layer | Location | Source / Role |
|---|---|---|
| **Permanent Auto-Rule** | `.agents/rules/technavia-article-writing.md` | YAML `trigger: always_on` rule enforcing Technavia Article Studio for every blog/article/SEO content prompt. |
| **Master Orchestrator** | `.agents/skills/technavia-article-studio/SKILL.md` | Unified Technavia workflow combining SEO research, GSC triage, editorial drafting, Next.js design, and QA. |
| **SEO Measurement CLI** | `.agents/seo-skills-tools/seo.py` | Pure-Python stdlib CLI from Daryna Rodriguez (`page`, `meta`, `headings`, `schema`, `robots`, `sitemap`, `gsc`, `crawl`, `drift`). Zero external packages required. |
| **SEO Strategy Skills (20)** | `.agents/skills/` (`keyword-*`, `serp-analysis`, `content-brief`, `geo-rewrite`, etc.) | Adapted from `DarynaRodriguez/seo-skills` (MIT) for topic research, intent mapping, schema, internal linking, and AI answer clarity. |
| **Blog Craft Skills (9)** | `.agents/skills/blog*` (`blog`, `blog-write`, `blog-rewrite`, `blog-chart`, `blog-analyze`, etc.) | Adapted from `NVlabs/Skill2Env` / `Infrasity-Labs/dev-gtm-claude-skills` (MIT) for templates, editorial structure, SVG visuals, and quality scoring. |
| **Site Ground Truth** | `.seo/profile.md` & `.seo/data/gsc/` | Canonical domain, markets, verified offers, tone rules, prohibited claims, and manual Search Console exports. |
| **Frontend Article System** | `src/lib/data.ts`, `src/components/blog/RichArticleRenderer.tsx`, `src/app/blogs/[slug]/page.tsx`, `src/app/blogs/drafts/[slug]/page.tsx` | Responsive dark-tech editorial layout (`#0B0D10`, `#14161A`, `#D4F542`) with `noindex` draft preview route before live publishing. |

---

## 2. Standard Execution Pipeline (End-to-End)

1. **Trigger:** Any natural request such as `"Write an article about..."`, `"Write a blog post for GSC queries"`, or `/technavia-article-studio <topic>` activates the rule and loads `.agents/skills/technavia-article-studio/SKILL.md`.
2. **Intake & GSC Check:** Load `.seo/profile.md` and scan `.seo/data/gsc/` for CSV exports. Cluster queries by intent and return `CREATE / UPDATE / MERGE / SKIP` decisions.
3. **SERP & Intent Research:** Inspect current ranking results, reader questions, and authoritative primary sources (`Tier 1–3`) via web research.
4. **Architecture & Outline:** Choose the appropriate template from `.agents/skills/blog/templates/` and build an answer-first H2/H3 structure (`heading-architect`).
5. **Draft Composition & Visual Design:** Draft concise, direct prose with `blog-write` (or `blog-rewrite`), `geo-rewrite`, verified statistics only, custom dark-mode SVG diagrams (`blog-chart` when helpful), comparison tables, FAQs (when earned), and `meta-writer` verified via `seo.py meta --json`.
6. **Next.js Draft Output (`DRAFT_ARTICLES`):** Save the article into `DRAFT_ARTICLES` in `src/lib/data.ts` (`status: "draft"`) and preview at `http://localhost:3000/blogs/drafts/<slug>`. **Public `/blogs`, `/blogs/[slug]`, and `sitemap.ts` remain untouched until you explicitly approve publishing.**
7. **Quality & Build QA:** Run editorial audit (`blog-analyze` rubric + AI-slop scan), verify internal links/JSON-LD, run `npx tsc --noEmit` and `npm run build`, and verify mobile/desktop rendering.

---

## 3. Draft-to-Publish Approval Flow

To publish an approved draft onto the live site:

1. Move the approved `ArticleItem` from `DRAFT_ARTICLES` into `ARTICLES` in `src/lib/data.ts` (changing `status: "draft"` to `"published"` or removing `"draft"`).
2. Add the new canonical URL entry (`https://technaviatechnology.com/blogs/<slug>`) with its accurate ISO publication date to `src/app/sitemap.ts`.
3. Update internal links on related guides/services or `public/llms.txt` if appropriate, then rebuild (`npm run build`) and verify HTTP 200 & JSON-LD before committing/deploying.

---

## 4. Resolving Potential Source Skill Conflicts

- `blog-write` upstream templates suggest `2,000–2,500` words, `8–12` stats, `2–4` charts, Pixabay/Unsplash photos, and YouTube embeds. **Technavia Policy overrides all fixed quotas**: use only the depth, verified data, bespoke SVG visuals, and FAQs warranted by real search intent.
- Upstream references to deleted Skill2Env helper scripts (`scripts/blog_preflight.py`, `scripts/generate_hero.py`, `nanobanana-mcp`) are replaced by `.agents/seo-skills-tools/seo.py`, Next.js build checks, and Playwright inspection.

---

## 5. Updating Installed Skills Safely

1. Inspect upstream releases in `https://github.com/DarynaRodriguez/seo-skills` and `https://github.com/NVlabs/Skill2Env`.
2. Diff changes before copying — do **not** run third-party Claude-only installers directly over `.agents/`.
3. Preserve `THIRD_PARTY_NOTICES.md`, `LICENSE` files inside skill folders, and Technavia's customized paths (`.agents/seo-skills-tools/seo.py`, `.agents/skills/blog/...`).
4. Re-run `npx tsc --noEmit`, `npm run build`, and a dry-run verification check (`python .agents/seo-skills-tools/seo.py meta --title "Test" --description "Test" --json`).
