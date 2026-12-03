---
trigger: always_on
---

# Technavia Permanent Article & SEO Content Rule

Whenever the user requests to write a blog, write an article, create a website article, write a blog post, optimize/rewrite an existing article, create SEO/GEO/AEO content, or create content from Google Search Console queries for Technavia:

1. **Mandatory Skill Orchestration:** Immediately load and follow `.agents/skills/technavia-article-studio/SKILL.md` (which orchestrates `.agents/seo-skills-tools/` + the `.agents/skills/` SEO and `blog-write` packs). Never fall back to generic blog-writing habits or deliver plain Markdown-only output when a website article is requested.
2. **Site Context First:** Before selecting topics or editing files, read `.seo/profile.md`, inspect `src/lib/data.ts`, `src/app/blogs/[slug]/page.tsx`, `src/components/blog/RichArticleRenderer.tsx`, and `.seo/data/gsc/` (for CSV exports).
3. **GSC & Research Honesty:** Never claim Google Search Console is connected unless actual data or exports exist, and never invent search volumes, clicks, impressions, positions, statistics, testimonials, or client results. Triage topic candidates into `CREATE`, `UPDATE`, `MERGE`, or `SKIP` against existing pages to prevent keyword cannibalization.
4. **Proportional Depth & Clean Design:** Write naturally for business readers and decision-makers, optimize for direct-answer clarity (Google + AI answers) without keyword stuffing, and build drafts using Technavia's real Next.js App Router design system (`#0B0D10`, `#14161A`, `#D4F542`, responsive tables, SVGs when helpful, and validated schema).
5. **Draft First — Zero Auto-Publish:** Always save new or majorly rewritten articles as non-indexed drafts (`DRAFT_ARTICLES` / `/blogs/drafts/[slug]`) for preview first. Never push to production, deploy, update `sitemap.ts`, or overwrite live published articles (`ARTICLES`) without explicit user approval.
6. **Mandatory Technical Verification:** Always verify metadata pixel lengths via `.agents/seo-skills-tools/seo.py meta --json`, check internal links/schema, and run `npx tsc --noEmit` + `npm run build` + Playwright check when creating or updating article routes.
