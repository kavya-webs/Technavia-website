# Google Search Console (GSC) Data Intake & Integration Guide

## Current Status

- **Live GSC API / MCP Connection:** **Not Connected.**
- Antigravity does **not** currently have an authenticated Google Search Console API or Ahrefs/GSC MCP connector in this workspace.
- Per Technavia & SEO Skills strict evidence rules, **no agent may invent or estimate impressions, clicks, CTR, or keyword positions.**

---

## How to Supply Real Search Console Data (CSV Export)

Whenever you want articles or optimizations driven by your live impressions, export data directly from **Google Search Console** into this directory (`.seo/data/gsc/`):

1. Open **Google Search Console** -> Select `https://technaviatechnology.com` (`Search results` under Performance).
2. Choose your date range (recommended: **Last 3 months** for active momentum, plus optionally **Last 16 months** or **Compare** export).
3. Click **Export** -> **Download CSV** (or Google Sheets -> CSV), extract the zip if zipped, and save the CSV files into `.seo/data/gsc/`:
   - Recommended filenames:
     - `.seo/data/gsc/queries.csv` (`Queries` tab: Query, Clicks, Impressions, CTR, Position)
     - `.seo/data/gsc/pages.csv` (`Pages` tab: Top pages, Clicks, Impressions, CTR, Position)
     - Optional: `.seo/data/gsc/queries-compare.csv` for period-over-period decay/gain analysis.

*Note: Check `.gitignore` before committing private business exports if you prefer keeping raw CSVs local only.*

---

## How Technavia Article Studio Parses GSC CSVs

Our local pure-Python parser (`.agents/seo-skills-tools/seo_tools/gsc.py`) accepts standard Search Console exports in 14+ locales and extracts:

- `Query`
- `Landing Page` (`Page` / `Top pages`)
- `Clicks`
- `Impressions`
- `CTR`
- `Average Position` (`Position`)
- Date range / country / device (when included in export)

Run directly from workspace root:

```bash
python .agents/seo-skills-tools/seo.py gsc .seo/data/gsc/queries.csv --json
python .agents/seo-skills-tools/seo.py gsc .seo/data/gsc/queries.csv --compare .seo/data/gsc/queries-previous.csv --json
```

---

## Query Clustering & Editorial Decision Matrix

When GSC CSVs are analyzed during [`technavia-article-studio`](../../.agents/skills/technavia-article-studio/SKILL.md), queries are clustered by search intent and triaged against existing site URLs (`/`, `/services/*`, `/pricing`, `/results/*`, `/blogs/*`, `/faq`) into four explicit decisions:

| Opportunity Signal | Check Against Existing Pages | Action |
|---|---|---|
| High impressions + low CTR on an existing ranked URL | Page title/meta or above-the-fold framing underperforms | **UPDATE** (`/meta-writer`, `/page-optimiser`, or `/blog-rewrite`) |
| Positions `~6–20` on an existing guide missing subtopics or clear answers | Page lacks answer-first H2s, comparison tables, or internal links | **UPDATE** Existing article/service page |
| Uncovered query cluster with clear commercial fit to SEO / AEO / GEO / Web Dev / AI Automation | No dedicated page or guide currently targets that intent | **CREATE** New article draft (`/blogs/drafts/<slug>`) |
| Two existing pages or articles split impressions on the same query intent | Position history / URL overlap (`cannibalisation-audit`) | **MERGE** Consolidate into stronger canonical target |
| Branded noise, unrelated niche, or thin micro-variant of an existing section | Adding a page creates cannibalization or irrelevant traffic | **SKIP** Record discard reason |
