# Third-Party Notices & Attributions

Technavia Technology's permanent AI SEO & editorial workflow incorporates adapted open-source Agent Skills and pure-Python SEO utilities from the repositories listed below. Original licenses and copyright notices are retained in the corresponding `.agents/` folders.

---

## 1. DarynaRodriguez/seo-skills

- **Source Repository:** https://github.com/DarynaRodriguez/seo-skills
- **Author / Copyright:** Copyright (c) 2026 Daryna Rodriguez
- **License:** MIT License (retained at `.agents/seo-skills-tools/LICENSE` and in each installed SEO skill directory)
- **Components Installed & Adapted:**
  - Execution Layer & Evidence Docs: `.agents/seo-skills-tools/` (`seo.py`, `seo_tools/`, `PRINCIPLES.md`, `docs/`, `profiles/`, `agents/`)
  - Skills in `.agents/skills/`: `seo-profile-setup`, `site-inventory`, `keyword-discovery`, `keyword-prioritisation`, `keyword-page-mapping`, `serp-analysis`, `competitor-gap`, `content-brief`, `heading-architect`, `meta-writer`, `page-optimiser`, `snippet-targeting`, `internal-linking`, `schema-builder`, `geo-rewrite`, `ai-visibility-audit`, `citation-gap`, `ai-crawler-access`, `cannibalisation-audit`, `content-decay`.
- **Adaptations for Technavia Workspace:** Installed selectively into Antigravity's native `.agents/skills/` + `.agents/seo-skills-tools/` paths and adapted tool invocations (`python .agents/seo-skills-tools/seo.py`) to run directly from the Next.js repository root.

---

## 2. NVlabs/Skill2Env (`SkillHub/skills/blog*`) & Infrasity-Labs/dev-gtm-claude-skills

- **Source Packaging Repository:** https://github.com/NVlabs/Skill2Env (`SkillHub/skills/`) — Apache License 2.0
  - **Repository Copyright:** Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES (Skill2Env packaging & license index; Docker benchmark generator excluded)
- **Underlying Blog Skill Authors:** https://github.com/Infrasity-Labs/dev-gtm-claude-skills (`SkillHub/skillhub_source_licenses.csv`)
- **License:** MIT License — Copyright (c) 2026 Infrasity (retained at `.agents/skills/blog/LICENSE` and each installed `blog*` skill directory)
- **Components Installed & Adapted:**
  - Parent Skill, References & Templates: `.agents/skills/blog/` (`SKILL.md`, 21 `references/*.md` files, 12 `templates/*.md` files)
  - Dependent Blog Skills in `.agents/skills/`: `blog-write`, `blog-brief`, `blog-outline`, `blog-rewrite`, `blog-chart`, `blog-analyze`, `blog-schema`, `blog-cluster`.
- **Adaptations for Technavia Workspace:** Excluded unrelated Skill2Env tasks and Docker infrastructure; re-pointed relative paths to `.agents/skills/blog/...`; mapped non-existent Skill2Env external helper references (`scripts/blog_preflight.py`, `nanobanana-mcp`) cleanly to Technavia's Next.js verification workflow, `.agents/seo-skills-tools/seo.py`, and evidence-only editorial standards.
