import type { ArticleItem } from "@/lib/data";

/**
 * Draft Batch 1 (C1-C3): Core SEO Pillar, Website Traffic Growth, and Google Business Profile SEO.
 * Staged exclusively in DRAFT_ARTICLES (/blogs/drafts/[slug], noindex) until user approves publishing.
 */
export const NEW_SEO_DRAFT_ARTICLES_BATCH_1: ArticleItem[] = [
  // =========================================================================
  // C1. HOW TO DO SEO (Keywords: How to do SEO, how to do seo for website step-by-step)
  // =========================================================================
  {
    slug: "how-to-do-seo",
    status: "published",
    type: "Pillar Guide",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 15, 2026",
    publishedIso: "2026-12-15",
    updatedIso: "2026-12-15",
    readTime: "9 min read",
    title: "How to Do SEO for a Website Step-by-Step",
    seoTitle: "How to Do SEO Step-by-Step for Websites (2026) | Technavia",
    subtitle:
      "A clear, five-phase blueprint from indexing and search intent to on-page clarity, authority links, and real measurement—without guesswork or bloat.",
    excerpt:
      "Learn how to do SEO step-by-step from technical indexing and keyword intent to on-page optimization, backlinks, and AI search readiness.",
    seoDescription:
      "Learn how to do SEO step-by-step from technical indexing and keyword intent to on-page optimization, backlinks, and AI search readiness.",
    coverImage: "/images/blog/how-to-do-seo-cover.webp",
    coverImageAlt:
      "Layered dark architectural web structure illuminated by chartreuse lime and sky-blue search crawl pathways representing step-by-step website SEO",
    tags: [
      "How to Do SEO",
      "SEO Step-by-Step",
      "Technical SEO",
      "Search Intent",
      "On-Page SEO",
      "AI Visibility",
    ],
    author: {
      name: "Technavia Technology",
      role: "Search & Web Architecture",
    },
    keyTakeaways: [
      "**Start with access, not keywords:** Make sure Google can crawl, render, and index your pages inside Google Search Console before rewriting headlines.",
      "**Match one search intent per page:** Group closely related buyer or reader questions onto a single helpful URL instead of publishing duplicate posts.",
      "**Structure pages for humans and AI together:** Clear H1–H3 headings, direct opening answers, descriptive internal links, and matching JSON-LD schema serve both Google Search and AI answer tools.",
      "**Verify progress with data, not gut feel:** Watch Search Console impressions, click-through rate (CTR), and qualified enquiries rather than chasing outdated keyword density rules.",
    ],
    content: [],
    sections: [
      {
        id: "what-seo-actually-does",
        heading: "How Search Engines and AI Answers Discover Your Website",
        paragraphs: [
          "Doing SEO comes down to making your website easy for search crawlers and AI systems to access, understand, and trust—then matching each page to one clear customer question or buying need. You do not need secret tricks or bloated software dashboards to get started.",
          "Every major search surface—whether standard Google listings, Google AI Overviews, ChatGPT web search, or Perplexity—moves through four connected stages before sending a single visitor to your site. Understanding those stages prevents you from fixing Step 3 when Step 1 is still broken.",
        ],
        chartSvg: {
          title: "Diagram · The 4-Stage Search & AI Discovery Pipeline",
          caption:
            "How websites move from hidden code to visible Google rankings and AI citations without special hacks.",
          source: "Google Search Central Search Essentials & Technavia Web Architecture",
          svgMarkup: `<svg viewBox="0 0 720 215" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Four-stage search discovery pipeline: Crawl, Index, Rank and Intent Match, and Cite or Click">
  <title>The 4-Stage Search and AI Discovery Pipeline</title>
  <desc>Sequential diagram showing Stage 1 Crawlability, Stage 2 Indexing, Stage 3 Intent &amp; Authority Ranking, and Stage 4 SERP Clicks and AI Citations.</desc>
  <defs>
    <marker id="arrowLime" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#D4F542" />
    </marker>
  </defs>
  <rect x="12" y="28" width="150" height="132" rx="14" fill="#0B0D10" stroke="#D4F542" stroke-opacity="0.55" stroke-width="1.5" />
  <text x="26" y="54" font-size="11" font-weight="700" fill="#D4F542" letter-spacing="0.08em">01 · CRAWL</text>
  <text x="26" y="78" font-size="14" font-weight="700" fill="#F8F8F5">Bot Access</text>
  <text x="26" y="100" font-size="11.5" fill="currentColor" opacity="0.72">robots.txt open,</text>
  <text x="26" y="116" font-size="11.5" fill="currentColor" opacity="0.72">clean internal links,</text>
  <text x="26" y="132" font-size="11.5" fill="currentColor" opacity="0.72">fast server HTML</text>

  <line x1="166" y1="94" x2="190" y2="94" stroke="#D4F542" stroke-width="2" marker-end="url(#arrowLime)" />

  <rect x="196" y="28" width="150" height="132" rx="14" fill="#0B0D10" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1.5" />
  <text x="210" y="54" font-size="11" font-weight="700" fill="#38BDF8" letter-spacing="0.08em">02 · INDEX</text>
  <text x="210" y="78" font-size="14" font-weight="700" fill="#F8F8F5">Meaning Stored</text>
  <text x="210" y="100" font-size="11.5" fill="currentColor" opacity="0.72">Canonical URL clear,</text>
  <text x="210" y="116" font-size="11.5" fill="currentColor" opacity="0.72">no accidental noindex,</text>
  <text x="210" y="132" font-size="11.5" fill="currentColor" opacity="0.72">valid XML sitemap</text>

  <line x1="350" y1="94" x2="374" y2="94" stroke="#D4F542" stroke-width="2" marker-end="url(#arrowLime)" />

  <rect x="380" y="28" width="150" height="132" rx="14" fill="#0B0D10" stroke="#A78BFA" stroke-opacity="0.55" stroke-width="1.5" />
  <text x="394" y="54" font-size="11" font-weight="700" fill="#A78BFA" letter-spacing="0.08em">03 · EVALUATE</text>
  <text x="394" y="78" font-size="14" font-weight="700" fill="#F8F8F5">Intent &amp; Trust</text>
  <text x="394" y="100" font-size="11.5" fill="currentColor" opacity="0.72">Helpful depth,</text>
  <text x="394" y="116" font-size="11.5" fill="currentColor" opacity="0.72">credible backlinks,</text>
  <text x="394" y="132" font-size="11.5" fill="currentColor" opacity="0.72">clear brand entity</text>

  <line x1="534" y1="94" x2="558" y2="94" stroke="#D4F542" stroke-width="2" marker-end="url(#arrowLime)" />

  <rect x="564" y="28" width="144" height="132" rx="14" fill="#14161A" stroke="#D4F542" stroke-width="2" />
  <text x="578" y="54" font-size="11" font-weight="700" fill="#D4F542" letter-spacing="0.08em">04 · SURFACE</text>
  <text x="578" y="78" font-size="14" font-weight="700" fill="#F8F8F5">Clicks &amp; Citations</text>
  <text x="578" y="100" font-size="11.5" fill="currentColor" opacity="0.72">Google blue links,</text>
  <text x="578" y="116" font-size="11.5" fill="currentColor" opacity="0.72">Maps &amp; Overviews,</text>
  <text x="578" y="132" font-size="11.5" fill="currentColor" opacity="0.72">AI shortlist answers</text>

  <text x="360" y="195" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.55">If Stage 01 or 02 blocks bots, Stage 03 and Stage 04 cannot happen regardless of how well you write.</text>
</svg>`,
        },
        callout: {
          tone: "info",
          title: "Traditional SEO and AI Search Share the Same Foundation",
          body: "As Google Search Central notes in its guidance on AI features, no special meta tag or secret markup buys entry into AI Overviews. Clean crawlable HTML, helpful answers, and reputable corroboration power both Google Search and AI tools—explored further in our comparison of [SEO vs AI Visibility](/blogs/seo-vs-ai-visibility).",
        },
      },
      {
        id: "phase-1-technical-readiness",
        heading: "Phase 1: Make Your Website Crawlable, Fast & Indexed",
        paragraphs: [
          "Before writing new blog posts or researching keywords, confirm your existing site lets search crawlers read and store your important pages cleanly. Fixing technical blockers takes hours, whereas wondering why great content sits on page 6 wastes months.",
        ],
        steps: [
          {
            step: "STEP 01",
            title: "Verify Google Search Console",
            detail:
              "Connect your root domain property in Google Search Console, submit your **sitemap.xml**, and inspect your Page Indexing report to spot blocked or ignored URLs.",
          },
          {
            step: "STEP 02",
            title: "Check robots.txt & Canonical Tags",
            detail:
              "Ensure your **robots.txt** only blocks private or admin folders and that every public page carries a self-referencing **canonical URL** pointing to one clean HTTPS version.",
          },
          {
            step: "STEP 03",
            title: "Audit Mobile Speed & Rendering",
            detail:
              "Verify key copy loads inside initial server HTML (not trapped behind slow client-side spinners) and test mobile **LCP, INP, and CLS** via our [Core Web Vitals guide](/blogs/core-web-vitals-100-guide).",
          },
          {
            step: "STEP 04",
            title: "Clean Broken Links & Redirect Loops",
            detail:
              "Repair internal links pointing to **404 Not Found** pages and replace 301 redirect chains so link authority flows directly to live pages.",
          },
        ],
      },
      {
        id: "phase-2-keyword-intent",
        heading: "Phase 2: Research Keywords Around Buyer Search Intent",
        paragraphs: [
          "Good keyword research does not mean grabbing the word with the highest monthly search count. It means matching **what the searcher actually wants to do right now** with the right page format on your site.",
          "Start free right inside Google itself: type your core service or topic, read the live top 5 ranking pages, study the **People Also Ask** questions, and look through Google's autocomplete suggestions. If the top results are comparison blogs, a product sales page will struggle to rank there—and vice versa.",
        ],
        table: {
          caption: "Mapping the 4 Core Search Intents to the Right Website Page",
          headers: ["Search Intent", "Example Query Style", "Best Page Type to Build", "Common Mistake to Avoid"],
          rows: [
            [
              "Informational",
              "\"how to clean leather boots\" / \"what is entity seo\"",
              "Plain-English tutorial, checklist, or educational guide",
              "Forcing an aggressive sales brochure onto an informational query",
            ],
            [
              "Commercial",
              "\"best shopify agencies\" / \"seo pricing comparison\"",
              "Comparison page, case study hub, or transparent pricing table",
              "Hiding real scope trade-offs behind vague \"Call for quote\" copy",
            ],
            [
              "Transactional",
              "\"ecommerce seo agency\" / \"buy ceramic sunscreen serum\"",
              "Focused service page, collection hub, or product page",
              "Splitting 3 similar product variants across identical weak pages",
            ],
            [
              "Local",
              "\"seo company in surat\" / \"dental clinic near vesu\"",
              "Location landing page + verified Google Business Profile",
              "Keyword-stuffing footer cities instead of proving real local presence",
            ],
          ],
        },
      },
      {
        id: "phase-3-on-page-structure",
        heading: "Phase 3: On-Page SEO & Clear Page Anatomy",
        paragraphs: [
          "On-page SEO organizes each page so both a scanning visitor on a phone and an automated parser immediately see what the topic is, why you are qualified to cover it, and where to go next.",
          "When we optimize service and content pages, we treat every visual element on the screen—from the browser tab title down to internal anchor links—as part of one coherent outline. The diagram below shows the exact on-page checklist to apply to every important page you publish.",
        ],
        chartSvg: {
          title: "Diagram · On-Page SEO Anatomy Inside One Page",
          caption:
            "Every key signal a search crawler and AI reader checks on a well-structured webpage.",
          source: "Google Search Central Title, Heading & Structured Data Guidelines",
          svgMarkup: `<svg viewBox="0 0 720 330" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="On-page SEO webpage anatomy showing Title tag pixel limit, clean URL slug, single H1, answer-first intro, descriptive H2 and H3 tree, internal links, and JSON-LD schema">
  <title>On-Page SEO Page Anatomy</title>
  <desc>Visual browser wireframe showing optimal SEO placement for Title tag, Meta description, URL slug, H1, opening direct answer, H2 and H3 subheadings, image alt text, descriptive links, and JSON-LD structured data.</desc>
  <rect x="20" y="16" width="680" height="296" rx="16" fill="#0B0D10" stroke="currentColor" stroke-opacity="0.18" stroke-width="1.5" />
  <rect x="20" y="16" width="680" height="36" rx="16" fill="#14161A" />
  <circle cx="44" cy="34" r="5" fill="#F87171" opacity="0.7" />
  <circle cx="62" cy="34" r="5" fill="#FBBF24" opacity="0.7" />
  <circle cx="80" cy="34" r="5" fill="#4ADE80" opacity="0.7" />
  <rect x="108" y="24" width="440" height="20" rx="6" fill="#0B0D10" stroke="#D4F542" stroke-opacity="0.35" />
  <text x="120" y="38" font-size="10.5" fill="#D4F542">https://yourdomain.com/descriptive-keyword-slug</text>

  <rect x="44" y="70" width="420" height="58" rx="10" fill="#14161A" stroke="#38BDF8" stroke-opacity="0.45" />
  <text x="58" y="89" font-size="10.5" font-weight="700" fill="#38BDF8">HTML &lt;HEAD&gt; SERP SNIPPET</text>
  <text x="58" y="106" font-size="11.5" fill="#F8F8F5">Title ≤ 580px (front-load intent) · Meta Description ≤ 920px (clear benefit)</text>
  <text x="58" y="121" font-size="10" fill="currentColor" opacity="0.6">Never duplicate titles across multiple URLs</text>

  <rect x="44" y="140" width="420" height="72" rx="10" fill="#14161A" stroke="#D4F542" stroke-opacity="0.55" />
  <text x="58" y="160" font-size="10.5" font-weight="700" fill="#D4F542">SINGLE H1 + 40–60 WORD ANSWER-FIRST INTRO</text>
  <text x="58" y="180" font-size="11.5" fill="#F8F8F5">One clear H1 aligned with page intent, followed immediately by a</text>
  <text x="58" y="196" font-size="11.5" fill="#F8F8F5">direct summary paragraph before expanding into details.</text>

  <rect x="44" y="224" width="420" height="72" rx="10" fill="#14161A" stroke="currentColor" stroke-opacity="0.2" />
  <text x="58" y="244" font-size="10.5" font-weight="700" fill="#A78BFA">LOGICAL H2 → H3 TREE + TABLES + DESCRIPTIVE LINKS</text>
  <text x="58" y="264" font-size="11.5" fill="currentColor" opacity="0.85">Answer distinct questions cleanly; optimize image alt descriptions;</text>
  <text x="58" y="280" font-size="11.5" fill="currentColor" opacity="0.85">link naturally to peer guides &amp; relevant service pages (no "click here").</text>

  <rect x="482" y="70" width="198" height="226" rx="12" fill="#14161A" stroke="#22C55E" stroke-opacity="0.45" />
  <text x="498" y="94" font-size="10.5" font-weight="700" fill="#22C55E">ENTITY &amp; TRUST LAYER</text>
  <text x="498" y="118" font-size="11.5" font-weight="600" fill="#F8F8F5">1. Real Proof &amp; Dates</text>
  <text x="498" y="134" font-size="10.5" fill="currentColor" opacity="0.7">Published &amp; updated dates,</text>
  <text x="498" y="148" font-size="10.5" fill="currentColor" opacity="0.7">real examples &amp; citations.</text>

  <text x="498" y="176" font-size="11.5" font-weight="600" fill="#F8F8F5">2. JSON-LD Schema</text>
  <text x="498" y="192" font-size="10.5" fill="currentColor" opacity="0.7">Organization, Article, Product,</text>
  <text x="498" y="206" font-size="10.5" fill="currentColor" opacity="0.7">BreadcrumbList matched to copy.</text>

  <text x="498" y="234" font-size="11.5" font-weight="600" fill="#F8F8F5">3. Internal Context</text>
  <text x="498" y="250" font-size="10.5" fill="currentColor" opacity="0.7">Every important page</text>
  <text x="498" y="264" font-size="10.5" fill="currentColor" opacity="0.7">connected to hub &amp; buyer flow.</text>
</svg>`,
        },
        subheadings: [
          {
            heading: "Write for readability first, then tune titles cleanly",
            paragraphs: [
              "Keep paragraphs short—two to four sentences each. Use descriptive headings that tell busy readers what question each section resolves, compress images to crisp **WebP** files with plain descriptive **alt** text, and make sure buttons and tables stay readable on mobile screens.",
              "If your internal team struggles to balance website engineering changes alongside ongoing content execution, review how our combined [Search Growth Partnership](/services/seo) integrates technical cleanups, on-page structure, and conversion improvements cleanly inside one scope.",
            ],
          },
        ],
      },
      {
        id: "phase-4-5-authority-measurement",
        heading: "Phases 4 & 5: Build Authority, Measure Real Growth & Skip SEO Myths",
        paragraphs: [
          "Once technical health and clear on-page pages exist, off-page signals help Google and AI engines trust that your site deserves prominence over dozens of similar-looking competitors. Start locally with consistent profiles covered in our [Google Business Profile SEO guide](/blogs/google-business-profile-seo-guide), earn genuine mentions through [step-by-step off-page SEO](/blogs/how-to-do-off-page-seo), and connect every new article to your commercial pages through clean internal links.",
          "Below is what consistent engineering + search execution looked like for **TGmedia**, starting from zero search footprint in **June 2026**—moving to **1,300+ ranking keywords (39 in the Top 3)** and **13,400+ monthly visits** alongside clean Next.js performance. *(Full client details and live mirror notes are documented in our [TGmedia SEO case study](/results/tg-media-seo).)*",
        ],
        comparisonImages: {
          caption:
            "Real Ahrefs growth trajectory on TGmedia from June 2026 baseline (zero domain rating & traffic) after combining technical web engineering with structured SEO & off-page authority.",
          before: {
            src: "/images/case-studies/tgmedia-ahrefs-before.webp",
            alt: "TGmedia Ahrefs Site Explorer baseline showing DR 0, zero keywords, and zero organic traffic in June 2026",
            label: "JUNE 2026 BASELINE",
            metrics: "DR 0 · 0 Keywords · 0 Visits",
          },
          after: {
            src: "/images/case-studies/tgmedia-ahrefs-after.webp",
            alt: "TGmedia Ahrefs Site Explorer growth showing DR 29, 1.3K ranking keywords, 39 Top 3 positions, and 13.4K monthly visits",
            label: "VERIFIED GROWTH MILESTONE",
            metrics: "DR 29 · 1.3K KWs · 13.4K Visits",
          },
        },
        table: {
          caption: "What Still Matters vs. Outdated SEO Tactics You Can Safely Ignore",
          headers: ["Factor / Practice", "Status Today", "Why (Practical Guidance)"],
          rows: [
            [
              "Meta keywords tag",
              "Ignored",
              "Google confirmed years ago it does not use the meta keywords tag for rankings.",
            ],
            [
              "Fixed keyword repetition %",
              "Avoid",
              "Repeating an awkward exact phrase 15 times hurts readability and triggers spam signals.",
            ],
            [
              "Fake date-swapping without edits",
              "Ineffective",
              "Changing timestamps without materially refreshing facts damages credibility.",
            ],
            [
              "Helpful depth + clear structure + fast HTML",
              "Essential",
              "Satisfies human intent quickly, helps AI summarize cleanly, and earns lasting links.",
            ],
          ],
        },
      },
      {
        id: "execution-audit-bridge",
        heading: "Putting Your 30-Day SEO Workflow Together",
        paragraphs: [
          "You do not need to overhaul an entire website in one weekend. Pick your highest-margin service or product pages, verify indexing inside Google Search Console, align each page with one clear intent, and track impressions every 30 days. For next steps, explore our [prioritized guide to increasing website traffic](/blogs/how-to-increase-website-traffic) or run through our [SEO and AI Visibility Strategy Checklist](/blogs/seo-and-ai-visibility-strategy-checklist).",
          "If you want our team in Surat to review your current website architecture, Search Console footprint, and clearest ranking opportunities before committing budget, [request an SEO diagnostic audit](/book?type=audit) or compare monthly plans starting at **₹25,000/month** on our [Pricing page](/pricing).",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does SEO take to show measurable results?",
        answer:
          "Google Search Central notes that technical fixes like unblocking a page can reflect in hours or days, while competitive keyword rankings typically take weeks to several months depending on site history, competition, and execution consistency.",
      },
      {
        question: "Can I do basic SEO myself or when should a business hire help?",
        answer:
          "Business owners can handle initial setup—verifying Google Search Console, fixing broken titles, optimizing Google Business Profile, and writing clear service descriptions—themselves. Hiring an experienced SEO and web partner makes sense when technical architecture, speed, competitive category copy, or ongoing authority growth stalls internal bandwidth.",
      },
      {
        question: "Does traditional SEO still help visibility inside ChatGPT and Perplexity?",
        answer:
          "Yes. Answer engines rely heavily on crawlable server HTML, indexed web sources, clear brand entity facts, and external corroboration. Sound technical and content SEO forms the prerequisite layer for AI retrieval.",
      },
      {
        question: "Why should a site target only one primary search intent per URL?",
        answer:
          "Publishing multiple pages chasing the exact same question forces Google to choose between them (keyword cannibalization), splitting authority links and user engagement signals instead of strengthening one definitive page.",
      },
    ],
    sources: [
      {
        title: "Search Engine Optimization (SEO) Starter Guide",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Creating Helpful, Reliable, People-First Content",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        retrievedDate: "2026-12-15",
      },
      {
        title: "AI Features and Your Website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        retrievedDate: "2026-12-15",
      },
      {
        title: "10 SEO Best Practices for Google and AI Search",
        publisher: "Semrush",
        url: "https://www.semrush.com/blog/seo-best-practices/",
        retrievedDate: "2026-12-15",
      },
    ],
  },

  // =========================================================================
  // C2. HOW TO INCREASE WEBSITE TRAFFIC
  // Consolidates 6 keywords: how to bring/increase/get/more organic traffic
  // =========================================================================
  {
    slug: "how-to-increase-website-traffic",
    status: "published",
    type: "Growth Guide",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 15, 2026",
    publishedIso: "2026-12-15",
    updatedIso: "2026-12-15",
    readTime: "8 min read",
    title: "How to Increase Website Traffic: 12 Prioritized Strategies",
    seoTitle: "How to Increase Website Traffic: 12 Proven Ways | Technavia",
    subtitle:
      "Stop chasing 30 random growth hacks—focus first on quick-win organic search fixes, commercial pages, and repeatable distribution channels that compound.",
    excerpt:
      "Practical ways to bring more organic and referral traffic to your website using quick-win SEO updates, intent landing pages, video, and internal links.",
    seoDescription:
      "Practical ways to bring more organic and referral traffic to your website using quick-win SEO updates, intent landing pages, video, and internal links.",
    coverImage: "/images/blog/increase-traffic-cover.webp",
    coverImageAlt:
      "Minimalist obsidian architectural glass prisms converging lime and cyan luminescence trajectories illustrating compounding website traffic growth",
    tags: [
      "Increase Website Traffic",
      "Get Organic Traffic",
      "Traffic Strategy",
      "Quick-Win SEO",
      "Content Distribution",
    ],
    author: {
      name: "Technavia Technology",
      role: "Organic Growth Strategy",
    },
    keyTakeaways: [
      "**Fastest traffic gains sit on Page 2:** Updating declining posts and rewriting low-CTR titles in Google Search Console often lifts traffic faster than publishing from scratch.",
      "**Separate quick wins from compounding channels:** Balance 14-day optimization wins with long-term organic service pages, internal links, and owned distribution.",
      "**Fix conversion friction alongside traffic growth:** Bringing more visitors onto a slow website with unclear calls-to-action wastes marketing effort.",
    ],
    content: [],
    sections: [
      {
        id: "prioritize-by-time-and-impact",
        heading: "Why Websites Struggle to Get Traffic (And How to Prioritize)",
        paragraphs: [
          "Launching a clean website never brings visitors on its own. Most sites stall because teams either chase fleeting social trends with short lifespans or publish fresh blog articles while ignoring obvious bottlenecks on their existing pages.",
          "The most reliable way to increase website traffic—especially **organic traffic**—is sequencing your effort across three horizons: quick wins on pages already close to ranking, structural search growth around buyer demand, and multi-channel content distribution that keeps visitors coming back.",
        ],
        chartSvg: {
          title: "Diagram · Effort vs. Speed Matrix for Website Traffic",
          caption:
            "Start with high-speed organic wins before committing heavy budgets to slower authority plays.",
          source: "Technavia Organic Growth Framework",
          svgMarkup: `<svg viewBox="0 0 720 270" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="2x2 matrix comparing website traffic strategies by time to impact and long-term compounding power">
  <title>Time vs Compounding Impact Matrix for Website Traffic</title>
  <desc>Four-quadrant graphic plotting 12 traffic levers from fast 2-week optimization wins (top left) to long-term organic moats (top right).</desc>
  <line x1="70" y1="22" x2="70" y2="230" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5" />
  <line x1="70" y1="230" x2="685" y2="230" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.5" />

  <text x="26" y="130" transform="rotate(-90 26 130)" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor" opacity="0.65">COMPOUNDING IMPACT ↑</text>
  <text x="380" y="255" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor" opacity="0.65">TIME &amp; CONSISTENCY REQUIRED →</text>

  <rect x="86" y="26" width="286" height="94" rx="12" fill="#D4F542" fill-opacity="0.1" stroke="#D4F542" stroke-opacity="0.55" />
  <text x="102" y="48" font-size="11" font-weight="700" fill="#D4F542">DO FIRST · FAST ORGANIC WINS (2–6 WEEKS)</text>
  <text x="102" y="70" font-size="11.5" fill="#F8F8F5">• Refresh outdated pages losing rankings</text>
  <text x="102" y="88" font-size="11.5" fill="#F8F8F5">• Upgrade low-CTR titles in positions 4–15</text>
  <text x="102" y="106" font-size="11.5" fill="#F8F8F5">• Boost money pages with internal links</text>

  <rect x="386" y="26" width="290" height="94" rx="12" fill="#38BDF8" fill-opacity="0.1" stroke="#38BDF8" stroke-opacity="0.55" />
  <text x="402" y="48" font-size="11" font-weight="700" fill="#38BDF8">BUILD STEADILY · COMPOUNDING MOATS (2–6 MO)</text>
  <text x="402" y="70" font-size="11.5" fill="#F8F8F5">• Dedicated commercial &amp; category pages</text>
  <text x="402" y="88" font-size="11.5" fill="#F8F8F5">• Long-tail buyer guides + AI answer clarity</text>
  <text x="402" y="106" font-size="11.5" fill="#F8F8F5">• Digital PR, mentions &amp; customer reviews</text>

  <rect x="86" y="130" width="286" height="88" rx="12" fill="#14161A" stroke="currentColor" stroke-opacity="0.16" />
  <text x="102" y="152" font-size="11" font-weight="700" fill="#A8B0BC">SHORT-TERM BOOSTS (REFERRAL SPIKES)</text>
  <text x="102" y="174" font-size="11.5" fill="currentColor" opacity="0.8">• Helpful answers in niche forums/communities</text>
  <text x="102" y="192" font-size="11.5" fill="currentColor" opacity="0.8">• Emailing one practical diagnostic resource</text>

  <rect x="386" y="130" width="290" height="88" rx="12" fill="#14161A" stroke="#F87171" stroke-opacity="0.35" />
  <text x="402" y="152" font-size="11" font-weight="700" fill="#F87171">AVOID · LOW RETURN / HIGH RISK</text>
  <text x="402" y="174" font-size="11.5" fill="currentColor" opacity="0.8">• Thin mass-spun blog posts with zero proof</text>
  <text x="402" y="192" font-size="11.5" fill="currentColor" opacity="0.8">• Buying automated click traffic or link blasts</text>
</svg>`,
        },
      },
      {
        id: "fast-organic-wins",
        heading: "1–4: Fast Organic Traffic Wins Using Pages You Already Have",
        paragraphs: [
          "Before writing twenty new posts, audit what is already earning Google Search impressions. Almost every established site holds hidden traffic stuck right beneath the top three results.",
        ],
        subheadings: [
          {
            heading: "1. Refresh declining articles with current facts and clearer structure",
            paragraphs: [
              "Inspect pages whose clicks dropped over the past 6–12 months in Search Console. Replace outdated examples, tighten long intros into crisp answer-first summaries, and add comparison tables so visitors stay engaged.",
            ],
          },
          {
            heading: "2. Rewrite titles for high-impression, low-CTR queries",
            paragraphs: [
              "Filter Search Console for queries sitting at **positions 4–15** with strong impressions but low click-through rates. Often a sharper, specific title matching exact user intent doubles clicks without moving rank spots—understand how impressions and CTR connect in our [SEO Visibility metric guide](/blogs/what-is-seo-visibility).",
            ],
          },
          {
            heading: "3. Redirect broken URLs that still hold external links",
            paragraphs: [
              "Old retired campaigns, changed slugs, or deleted products often leave 404 pages holding valuable links from other websites. Pointing relevant retired URLs via clean **301 redirects** to the closest active page immediately restores lost authority.",
            ],
          },
          {
            heading: "4. Pass authority internally from top pages to money pages",
            paragraphs: [
              "Identify the most-visited educational guides on your site and add natural, descriptive links pointing to your priority commercial pages—avoiding vague anchors like \"click here.\"",
            ],
          },
        ],
      },
      {
        id: "compounding-search-levers",
        heading: "5–8: Compounding Ways to Get More Organic Traffic",
        paragraphs: [
          "Once low-hanging fixes are shipped, expand the net of real customer searches your business can legitimately win across Google and AI discovery systems.",
          "**Want to pair stronger traffic growth with higher enquiry conversion?** Explore how our [Growth & Conversion package (₹35,000/month)](/pricing) combines ongoing search optimization with conversion improvements across key landing pages.",
        ],
        table: {
          caption: "Compounding Organic Search & Distribution Playbook (Levers 5–12)",
          headers: ["#", "Traffic Strategy", "Where It Helps Most", "Expected Effort & Cadence"],
          rows: [
            [
              "05",
              "Build dedicated commercial service/category pages",
              "Captures ready-to-buy searches your generic homepage misses",
              "Medium · 1–2 high-intent pages/month",
            ],
            [
              "06",
              "Target lower-competition buyer questions",
              "Wins specific long-tail searches where giant sites feel too generic",
              "Low–Medium · Ongoing editorial focus",
            ],
            [
              "07",
              "Add AI-extractable FAQs, schemas & direct answers",
              "Improves citation visibility in AI Overviews & chat platforms",
              "Low · Applied during content drafting",
            ],
            [
              "08",
              "Fix mobile Core Web Vitals & bloat",
              "Reduces bounce loss on mobile connections & speeds crawling",
              "Medium · One-time architecture pass",
            ],
            [
              "09",
              "Turn top guides into YouTube / LinkedIn videos",
              "Captures visual learners and builds branded search volume",
              "Medium · Weekly or bi-weekly clips",
            ],
            [
              "10",
              "Contribute real solutions in niche communities",
              "Earns referral visits from Reddit, Q&A threads, and buyer forums",
              "Low · 30 mins of thoughtful answers/week",
            ],
            [
              "11",
              "Offer one genuinely useful interactive asset or checklist",
              "Pulls repeat email visits and natural partner backlinks",
              "Medium · Evergreen flagship asset",
            ],
            [
              "12",
              "Publish measurable client case breakdowns",
              "Attracts high-intent prospects searching for proven execution",
              "Medium · After verified project milestones",
            ],
          ],
        },
      },
      {
        id: "non-search-flywheel",
        heading: "9–12: Multi-Channel Distribution That Feeds Back Into Search",
        paragraphs: [
          "Relying exclusively on Google leaves any business exposed to layout shifts or zero-click summaries. Turning your best written guides into LinkedIn carousels, short YouTube explanations, and concise email dispatches creates multiple doors back to your site—while driving **branded search queries** that strengthen your domain over time.",
          "If your site receives impressions across educational pages but stalls on leads, revisit our [step-by-step SEO fundamentals guide](/blogs/how-to-do-seo), read our walkthrough on [ranking across ChatGPT and Perplexity](/blogs/ranking-in-chatgpt-perplexity), or inspect how [Seravolve grew from 0 to 1,500 monthly organic visits in five months](/results/seravolve-seo).",
        ],
        chartSvg: {
          title: "Diagram · The Compounding Multi-Channel Traffic Flywheel",
          caption:
            "Every published asset feeds organic search, short video, community trust, and repeat brand searches together.",
          source: "Technavia Multi-Channel Distribution Architecture",
          svgMarkup: `<svg viewBox="0 0 720 220" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Circular flywheel diagram showing Flagship Guide feeding Short Video and LinkedIn, feeding Community Trust and Backlinks, feeding Branded Searches and SEO Authority">
  <title>The Multi-Channel Content Traffic Flywheel</title>
  <desc>Connected loop illustrating how one deep website guide powers video clips, newsletter readers, community citations, and stronger search rankings.</desc>
  <defs>
    <marker id="arrowCyan" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#38BDF8" />
    </marker>
  </defs>
  <rect x="24" y="34" width="148" height="128" rx="14" fill="#14161A" stroke="#D4F542" stroke-width="1.6" />
  <text x="38" y="60" font-size="10.5" font-weight="700" fill="#D4F542">1 · HUB GUIDE</text>
  <text x="38" y="84" font-size="13" font-weight="700" fill="#F8F8F5">Deep Resource</text>
  <text x="38" y="106" font-size="11" fill="currentColor" opacity="0.72">Direct answer +</text>
  <text x="38" y="122" font-size="11" fill="currentColor" opacity="0.72">custom diagram +</text>
  <text x="38" y="138" font-size="11" fill="currentColor" opacity="0.72">clear internal links</text>

  <line x1="176" y1="98" x2="202" y2="98" stroke="#38BDF8" stroke-width="2" marker-end="url(#arrowCyan)" />

  <rect x="208" y="34" width="148" height="128" rx="14" fill="#14161A" stroke="#38BDF8" stroke-opacity="0.65" stroke-width="1.5" />
  <text x="222" y="60" font-size="10.5" font-weight="700" fill="#38BDF8">2 · REPURPOSE</text>
  <text x="222" y="84" font-size="13" font-weight="700" fill="#F8F8F5">Social &amp; Video</text>
  <text x="222" y="106" font-size="11" fill="currentColor" opacity="0.72">2-min walkthrough clip,</text>
  <text x="222" y="122" font-size="11" fill="currentColor" opacity="0.72">LinkedIn breakdown,</text>
  <text x="222" y="138" font-size="11" fill="currentColor" opacity="0.72">focused newsletter note</text>

  <line x1="360" y1="98" x2="386" y2="98" stroke="#38BDF8" stroke-width="2" marker-end="url(#arrowCyan)" />

  <rect x="392" y="34" width="148" height="128" rx="14" fill="#14161A" stroke="#A78BFA" stroke-opacity="0.65" stroke-width="1.5" />
  <text x="406" y="60" font-size="10.5" font-weight="700" fill="#A78BFA">3 · DISCOVERY</text>
  <text x="406" y="84" font-size="13" font-weight="700" fill="#F8F8F5">Citations &amp; Proof</text>
  <text x="406" y="106" font-size="11" fill="currentColor" opacity="0.72">Forum references,</text>
  <text x="406" y="122" font-size="11" fill="currentColor" opacity="0.72">natural editorial links,</text>
  <text x="406" y="138" font-size="11" fill="currentColor" opacity="0.72">repeat visitor shares</text>

  <line x1="544" y1="98" x2="570" y2="98" stroke="#38BDF8" stroke-width="2" marker-end="url(#arrowCyan)" />

  <rect x="576" y="34" width="126" height="128" rx="14" fill="#0B0D10" stroke="#22C55E" stroke-opacity="0.75" stroke-width="1.6" />
  <text x="590" y="60" font-size="10.5" font-weight="700" fill="#22C55E">4 · LIFT</text>
  <text x="590" y="84" font-size="13" font-weight="700" fill="#F8F8F5">Brand Search</text>
  <text x="590" y="106" font-size="11" fill="currentColor" opacity="0.72">Higher domain</text>
  <text x="590" y="122" font-size="11" fill="currentColor" opacity="0.72">authority &amp; warmer</text>
  <text x="590" y="138" font-size="11" fill="currentColor" opacity="0.72">qualified leads</text>

  <path d="M638,168 L638,194 L98,194 L98,168" fill="none" stroke="#D4F542" stroke-opacity="0.45" stroke-dasharray="5 4" stroke-width="1.5" marker-end="url(#arrowCyan)" />
  <text x="368" y="188" text-anchor="middle" font-size="10.5" fill="#D4F542">Stronger brand trust accelerates rankings for your next guide</text>
</svg>`,
        },
      },
      {
        id: "tactics-to-skip",
        heading: "Traffic Shortcuts That Quietly Harm Performance",
        paragraphs: [
          "Avoid paying for automated visitor clicks, artificial traffic bots, or bulk AI-generated filler posts published without original accuracy. Bot sessions wreck engagement data inside Google Analytics 4 and Microsoft Clarity, while thin repetitive pages dilute crawl efficiency across the entire site.",
          "Ready to pinpoint which pages on your site are closest to meaningful organic growth? Book a focused review via [Technavia's diagnostic audit intake](/book?type=audit) or run through our [SEO and AI Visibility strategy checklist](/blogs/seo-and-ai-visibility-strategy-checklist).",
        ],
        callout: {
          tone: "warning",
          title: "Traffic Without Conversion Hygiene Burns Momentum",
          body: "Before scaling outreach or content production, verify on mobile that visitors clearly understand what you sell above the fold and can reach your enquiry form or booking link in one tap.",
        },
      },
    ],
    faqs: [
      {
        question: "What is the quickest free way to bring more organic traffic to a website?",
        answer:
          "Start in Google Search Console: inspect pages ranking on page 2 (positions 8–18) with steady impressions, refresh their sections with clearer answers and examples, sharpen their SEO titles to match intent, and link to them from higher-traffic pages on your site.",
      },
      {
        question: "Why does my site get Search Console impressions but very few clicks?",
        answer:
          "High impressions with low clicks usually mean your page ranks below the fold (positions 7+), your headline does not match what the searcher expects, or Google displays AI answers/rich features above organic blue links. Improving rank position and title clarity addresses both.",
      },
      {
        question: "Should a new website rely on SEO or paid ads first for traffic?",
        answer:
          "Paid search can validate messaging and bring immediate enquiries on Day 1, while technical and content SEO builds compounding non-paid traffic over time. Most growing businesses run focused commercial ads only where unit economics work while building SEO as a durable asset.",
      },
      {
        question: "Does posting daily short blogs guarantee higher website traffic?",
        answer:
          "No. Publishing dozens of thin daily articles targeting overlapping keywords causes cannibalization and lowers overall quality. One well-researched, visual, intent-matched guide outperforms ten surface-level summaries.",
      },
    ],
    sources: [
      {
        title: "Performance Report (Search Results) Help",
        publisher: "Google Search Console Help",
        url: "https://support.google.com/webmasters/answer/7576553",
        retrievedDate: "2026-12-15",
      },
      {
        title: "15 Fast & Proven Ways to Increase Organic Traffic",
        publisher: "Ahrefs Blog",
        url: "https://ahrefs.com/blog/how-to-increase-organic-traffic/",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Core Web Vitals & Page Experience Overview",
        publisher: "web.dev (Google)",
        url: "https://web.dev/articles/vitals",
        retrievedDate: "2026-12-15",
      },
    ],
  },

  // =========================================================================
  // C3. HOW TO DO SEO FOR GOOGLE MY BUSINESS PROFILE (GBP SEO)
  // =========================================================================
  {
    slug: "google-business-profile-seo-guide",
    status: "published",
    type: "Local Guide",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 15, 2026",
    publishedIso: "2026-12-15",
    updatedIso: "2026-12-15",
    readTime: "8 min read",
    title: "How to Do SEO for Google Business Profile (GMB Guide)",
    seoTitle: "Google Business Profile SEO Guide: Rank in Maps | Technavia",
    subtitle:
      "Rank higher in Google Maps and the Local 3-Pack with accurate categories, verification hygiene, customer review systems, photos, and proper GA4 UTM tracking.",
    excerpt:
      "Step-by-step Google Business Profile SEO guide covering verification, categories, services, reviews, photos, and local Map Pack tracking.",
    seoDescription:
      "Step-by-step Google Business Profile SEO guide covering verification, categories, services, reviews, photos, and local Map Pack tracking.",
    coverImage: "/images/blog/gbp-local-seo-cover.webp",
    coverImageAlt:
      "Abstract obsidian urban map topology grid with glowing chartreuse lime beacon pin and proximity search rings representing Google Business Profile local SEO",
    tags: [
      "Google Business Profile",
      "GMB SEO",
      "Local SEO",
      "Google Maps Ranking",
      "Local Pack",
      "NAP Consistency",
    ],
    author: {
      name: "Technavia Technology",
      role: "Local Search & Maps SEO",
    },
    keyTakeaways: [
      "**Note the name change:** Google My Business is now called **Google Business Profile (GBP)** and is edited directly inside Google Search and Maps—no separate legacy app required.",
      "**Choose the exact Primary Category:** Selecting the single most specific category describing your core business has the strongest influence on local relevance.",
      "**Avoid keyword stuffing your business name:** Adding extra cities or keywords that do not match real storefront signage triggers profile suspensions.",
      "**Tag your profile website link with UTM parameters:** Without `?utm_source=google&utm_medium=organic&utm_campaign=gbp`, GA4 merges Map clicks silently into generic organic traffic.",
    ],
    content: [],
    sections: [
      {
        id: "how-google-ranks-local-profiles",
        heading: "How Google Business Profile Rankings Actually Work",
        paragraphs: [
          "Customers searching locally on phones often call, request directions, or read reviews directly inside Google's Local 3-Pack without ever opening your homepage. If your **Google Business Profile (formerly Google My Business)** sits unclaimed or half-finished, those ready-to-buy calls go straight to nearby competitors.",
          "Google officially evaluates local Map Pack rankings around three factors: **Relevance** (how closely your categories, services, and website match the search), **Distance** (how close your verified location or service area is to the searcher), and **Prominence** (how well-known, reviewed, and corroborated your business is online).",
        ],
        chartSvg: {
          title: "Diagram · Google's 3 Local Ranking Signals (And What You Control)",
          caption:
            "You cannot relocate a physical office on demand, so focus execution on Relevance and Prominence inputs.",
          source: "Google Business Profile Help — Tips to Improve Local Ranking",
          svgMarkup: `<svg viewBox="0 0 720 225" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Three-pillar local ranking diagram showing Relevance, Distance, and Prominence and which levers business owners control directly">
  <title>Google Local Pack Ranking Model</title>
  <desc>Three vertical columns contrasting controllable Relevance inputs, fixed Distance proximity, and controllable Prominence inputs like reviews and local website authority.</desc>
  <rect x="18" y="20" width="220" height="175" rx="14" fill="#14161A" stroke="#D4F542" stroke-width="1.7" />
  <text x="34" y="46" font-size="11" font-weight="700" fill="#D4F542">1 · RELEVANCE (HIGH CONTROL)</text>
  <text x="34" y="68" font-size="14" font-weight="700" fill="#F8F8F5">Match User Intent</text>
  <text x="34" y="92" font-size="11.5" fill="currentColor" opacity="0.82">• Exact Primary Category</text>
  <text x="34" y="112" font-size="11.5" fill="currentColor" opacity="0.82">• Valid Secondary Categories</text>
  <text x="34" y="132" font-size="11.5" fill="currentColor" opacity="0.82">• Full Services &amp; Products list</text>
  <text x="34" y="152" font-size="11.5" fill="currentColor" opacity="0.82">• Clear GBP description +</text>
  <text x="42" y="168" font-size="11.5" fill="currentColor" opacity="0.82">matching website pages</text>

  <rect x="250" y="20" width="220" height="175" rx="14" fill="#0B0D10" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.5" />
  <text x="266" y="46" font-size="11" font-weight="700" fill="#A8B0BC">2 · DISTANCE (FIXED)</text>
  <text x="266" y="68" font-size="14" font-weight="700" fill="#F8F8F5">Searcher Proximity</text>
  <text x="266" y="92" font-size="11.5" fill="currentColor" opacity="0.72">• Physical office pin or</text>
  <text x="274" y="108" font-size="11.5" fill="currentColor" opacity="0.72">service-area boundary</text>
  <text x="266" y="132" font-size="11.5" fill="currentColor" opacity="0.72">• Searcher GPS location or</text>
  <text x="274" y="148" font-size="11.5" fill="currentColor" opacity="0.72">named city/area query</text>
  <text x="266" y="174" font-size="10.5" font-weight="600" fill="#38BDF8">Fix: Ensure accurate map pin!</text>

  <rect x="482" y="20" width="220" height="175" rx="14" fill="#14161A" stroke="#38BDF8" stroke-width="1.7" />
  <text x="498" y="46" font-size="11" font-weight="700" fill="#38BDF8">3 · PROMINENCE (HIGH CONTROL)</text>
  <text x="498" y="68" font-size="14" font-weight="700" fill="#F8F8F5">Trust &amp; Reputation</text>
  <text x="498" y="92" font-size="11.5" fill="currentColor" opacity="0.82">• Steady recent reviews + replies</text>
  <text x="498" y="112" font-size="11.5" fill="currentColor" opacity="0.82">• Real team &amp; work photography</text>
  <text x="498" y="132" font-size="11.5" fill="currentColor" opacity="0.82">• Consistent NAP citations</text>
  <text x="498" y="152" font-size="11.5" fill="currentColor" opacity="0.82">• Authority of linked website</text>
  <text x="498" y="172" font-size="11.5" fill="currentColor" opacity="0.82">&amp; LocalBusiness JSON-LD</text>
</svg>`,
        },
      },
      {
        id: "claim-verify-safely",
        heading: "Step 1: Claim, Set Up & Verify Without Triggering Suspensions",
        paragraphs: [
          "Search your exact business name on Google Maps first. Many businesses already have an auto-generated listing waiting to be claimed via the **Own this business?** link, or an older profile managed by a former agency employee (where you click **Request access** rather than creating a duplicate listing).",
          "Google increasingly relies on **live or recorded video verification** showing permanent office signage, workspace interior, business registration documents, and unlocked access to the premises. Follow official storefront vs. service-area rules strictly so automated spam filters do not suspend your listing mid-setup.",
        ],
        table: {
          caption: "Storefront vs. Service-Area Business (SAB) Rules & Suspension Risks",
          headers: ["Profile Setup Choice", "Show Address?", "Verification Proof Expects", "Common Suspension Trigger"],
          rows: [
            [
              "Physical Office / Clinic / Retail Store",
              "Yes — display street address",
              "Permanent exterior signage, open workspace, matching utility/reg documents",
              "Listing a virtual mailbox or co-working desk without permanent dedicated signage",
            ],
            [
              "Service-Area Business (Visits Client Locations)",
              "No — hide address & set service zones",
              "Branded equipment/vehicle, company documents, local billing proof",
              "Showing a home apartment address publicly as if walk-in clients visit",
            ],
            [
              "Hybrid Business (Office + Field Delivery)",
              "Yes — if staffed during listed hours",
              "Staffed reception proof + vehicle/service operational assets",
              "Padding legal Business Name with extra city keywords (e.g., 'Best Plumber Vesu')",
            ],
          ],
        },
      },
      {
        id: "categories-services-copy",
        heading: "Step 2: Optimize Categories, Business Details & Services",
        paragraphs: [
          "Once verified, work through every field directly inside the Google Search profile dashboard (simply search **my business** while signed in).",
        ],
        bullets: [
          "**Primary Category first:** Pick the single narrowest category matching your main revenue (for example, *Internet marketing service* or *Web designer* rather than a vague *Consultant*). Add 2–4 accurate secondary categories only for core services you actively deliver.",
          "**Services & Products editor:** List each distinct service individually with a short 1–2 sentence plain-English description. When prospects search specific capabilities, populated service items expand relevance.",
          "**Clean 750-character business description:** Put what you do, who you serve, and your primary city/region clearly within the opening 250 characters—avoid stuffed keyword lists or promotional all-caps.",
          "**Hours, holidays & attributes:** Set exact operating and special holiday hours, plus honest attributes (appointment required, online consultations, accessibility). Keep opening hours consistent everywhere.",
        ],
      },
      {
        id: "reviews-photos-activity",
        heading: "Step 3: Build Steady Review Velocity & Genuine Local Visuals",
        paragraphs: [
          "Customer reviews shape both search trust and click conversions. Prospects routinely filter for recent reviews—a listing with 80 glowing reviews from 2022 looks inactive compared to a competitor earning 2–3 fresh, specific reviews every month.",
        ],
        steps: [
          {
            step: "01 · ASK CLEANLY",
            title: "Use your direct Review Link after delivery",
            detail:
              "Send happy customers your direct GBP review link right after project handover or service completion. Never offer cash discounts or filter out unhappy customers (**review gating violates Google policy**).",
          },
          {
            step: "02 · REPLY TO ALL",
            title: "Respond thoughtfully within 7 days",
            detail:
              "Reply to both positive and critical reviews calmly, naturally referencing the service or location involved—never copy-pasting identical one-word templates.",
          },
          {
            step: "03 · REAL PHOTOS",
            title: "Upload authentic office, team & work images",
            detail:
              "Add sharp exterior signage, interior workstations, team photos, and completed project visuals regularly. Google often rejects obvious stock photography.",
          },
          {
            step: "04 · UPDATES",
            title: "Share helpful Updates & Offers",
            detail:
              "Publish genuine seasonal notices, service launches, or helpful local tips through Google Posts so the profile looks active when customers compare options.",
          },
        ],
        callout: {
          tone: "warning",
          title: "2025–2026 Platform Change: Q&A Feature Deprecation",
          body: "Local search documentation from Whitespark confirms Google discontinued the Business Profile Q&A API on November 3, 2025 and began phasing out the traditional Q&A surface. Put key pre-sale answers directly inside your GBP Services/Description fields and on your linked website FAQ page rather than relying only on GBP Q&A.",
        },
      },
      {
        id: "connect-website-utm",
        heading: "Step 4: Connect Your Website, LocalBusiness Schema & UTM Tracking",
        paragraphs: [
          "Your Google Business Profile never lives in isolation—it points straight to a landing page on your website. Make sure your **Name, Address, and Phone Number (NAP)** match letter-for-letter across your GBP listing, website footer/contact page, and major business directories.",
          "Most businesses miss one simple measurement fix: Google Search Console and GA4 often fold standard GBP website clicks into generic **google / organic** traffic, hiding how many enquiries Google Maps actually generated. Adding clean UTM parameters solves that permanently.",
        ],
        chartSvg: {
          title: "Diagram · How UTM Tagging & Schema Close the Local Loop",
          caption:
            "Tagging your GBP website link keeps Map Pack leads separated cleanly inside GA4 analytics.",
          source: "Technavia Local Analytics & Entity Workflow",
          svgMarkup: `<svg viewBox="0 0 720 190" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Flowchart connecting Google Business Profile Website button with UTM parameters to landing page LocalBusiness schema and Google Analytics 4 conversion reporting">
  <title>GBP UTM Tracking and Local Schema Flow</title>
  <desc>Three-stage workflow showing UTM link tagging on GBP, matched NAP and JSON-LD on the website, and separated Map Pack enquiry tracking in GA4.</desc>
  <defs>
    <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#D4F542" />
    </marker>
  </defs>
  <rect x="18" y="28" width="210" height="122" rx="14" fill="#14161A" stroke="#D4F542" stroke-width="1.6" />
  <text x="34" y="54" font-size="10.5" font-weight="700" fill="#D4F542">1 · GBP WEBSITE URL</text>
  <text x="34" y="76" font-size="12.5" font-weight="700" fill="#F8F8F5">Append UTM Tags</text>
  <rect x="34" y="88" width="178" height="44" rx="8" fill="#0B0D10" stroke="currentColor" stroke-opacity="0.16" />
  <text x="42" y="106" font-size="9.5" fill="#7DD3FC">?utm_source=google</text>
  <text x="42" y="121" font-size="9.5" fill="#7DD3FC">&amp;utm_medium=organic&amp;utm_campaign=gbp</text>

  <line x1="234" y1="88" x2="258" y2="88" stroke="#D4F542" stroke-width="2" marker-end="url(#arrowGreen)" />

  <rect x="264" y="28" width="206" height="122" rx="14" fill="#14161A" stroke="#38BDF8" stroke-width="1.6" />
  <text x="280" y="54" font-size="10.5" font-weight="700" fill="#38BDF8">2 · MATCHED WEBSITE PAGE</text>
  <text x="280" y="76" font-size="12.5" font-weight="700" fill="#F8F8F5">Exact NAP + Schema</text>
  <text x="280" y="98" font-size="11" fill="currentColor" opacity="0.8">• Identical Name, Address, Phone</text>
  <text x="280" y="116" font-size="11" fill="currentColor" opacity="0.8">• LocalBusiness / ProfessionalService</text>
  <text x="280" y="134" font-size="11" fill="currentColor" opacity="0.8">• Local services &amp; proof visible</text>

  <line x1="476" y1="88" x2="500" y2="88" stroke="#D4F542" stroke-width="2" marker-end="url(#arrowGreen)" />

  <rect x="506" y="28" width="196" height="122" rx="14" fill="#0B0D10" stroke="#22C55E" stroke-width="1.6" />
  <text x="522" y="54" font-size="10.5" font-weight="700" fill="#22C55E">3 · GA4 ATTRIBUTION</text>
  <text x="522" y="76" font-size="12.5" font-weight="700" fill="#F8F8F5">Clear ROI Proof</text>
  <text x="522" y="98" font-size="11" fill="currentColor" opacity="0.8">Isolate Maps clicks,</text>
  <text x="522" y="116" font-size="11" fill="currentColor" opacity="0.8">form submissions &amp; calls</text>
  <text x="522" y="134" font-size="11" fill="currentColor" opacity="0.8">vs normal web search.</text>

  <text x="360" y="175" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.55">Warning: Never edit Name, Address, and Primary Category simultaneously if an existing listing is stable.</text>
</svg>`,
        },
        subheadings: [
          {
            heading: "Bringing Maps and Organic Website Growth Together",
            paragraphs: [
              "Want to pair Google Business Profile optimization with [step-by-step website SEO](/blogs/how-to-do-seo), [white-hat off-page authority citations](/blogs/how-to-do-off-page-seo), and AI visibility across Google and ChatGPT? Review our [monthly Search Visibility plan (₹25,000/month)](/pricing) or reach out directly via our [Contact page](/contact) in Mota Varachha, Surat.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: "Is Google My Business different from Google Business Profile?",
        answer:
          "No—Google renamed Google My Business to Google Business Profile (GBP). All management now happens directly inside Google Search and Google Maps when signed into your business Google account.",
      },
      {
        question: "Can I add city keywords to my Google Business Profile title to rank faster?",
        answer:
          "Do not add extra keywords or city names that are absent from your official business registration and physical storefront signage. Competitors routinely report keyword-stuffed names, triggering sudden suspensions.",
      },
      {
        question: "Should a service-area business display its home address on GBP?",
        answer:
          "If customers do not visit your location during stated hours, Google guidelines require clearing the street address and defining geographic service areas instead.",
      },
      {
        question: "Do Google Business Profile edits hurt rankings temporarily?",
        answer:
          "Changing high-trust core fields like your business Name, Address, or Primary Category can trigger re-verification or temporary ranking shifts. Update supporting descriptions, services, photos, and UTM links calmly without erratic bulk changes.",
      },
    ],
    sources: [
      {
        title: "Tips to Improve Your Local Ranking on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/7091",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Guidelines for Representing Your Business on Google",
        publisher: "Google Business Profile Help",
        url: "https://support.google.com/business/answer/3038177",
        retrievedDate: "2026-12-15",
      },
      {
        title: "The Ultimate Guide to Google Business Profile Optimization (2026)",
        publisher: "Whitespark",
        url: "https://whitespark.ca/google-business-profile-guide/",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Google My Business: A Guide to Google Business Profile",
        publisher: "Semrush",
        url: "https://www.semrush.com/blog/google-my-business/",
        retrievedDate: "2026-12-15",
      },
    ],
  },
];
