# Technavia Content & SEO Publishing Checklist

Use this verification gate before promoting any article from `DRAFT_ARTICLES` (`/blogs/drafts/<slug>`) into live `ARTICLES` (`/blogs/<slug>`) or pushing changes to production (`main` branch).

## 1. Editorial & Research Integrity
- [ ] Primary keyword maps to ONE unique search intent in `.seo/keyword-page-mapping.md` (zero cannibalization with existing pages).
- [ ] Lead opening answers the main question directly in 40–65 words without fluff or AI cliché openers.
- [ ] Every external statistic, software price, or crawler claim cites a real primary/credible source with `retrievedDate`.
- [ ] Zero fabricated rankings guarantees (`#1` Google, fixed ChatGPT citations) or unverified client claims.

## 2. Metadata & Pixel Hygiene
- [ ] Run `python .agents/seo-skills-tools/seo.py meta --title "<title>" --description "<excerpt>" --json` and verify `truncates: false` (`title <= 580px`, `description <= 920px`).
- [ ] `publishedIso` and `updatedIso` use valid `YYYY-MM-DD` ISO dates.
- [ ] Unique H1 and logical H2 -> H3 outline.

## 3. Internal Linking & Conversion Flow
- [ ] Links naturally to peer guides (`/blogs/*`), supporting pages (`/tools`, `/faq`, `/case-studies`), and commercial pages (`/services/seo`, `/pricing`, `/book`) with descriptive anchor text.
- [ ] No links to unpublished `/blogs/drafts/*` remain in live content.

## 4. Technical Build & Publish Gate (Requires Explicit Owner Approval)
- [ ] Move approved item from `SEO_CLUSTER_DRAFTS` / `DRAFT_ARTICLES` to `ARTICLES` in `src/lib/data.ts` (change `status` to `"published"`).
- [ ] Run `npx tsc --noEmit` and `npm run build` (`0` errors; verify new `/blogs/<slug>` path in `.next/server/app/sitemap.xml.body`).
- [ ] Update `public/llms.txt` and `public/llms-full.txt` if the article represents a core cluster guide.
- [ ] Verify rendered desktop (`1440×900`) and mobile (`390×844`) views (`0` overflow, `0` console errors, valid JSON-LD via `seo.py schema`).
- [ ] Only after explicit owner approval: commit to **`main`** and deploy (`git push origin main`).
