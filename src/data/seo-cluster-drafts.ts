import type { ArticleItem } from "@/lib/data";

export const NEW_PUBLISHED_CLUSTER_ARTICLES: ArticleItem[] = [
  // =========================================================================
  // 1. CLUSTER 1 NEW PILLAR: SEO vs AI VISIBILITY
  // =========================================================================
  {
    slug: "seo-vs-ai-visibility",
    status: "published",
    type: "Pillar Guide",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 9, 2026",
    publishedIso: "2026-12-09",
    updatedIso: "2026-12-09",
    readTime: "7 min read",
    title: "SEO vs AI Visibility: Differences & Overlap",
    subtitle:
      "How traditional search rankings, AI Overviews, ChatGPT, and Perplexity work together—and why treating them as separate silos wastes effort.",
    excerpt:
      "Compare SEO and AI visibility side by side, see what Google Search Central confirms, and build one strategy that improves both.",
    coverImage: "/images/office/seo-studio.webp",
    coverImageAlt:
      "Technavia Technology strategist evaluating Google Search visibility and AI answer extraction inside studio",
    tags: [
      "SEO vs AI Visibility",
      "Impact of AI on SEO",
      "AEO & GEO",
      "Google AI Overviews",
      "Online Visibility",
    ],
    featured: true,
    author: {
      name: "Technavia Technology",
      role: "Search & AI Visibility Strategy",
    },
    keyTakeaways: [
      "Traditional SEO optimizes pages to rank in search results and earn clicks; AI visibility (AEO & GEO) improves how answer engines understand, reference, and cite your business inside synthesized responses.",
      "Google Search Central states that its generative AI features rely on the core Google Search index via retrieval and query fan-out—meaning crawlability, helpful content, and E-E-A-T remain mandatory.",
      "Zero-click AI summaries mean broad keyword rankings alone no longer guarantee referral traffic; pages also need direct answers, structured comparisons, clear brand entity signals, and third-party corroboration.",
      "No reputable agency or special file format can guarantee #1 rankings or permanent ChatGPT recommendations; steady results come from unified technical hygiene and verifiable authority.",
    ],
    content: [],
    sections: [
      {
        id: "direct-answer",
        heading: "What Is the Difference Between SEO and AI Visibility?",
        paragraphs: [
          "Search Engine Optimization (SEO) improves a website's technical health, content relevance, and authority so pages rank prominently in traditional search listings (such as Google's web results) and earn clicks. AI visibility—often practiced through Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO)—focuses on making a brand and its explanations clear enough to be accurately extracted, summarized, and cited inside AI-generated answers in Google AI Overviews, ChatGPT, Perplexity, and Gemini.",
          "In practice, SEO and online visibility across AI platforms are not competing disciplines. Every major AI search experience still depends on web crawling, clean HTML, semantic entity clarity, and credible off-site corroboration. Businesses that manage [SEO and AI visibility services](/services/seo) as one connected workflow avoid duplicated content while compounding trust across both channels.",
        ],
        callout: {
          tone: "info",
          title: "What Google Search Central Explicitly Confirms",
          body: "In its official guidance on AI features and websites, Google emphasizes that no special AI meta tags, proprietary file formats, or llms.txt hacks are required for Google AI Overviews or AI Mode—eligibility still starts with indexed pages, helpful people-first writing, and strong core SEO fundamentals.",
        },
      },
      {
        id: "side-by-side-comparison",
        heading: "SEO vs AI Visibility Side-by-Side Comparison",
        paragraphs: [
          "Understanding where traditional search and generative answer engines align—and where they diverge—helps teams allocate budget cleanly instead of falling for rebranded hype.",
        ],
        table: {
          caption: "Comparing Traditional Search SEO and Multi-Platform AI Visibility",
          headers: ["Dimension", "Traditional SEO", "AI Visibility (AEO & GEO)"],
          rows: [
            [
              "Primary User Output",
              "Ranked web links, featured snippets, and SERP features",
              "Synthesized conversational answers with optional supporting citations",
            ],
            [
              "Discovery Mechanism",
              "Googlebot indexing, link graph, relevance, and core ranking systems",
              "Core search indexes + live web search retrieval (RAG) + query fan-out",
            ],
            [
              "Key Measurement Signals",
              "Impressions, average position, organic CTR, clicks, and conversions",
              "Prompt-set mention rate, citation share, entity accuracy, and assisted enquiries",
            ],
            [
              "Strongest On-Page Assets",
              "Focused service pages, clean URLs, internal links, metadata",
              "Direct answer blocks, clear scope definitions, structured tables, verifiable data",
            ],
            [
              "Off-Site Dependencies",
              "Editorial backlinks and relevant industry references",
              "Backlinks plus consistent profiles (LinkedIn, Clutch, Reddit, reviews, directories)",
            ],
          ],
        },
      },
      {
        id: "impact-of-ai-on-seo",
        heading: "The Real Impact of AI on SEO Strategy",
        paragraphs: [
          "The most visible impact of AI on SEO is not that traditional search died—it is that shallow, padded informational articles stopped earning effortless top-of-funnel clicks. When Google AI Overviews or ChatGPT Search resolve a simple definition directly on the screen, only deeper, clearer, or decision-oriented content earns high-intent clicks and brand citations.",
          "Second, modern answer systems frequently perform query fan-out: turning one buyer prompt into multiple narrow sub-queries behind the scenes. A single service page or guide no longer competes solely on one head keyword—it competes on how completely and clearly it resolves real buyer sub-questions around pricing scope, timelines, trade-offs, and technical fit.",
        ],
        chartSvg: {
          title: "Unified Search & AI Discovery Architecture",
          caption:
            "How one clean technical and editorial foundation feeds Google rankings, AI Overviews, ChatGPT Search, and Perplexity without duplicate sites.",
          source: "Technavia Editorial Architecture (aligned with Google Search Central & crawler docs)",
          svgMarkup: `<svg viewBox="0 0 760 280" width="100%" role="img" aria-label="Diagram showing one shared technical and entity foundation feeding both Google Search and AI Answer Engines" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="760" height="280" rx="16" fill="#0B0D10" />
  <rect x="30" y="34" width="210" height="212" rx="14" fill="#14161A" stroke="rgba(255,255,255,0.14)" />
  <text x="50" y="64" fill="#D4F542" font-family="monospace" font-size="11" font-weight="bold">SHARED FOUNDATION</text>
  <text x="50" y="96" fill="#F8F8F5" font-family="sans-serif" font-size="14" font-weight="600">1. Clean SSR HTML &amp; Crawl</text>
  <text x="50" y="130" fill="#A8B0BC" font-family="sans-serif" font-size="12">2. Intent-Mapped Pages</text>
  <text x="50" y="160" fill="#A8B0BC" font-family="sans-serif" font-size="12">3. Connected Schema @id</text>
  <text x="50" y="190" fill="#A8B0BC" font-family="sans-serif" font-size="12">4. Verified External Profiles</text>
  <text x="50" y="220" fill="#A8B0BC" font-family="sans-serif" font-size="12">5. Direct Proof &amp; Citations</text>

  <path d="M245 105 L315 72" stroke="#D4F542" stroke-width="2" />
  <polygon points="315,72 305,70 309,79" fill="#D4F542" />
  <path d="M245 175 L315 208" stroke="#38BDF8" stroke-width="2" />
  <polygon points="315,208 309,201 305,210" fill="#38BDF8" />

  <rect x="322" y="28" width="408" height="96" rx="14" fill="#14161A" stroke="#D4F542" stroke-opacity="0.45" />
  <text x="344" y="56" fill="#D4F542" font-family="monospace" font-size="11" font-weight="bold">GOOGLE SEARCH &amp; AI OVERVIEWS</text>
  <text x="344" y="82" fill="#F8F8F5" font-family="sans-serif" font-size="14" font-weight="600">Organic Rankings, Snippets &amp; Query Fan-Out</text>
  <text x="344" y="104" fill="#A8B0BC" font-family="sans-serif" font-size="12">Tracked via Search Console clicks, impressions &amp; commercial enquiries</text>

  <rect x="322" y="156" width="408" height="96" rx="14" fill="#14161A" stroke="#38BDF8" stroke-opacity="0.45" />
  <text x="344" y="184" fill="#7DD3FC" font-family="monospace" font-size="11" font-weight="bold">CHATGPT, PERPLEXITY &amp; GEMINI</text>
  <text x="344" y="210" fill="#F8F8F5" font-family="sans-serif" font-size="14" font-weight="600">Brand Mentions, Source Citations &amp; Summaries</text>
  <text x="344" y="232" fill="#A8B0BC" font-family="sans-serif" font-size="12">Tracked via repeatable unbranded buyer prompt sets &amp; server crawler logs</text>
</svg>`,
        },
      },
      {
        id: "what-businesses-should-do",
        heading: "How to Unify SEO and Online Visibility Without Overpaying",
        paragraphs: [
          "Rather than buying separate SEO and AI retainers that rewrite pages in circles, follow a single commercial order of operations:",
        ],
        bullets: [
          "Confirm indexability and bot access first: verify canonical tags, sitemaps, and ensure robots.txt and CDN firewalls do not unintentionally block Googlebot, OAI-SearchBot, or PerplexityBot.",
          "Lead important pages with plain-English definitions: state what you offer, who you help, where you operate, and transparent boundaries (such as Technavia's public [monthly pricing structure](/pricing)).",
          "Replace thin blog posts with focused cluster guides covering [step-by-step website SEO](/blogs/how-to-do-seo), [Perplexity retrieval signals](/blogs/perplexity-ai-ranking-factors), and implementation checklists.",
          "Measure realistically: review Search Console alongside [disciplined AI brand tracking](/blogs/brand-tracking-chatgpt-perplexity-gemini) rather than chasing single-prompt screenshots.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does traditional SEO still matter if customers search in ChatGPT and Perplexity?",
        answer:
          "Yes. Both Google AI features and live web-connected AI search tools retrieve indexed pages, rely on clear crawlable HTML, and favor sources with real domain authority and coherent topical coverage. Without solid technical SEO fundamentals, AI platforms struggle to discover or trust your pages consistently.",
      },
      {
        question: "What is the main difference between SEO and GEO?",
        answer:
          "Traditional SEO centers on ranking pages in search results to win clicks, while Generative Engine Optimization (GEO) improves how brands, facts, and citations appear inside synthesized AI answers across platforms such as ChatGPT, Gemini, Perplexity, and Google AI Overviews.",
      },
      {
        question: "Do I need a separate agency for AI visibility and SEO?",
        answer:
          "Usually no. Technical crawlability, entity schema, internal linking, off-site credibility, and clear commercial copy power both channels at once. Combining them inside one coordinated Search Growth Partnership prevents conflicting site changes.",
      },
      {
        question: "Where should I start if my business has low online visibility overall?",
        answer:
          "Start with an honest baseline audit of indexation, core service-page clarity, brand consistency across key directories, and how buyer questions are answered on your site. Technavia documents every step on our 63-question FAQ hub and Search Growth service overview.",
      },
    ],
    sources: [
      {
        title: "AI features and your website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Creating helpful, reliable, people-first content",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Overview of OpenAI crawlers (OAI-SearchBot & GPTBot)",
        publisher: "OpenAI Documentation",
        url: "https://platform.openai.com/docs/bots",
        retrievedDate: "2026-12-09",
      },
    ],
  },

  // =========================================================================
  // 2. CLUSTER 1 SUPPORTING GUIDE: WHAT IS SEO VISIBILITY
  // =========================================================================
  {
    slug: "what-is-seo-visibility",
    status: "published",
    type: "Explainer",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 9, 2026",
    publishedIso: "2026-12-09",
    updatedIso: "2026-12-09",
    readTime: "6 min read",
    title: "What Is SEO Visibility vs Keyword Rankings?",
    subtitle:
      "Why looking at one target keyword rank hides whether your business is actually winning Google search engine visibility.",
    excerpt:
      "Understand what SEO visibility measures, how visibility on search engines differs from raw rank checks, and what Google Search Console tracks.",
    coverImage: "/images/case-studies/night_pipeline.webp",
    coverImageAlt:
      "Search console analytics and SEO visibility monitoring setup inside Technavia engineering office",
    tags: [
      "What Is SEO Visibility",
      "Visibility in SEO",
      "Visibility and Rankings",
      "Google Search Console",
    ],
    author: {
      name: "Technavia Technology",
      role: "Search & Analytics",
    },
    keyTakeaways: [
      "SEO visibility (sometimes called organic search visibility) measures the estimated share of total available impressions or clicks a website captures across all relevant keywords in its market—not just one vanity phrase.",
      "You can rank #1 for a low-volume branded keyword and still have almost zero non-branded Google search engine visibility.",
      "Different SEO suites compute proprietary 'visibility scores' differently; always verify true business visibility inside Google Search Console impressions, clicks, and qualified enquiries.",
      "Expanding visibility and rankings sustainably requires broad topic coverage, clean internal linking, and indexable service/proof pages.",
    ],
    content: [],
    sections: [
      {
        id: "definition",
        heading: "What Is SEO Visibility?",
        paragraphs: [
          "SEO visibility is the measure of how prominently—and how broadly—your website appears across relevant search queries on engines like Google. Unlike a single-keyword rank check, visibility in SEO evaluates the full set of buyer searches a business should show up for, weighted by where pages appear on the results page.",
          "In simple business terms: if 100 potential buyers search for the services you sell this month, Google SEO search engine visibility reflects how often your brand actually gets seen in those results rather than remaining buried on page two or missing from related buyer questions.",
        ],
      },
      {
        id: "visibility-vs-rankings",
        heading: "Visibility vs Rankings: Why a #1 Position Can Still Mislead You",
        paragraphs: [
          "Business owners frequently ask why leads feel flat even after hearing they 'rank #1' for a few terms. Usually, those terms are either brand searches (people already typing the company name) or narrow low-demand phrases, while dozens of commercial problem queries belong entirely to competitors.",
        ],
        table: {
          caption: "Single-Keyword Rankings vs Broad Search Engine Visibility",
          headers: ["Metric", "What It Shows", "Where It Helps", "Blind Spot If Used Alone"],
          rows: [
            [
              "Single-Keyword Rank",
              "Exact organic slot (e.g., #4) for one chosen query",
              "Monitoring core commercial head terms",
              "Ignores SERP features, zero-click AI summaries, and 90% of long-tail searches",
            ],
            [
              "Tool Visibility Score",
              "Estimated CTR-weighted share across a tracked keyword list or tool database",
              "Comparing macro domain momentum over quarters",
              "Each software vendor weights search volume and CTR curves differently",
            ],
            [
              "Search Console Impressions & Clicks",
              "Actual Google impressions, CTR, and clicks across every query your site triggered",
              "Truth source for real Google demand and low-CTR quick wins",
              "Does not track ChatGPT or Perplexity prompts directly",
            ],
          ],
        },
      },
      {
        id: "real-baseline-progression",
        heading: "What Zero-to-Traction Visibility Looks Like in Practice",
        paragraphs: [
          "Expanding visibility in SEO rarely happens overnight through one isolated blog post. When Technavia starts from zero with a new domain, pairing our [12 prioritized ways to increase website traffic](/blogs/how-to-increase-website-traffic) with clean page hierarchy and category-intent content grows ranked keywords and impressions together:",
        ],
        bullets: [
          "In the [Seravolve SEO case study](/results/seravolve-seo) (June–Oct 2026), moving from a fresh domain (`1` ranked keyword, `0` organic visits) to `1.2K` ranked keywords and `1.5K` estimated monthly organic visits came from pairing clean Shopify structure with category-intent content and steady authority growth.",
          "In the [TGmedia SEO case study](/results/tg-media-seo) (June 2026 onward), building from `0` keywords to `1.3K` keywords (`39` in Top 3 positions) and `13.4K` estimated monthly visits followed disciplined internal linking and commercial hub architecture.",
        ],
      },
      {
        id: "how-to-check-and-grow",
        heading: "How to Measure and Improve Visibility on Search Engines",
        paragraphs: [
          "To diagnose whether your website suffers from low search visibility—not just a temporary rank wiggle—inspect four metrics inside Google Search Console before rewriting content:",
        ],
        bullets: [
          "Indexed vs excluded pages: check `Pages` in Search Console so priority service pages and guides are not sitting in `Crawled - currently not indexed` due to thin copy or duplicate headings.",
          "Query breadth by landing page: verify whether your core service page ranks for multiple commercial synonyms or only brand terms.",
          "High-impression, low-CTR titles: refine unclear `<title>` tags and meta descriptions using actual pixel budgets rather than truncated generic phrases.",
          "Next-step architecture: connect informational traffic directly to your [Search Growth services](/services/seo) and transparent [pricing overview](/pricing).",
        ],
      },
    ],
    faqs: [
      {
        question: "What is a good SEO visibility score?",
        answer:
          "There is no universal 'good' percentage because Semrush, Ahrefs, and Sistrix calculate visibility scores on different keyword sets and CTR curves. Track your own trendline over quarters alongside real Google Search Console non-branded impressions, clicks, and qualified enquiries.",
      },
      {
        question: "How is visibility on search engines different from organic traffic?",
        answer:
          "Visibility measures how prominently and frequently your pages appear for relevant searches (including impressions where users see AI summaries or SERP snippets), whereas organic traffic counts only visitors who actually click through to your website.",
      },
      {
        question: "Can technical speed issues hurt overall SEO visibility?",
        answer:
          "Severe crawl blocks, broken canonicals, and poor mobile usability directly limit indexation and visitor engagement. Pairing clean architecture with faster loading (covered in our Core Web Vitals guide) helps search systems crawl more of your pages and keeps arriving prospects reading.",
      },
    ],
    sources: [
      {
        title: "Performance report (Search results) in Search Console",
        publisher: "Google Search Console Help",
        url: "https://support.google.com/webmasters/answer/7576553",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Page Indexing report guide",
        publisher: "Google Search Console Help",
        url: "https://support.google.com/webmasters/answer/7440203",
        retrievedDate: "2026-12-09",
      },
    ],
  },

  // =========================================================================
  // 3. CLUSTER 3 NEW STRATEGY & CHECKLIST: SEO & AI VISIBILITY STRATEGY
  // =========================================================================
  {
    slug: "seo-and-ai-visibility-strategy-checklist",
    status: "published",
    type: "Checklist & Strategy",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 9, 2026",
    publishedIso: "2026-12-09",
    updatedIso: "2026-12-09",
    readTime: "8 min read",
    title: "SEO & AI Visibility Strategy & Checklist",
    subtitle:
      "A practical visibility SEO strategy and technical audit checklist focused on verifiable signals rather than speculative AI hacks.",
    excerpt:
      "Follow a practical SEO and AI visibility checklist covering crawl access, entity schema, answer clarity, prompt testing, and audit cadences.",
    coverImage: "/images/case-studies/tools_architecture.webp",
    coverImageAlt:
      "Technical SEO audit checklist and structured data workflow diagram for search and AI visibility",
    tags: [
      "AI Visibility Checklist",
      "Visibility SEO Strategy",
      "AI SEO Best Practices",
      "SEO Audit",
    ],
    author: {
      name: "Technavia Technology",
      role: "Technical SEO & GEO Engineering",
    },
    keyTakeaways: [
      "An effective AI visibility SEO strategy fixes technical retrieval barriers before tweaking copy: crawlable SSR HTML, permissive robots.txt, clean canonicals, and fast asset delivery.",
      "Strong AI visibility SEO signals come from extractable formatting (answer-first openings, question headings, scannable tables, cited dates) combined with third-party corroboration.",
      "Do not expect an SEO audit and AI visibility tool to fix weak service positioning on its own; tools diagnose gaps, while clear business copy earns buyer trust.",
      "Pair quarterly technical + entity audits with monthly Search Console and consistent unbranded prompt-set reviews.",
    ],
    content: [],
    sections: [
      {
        id: "strategy-framework",
        heading: "How to Build a Durable SEO and AI Visibility Strategy",
        paragraphs: [
          "Most teams fail at AI visibility SEO strategy for one of two opposite reasons: either they treat AI search as pure copywriting—publishing dozens of repetitive Q&A posts on an uncrawlable or confusing site—or they chase gimmicks like hiding machine prompts inside pages.",
          "A durable visibility SEO strategy aligns four connected layers: (1) friction-free crawler access from our [step-by-step SEO guide](/blogs/how-to-do-seo), (2) commercial and educational intent architecture, (3) machine-readable entity graphs, and (4) off-site credibility built via [white-hat off-page SEO](/blogs/how-to-do-off-page-seo). You can inspect the exact diagnostic tools Technavia uses on our [technology and measurement stack page](/tools).",
        ],
        chartSvg: {
          title: "Four-Layer AI Visibility Signal Stack",
          caption:
            "Each upper layer depends on the layer beneath it: AI extraction fails if search/AI bots cannot crawl or disambiguate the site.",
          source: "Technavia Technical SEO Audit Methodology",
          svgMarkup: `<svg viewBox="0 0 740 240" width="100%" role="img" aria-label="Four horizontal layers showing Crawlability, Intent Content, Entity Graph Schema, and External Corroboration" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="740" height="240" rx="16" fill="#0B0D10" />
  <rect x="40" y="22" width="660" height="42" rx="10" fill="#14161A" stroke="#D4F542" stroke-opacity="0.6" />
  <text x="60" y="48" fill="#D4F542" font-family="monospace" font-size="12" font-weight="bold">LAYER 4 · OFF-SITE CORROBORATION</text>
  <text x="330" y="48" fill="#F8F8F5" font-family="sans-serif" font-size="13">Consistent Clutch, LinkedIn, Crunchbase, PR &amp; community mentions</text>

  <rect x="40" y="74" width="660" height="42" rx="10" fill="#14161A" stroke="#38BDF8" stroke-opacity="0.5" />
  <text x="60" y="100" fill="#7DD3FC" font-family="monospace" font-size="12" font-weight="bold">LAYER 3 · ENTITY &amp; SCHEMA GRAPH</text>
  <text x="330" y="100" fill="#F8F8F5" font-family="sans-serif" font-size="13">Connected Organization, Service, Article &amp; @id references + sameAs</text>

  <rect x="40" y="126" width="660" height="42" rx="10" fill="#14161A" stroke="rgba(255,255,255,0.22)" />
  <text x="60" y="152" fill="#F8F8F5" font-family="monospace" font-size="12" font-weight="bold">LAYER 2 · EXTRACTION CLARITY</text>
  <text x="330" y="152" fill="#A8B0BC" font-family="sans-serif" font-size="13">Direct answers, question headings, factual tables &amp; internal links</text>

  <rect x="40" y="178" width="660" height="42" rx="10" fill="#14161A" stroke="rgba(255,255,255,0.14)" />
  <text x="60" y="204" fill="#A8B0BC" font-family="monospace" font-size="12" font-weight="bold">LAYER 1 · CRAWL &amp; INDEX HYGIENE</text>
  <text x="330" y="204" fill="#A8B0BC" font-family="sans-serif" font-size="13">SSR HTML, valid sitemap.xml, canonicals &amp; bot access (Google, OAI, Perplexity)</text>
</svg>`,
        },
      },
      {
        id: "checklist-phases",
        heading: "The Complete SEO and AI Visibility Checklist",
        paragraphs: [
          "Use this practical checklist during quarterly audits or before launching new service hubs and educational guides:",
        ],
        table: {
          caption: "Operational SEO & AI Visibility Audit Checklist",
          headers: ["Audit Area", "What to Verify", "Priority Tools"],
          rows: [
            [
              "1. Bot & WAF Access",
              "Confirm robots.txt and Cloudflare/CDN rules allow Googlebot, OAI-SearchBot, and PerplexityBot while keeping /_next/static/ or CSS/JS unblocked.",
              "robots.txt checker & server logs",
            ],
            [
              "2. Server-Rendered Text",
              "Verify key H1s, definitions, pricing tables, and internal links appear in the initial HTML response without requiring client JS execution.",
              "curl / View Source / URL Inspection",
            ],
            [
              "3. Metadata & Unique H1s",
              "Keep SERP titles under ~580px, descriptions under ~920px, self-referencing canonicals intact, and one unique H1 per URL.",
              "GSC & pixel meta analyzer",
            ],
            [
              "4. Direct-Answer Structure",
              "Lead sections with a 40–65 word self-contained answer, avoid vague fluff, and support claims with dates and primary sources.",
              "Manual editorial review",
            ],
            [
              "5. Connected JSON-LD",
              "Validate Organization, WebSite, Service, Article/BlogPosting, and visible-only FAQPage schema linked via stable @id URIs.",
              "Rich Results Test / Schema validator",
            ],
            [
              "6. Off-Site Consistency",
              "Align brand name, services, location, and URL across LinkedIn, Crunchbase, Clutch, GoodFirms, and relevant directories.",
              "Manual entity audit",
            ],
            [
              "7. Repeatable Benchmarking",
              "Re-test a fixed unbranded buyer prompt set across ChatGPT, Perplexity, and Gemini alongside Search Console clicks.",
              "Baseline prompt log / tracker",
            ],
          ],
        },
      },
      {
        id: "ai-best-practices",
        heading: "AI and SEO Best Practices: Signals That Matter vs Myths to Skip",
        paragraphs: [
          "Focus engineering hours on verifiable retrieval signals—clean technical structure, topical completeness, [Entity SEO disambiguation](/blogs/entity-graph-optimization-geo), and real third-party citations—while skipping unproductive busywork:",
        ],
        bullets: [
          "Skip: Generating hundreds of thin location or keyword-swap pages with AI (risks Google scaled-content spam actions and bloats indexation).",
          "Skip: Treating an `llms.txt` file as a substitute for readable HTML pages (useful as clean documentation, not a ranking lever).",
          "Keep: Publishing honest pricing, clear inclusions/exclusions, and verifiable case outcomes such as [Seravolve](/results/seravolve-seo) and [TGmedia](/results/tg-media-seo).",
          "Keep: Running our [SEO & AI visibility audit checklist](/services/seo) before scaling paid acquisition or full redesigns.",
        ],
      },
    ],
    faqs: [
      {
        question: "What are the strongest AI visibility SEO signals websites actually control?",
        answer:
          "Websites directly control crawler accessibility (robots.txt and server-rendered HTML), clear heading and direct-answer structure, verifiable facts with sources, interconnected Schema.org entity markup, logical internal linking, and consistent external company profiles.",
      },
      {
        question: "Can one tool handle both my SEO audit and AI visibility tracking?",
        answer:
          "Suites like Semrush (AI Visibility Toolkit) and Ahrefs (Brand Radar) bundle traditional crawl/keyword diagnostics with AI monitoring add-ons, while teams on leaner budgets often pair free Google Search Console + Bing Webmaster Tools with manual or lightweight prompt tracking.",
      },
      {
        question: "How does Technavia deliver an SEO and AI visibility strategy for clients?",
        answer:
          "Our Search Growth Partnership starts with a technical, intent, and baseline prompt audit, prioritizes high-impact fixes on service and proof pages first, aligns entity schema and external profiles, and reports transparently every month without fake ranking guarantees.",
      },
      {
        question: "How often should we re-run the SEO AI visibility checklist?",
        answer:
          "Run full technical, sitemap, schema, and entity checks quarterly—and always right after deploying new pages or redesigns—while reviewing Search Console performance and core buyer prompt checks monthly.",
      },
    ],
    sources: [
      {
        title: "Search Essentials (Spam, Technical & Key Best Practices)",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials",
        retrievedDate: "2026-12-09",
      },
      {
        title: "AI features and your website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Perplexity Crawlers Documentation",
        publisher: "Perplexity AI",
        url: "https://docs.perplexity.ai/guides/bots",
        retrievedDate: "2026-12-09",
      },
    ],
  },

  // =========================================================================
  // 4. CLUSTER 4 NEW COMPARISON: AI SEO TOOLS & VISIBILITY TRACKERS
  // =========================================================================
  {
    slug: "ai-seo-tools-visibility-comparison",
    status: "published",
    type: "Software Comparison",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 9, 2026",
    publishedIso: "2026-12-09",
    updatedIso: "2026-12-09",
    readTime: "8 min read",
    title: "AI SEO Tools & Visibility Trackers Compared",
    subtitle:
      "What AI SEO visibility trackers actually measure in ChatGPT, Perplexity, and Google AI Overviews—and how to choose without overbuying.",
    excerpt:
      "Objective comparison of AI visibility trackers (Otterly.AI, Peec AI, Ahrefs Brand Radar, Semrush AI Toolkit, Profound) with 2026 pricing.",
    coverImage: "/images/case-studies/insights_4.webp",
    coverImageAlt:
      "Comparison of AI SEO visibility trackers, Search Console telemetry, and brand citation tools",
    tags: [
      "AI SEO Visibility Tracker",
      "AI Visibility Tools",
      "ChatGPT Brand Tracking",
      "Tool Comparison",
    ],
    author: {
      name: "Technavia Technology",
      role: "Search Tooling & Operations",
    },
    keyTakeaways: [
      "No single product solves SEO and AI visibility automatically; tools split cleanly into Free Diagnostic Consoles, Traditional SEO Suites with AI Modules, Dedicated GEO Prompt Trackers, and Editorial Research Helpers.",
      "AI visibility trackers measure prompt-level share of voice, brand accuracy, and cited URLs—they do not replace Google Search Console click telemetry or fix weak website copy.",
      "Beware of 'AI SEO content writer' hype: Google's spam policies penalize scaled, unedited low-value automation; use AI helpers for outlines and gap checking while owning human facts and clarity.",
      "Before paying $95–$700+/month for software subscriptions, verify fundamentals first—or compare doing tracking in-house vs partnering with an SEO and AI visibility agency.",
    ],
    content: [],
    sections: [
      {
        id: "what-trackers-measure",
        heading: "What AI SEO Tools for Visibility Optimization Actually Measure",
        paragraphs: [
          "Businesses looking for the best SEO for AI visibility products often assume software tools work like traditional rank trackers—plug in a domain, wait five minutes, and see a magic score. In reality, because generative answers vary dynamically across prompts, locations, and model updates, dedicated AI visibility trackers run scheduled prompt batches across ChatGPT, Perplexity, Gemini, and Google AI Overviews and log three observable outputs:",
        ],
        bullets: [
          "Prompt mention rate & Share of Voice (SOV): how often your brand appears across an unbranded buyer prompt set compared to named competitors.",
          "Cited source URLs: whether engines cite your own domain or third-party review sites, Reddit threads, and directories.",
          "Narrative & factual accuracy: whether the AI summary states your real location, pricing model, and capabilities correctly without confusing similarly named businesses.",
        ],
        callout: {
          tone: "warning",
          title: "Technavia Is a Growth Partner, Not a Software Reseller",
          body: "Technavia Technology does not sell proprietary tracking subscriptions. Tool pricing figures listed below reflect verified vendor and market figures as of December 2026 and may change at vendors' discretion.",
        },
      },
      {
        id: "tool-comparison-table",
        heading: "Leading AI SEO Visibility Trackers & Suites Compared (2026)",
        paragraphs: [
          "Depending on whether your team already pays for an SEO suite or needs standalone monitoring for ChatGPT and Perplexity visibility, current tools fall into four distinct tiers:",
        ],
        table: {
          caption: "Objective Comparison of AI Visibility & SEO Measurement Tools (Dec 2026)",
          headers: ["Tool / Platform", "Category", "Verified Starting Cost (Dec 2026)", "Engines & Core Strength"],
          rows: [
            [
              "Google Search Console & Bing Webmaster Tools",
              "First-Party Diagnostics",
              "Free",
              "True Google/Bing impressions, clicks, indexation status, and crawl telemetry",
            ],
            [
              "Otterly.AI",
              "Dedicated GEO Tracker",
              "$29/mo Lite (~2,000 credits) to $489/mo Premium",
              "ChatGPT, AIO, Perplexity, Copilot, Claude, Gemini, Grok; budget entry & unlimited seats",
            ],
            [
              "Geoptie",
              "Dedicated GEO Tracker",
              "From ~$49/mo",
              "Prompt package monitoring across major LLMs & Google AI search",
            ],
            [
              "Peec AI",
              "Agency GEO Tracker",
              "$95/mo Starter (50 prompts, 3 models) to $495/mo",
              "Clean Share of Voice, Position, Sentiment dashboards built for agency teams",
            ],
            [
              "Semrush AI Visibility Toolkit",
              "SEO Suite Add-On",
              "~$99–$199/mo add-on (or bundled higher plans)",
              "Combines keyword tracking with ChatGPT, Perplexity, Gemini, AIO visibility",
            ],
            [
              "Ahrefs Brand Radar",
              "SEO Suite Add-On",
              "~$199/mo per AI platform (+ base Ahrefs plan)",
              "Large pre-collected AI prompt database paired with Ahrefs Site Explorer & backlinks",
            ],
            [
              "Profound",
              "Enterprise GEO Platform",
              "Custom enterprise pricing",
              "Multi-market tracking across up to 9 engines for large global brands",
            ],
          ],
        },
      },
      {
        id: "ai-for-seo-content",
        heading: "What About AI Tools for SEO Content Optimization?",
        paragraphs: [
          "Many buyers searching for the best AI for SEO content hope a tool can draft ranking articles with one click. In practice, using AI for SEO optimization works well for structuring competitive topic gaps, verifying SERP sub-questions, and editing readability—but fails when teams publish generic AI filler without primary sources or real product proof.",
          "Google Search Central explicitly classifies mass-produced, low-value automated pages as scaled content abuse under its spam policies. Any content workflow must begin with real search intent, human verification, and accurate citations.",
        ],
      },
      {
        id: "software-vs-partner",
        heading: "Buying Tracking Software vs Partnering for Execution",
        paragraphs: [
          "An AI SEO visibility tracker tells you where competitors get cited—it does not fix thin service pages, clean up Schema.org `@id` graphs, earn external directory trust, or improve website conversion rates. Read our [AI brand tracking methodology guide](/blogs/brand-tracking-chatgpt-perplexity-gemini) to see how prompt testing works manually or via tools, inspect [Technavia's stack](/tools), or compare [monthly SEO & AI visibility plans](/pricing) if you prefer end-to-end execution.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which AI SEO visibility tracker is best for small businesses?",
        answer:
          "Most small businesses should start with free Google Search Console plus disciplined manual checks of 10–15 buyer prompts in ChatGPT and Perplexity before paying for software. If automated tracking makes sense later, Otterly.AI offers lower entry pricing ($29/mo) while Peec AI ($95/mo) and Semrush/Ahrefs add-ons suit larger retainers.",
      },
      {
        question: "Do AI tools for brand visibility in ChatGPT access ChatGPT's internal data?",
        answer:
          "No external vendor accesses private internal OpenAI ranking logs. Tools evaluate visibility by running standardized prompts through interfaces or web search layers and analyzing which brands, links, and sentiments appear across runs.",
      },
      {
        question: "Can AI content tools replace an SEO strategist or writer?",
        answer:
          "They speed up research clustering and outline preparation, but cannot replace genuine business context, verified technical accuracy, original diagrams, or accountable editorial judgement.",
      },
      {
        question: "What tools does Technavia include in monthly retainers?",
        answer:
          "Technavia bundles technical SEO audits, Search Console analytics review, Schema.org implementation, and recurring prompt-set visibility benchmarking inside monthly Search Growth engagements without forcing clients to buy separate $200+/month tracking add-ons.",
      },
    ],
    sources: [
      {
        title: "Google Search's Guidance About AI-Generated Content",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/blog/2023/02/google-search-and-ai-content",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Otterly.AI Official Pricing & Features",
        publisher: "Otterly.AI",
        url: "https://otterly.ai/pricing",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Peec AI Official Pricing",
        publisher: "Peec AI",
        url: "https://peec.ai/pricing",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Ahrefs Brand Radar Overview",
        publisher: "Ahrefs",
        url: "https://ahrefs.com/brand-radar",
        retrievedDate: "2026-12-09",
      },
    ],
  },

];

// =========================================================================
// 5. CLUSTER 2 UPGRADE (REPLACES THIN ranking-in-chatgpt-perplexity)
// =========================================================================
export const UPGRADED_RANKING_IN_CHATGPT_PERPLEXITY: ArticleItem = {
    slug: "ranking-in-chatgpt-perplexity",
    status: "published",
    type: "Guide",
    category: "AI Visibility",
    date: "November 2025",
    lastUpdated: "December 9, 2026",
    publishedIso: "2025-11-01",
    updatedIso: "2026-12-09",
    readTime: "7 min read",
    title: "SEO for AI Search: ChatGPT & Perplexity Guide",
    subtitle:
      "How businesses improve visibility in AI search engines through crawlability, direct-answer formatting, entity clarity, and off-site trust.",
    excerpt:
      "Practical guide to improving website visibility in AI search engines like ChatGPT, Gemini, and Perplexity without fake AI hacks or spam.",
    coverImage: "/images/office/seo-studio.webp",
    coverImageAlt:
      "Technavia Technology strategists reviewing ChatGPT, Gemini, and Perplexity visibility sources",
    tags: [
      "SEO for AI Search",
      "Visibility in AI Search Engines",
      "AEO & GEO",
      "ChatGPT Search",
      "Perplexity",
    ],
    featured: true,
    author: {
      name: "Technavia Technology",
      role: "Search & AI Visibility Strategy",
    },
    keyTakeaways: [
      "Improving visibility in AI search starts with ensuring search bots (Googlebot, OAI-SearchBot, PerplexityBot) can crawl server-rendered content cleanly without JavaScript gates or accidental CDN blocks.",
      "Each major AI search engine retrieves slightly differently: Google AI Overviews lean on Google's core index + query fan-out, ChatGPT Search blends Bing/web search retrieval, and Perplexity favors fresh, cleanly structured, citation-dense pages.",
      "Writing self-contained, question-led answers near the top of sections makes accurate extraction dramatically easier than burying claims inside vague marketing intros.",
      "No provider can lock in permanent ChatGPT or Gemini citations—track observable progress steadily through [Search Growth Partnerships](/services/seo) and honest prompt sets.",
    ],
    content: [],
    sections: [
      {
        id: "how-ai-search-retrieves",
        heading: "How ChatGPT, Perplexity & Google Gemini Discover Websites",
        paragraphs: [
          "Businesses asking how to get visibility in AI search engines often assume LLMs memorize every tiny company website from static training data. For current vendor comparisons, services, and local recommendations, modern AI tools rely heavily on real-time web search retrieval (RAG) at the moment a buyer asks a question.",
          "If crawlers cannot read your key service facts in clean HTML—or if your pages say very little concrete detail about who you serve and what outcomes you deliver—those answer engines rely on competitor pages, directories, or forums instead.",
        ],
        table: {
          caption: "How Major AI Search Experiences Source & Surface Website Links",
          headers: ["Platform", "Primary Web Discovery Path", "Content Formats Often Cited", "Crawler User-Agent Notes"],
          rows: [
            [
              "Google AI Overviews / AI Mode",
              "Core Google Search index + query fan-out sub-queries",
              "Structured guides, clear service pages, verified comparisons, tables",
              "Follows standard Googlebot & Search Central indexing rules",
            ],
            [
              "ChatGPT Search",
              "Live search index + OAI-SearchBot crawling",
              "Direct explanations, third-party review directories, clean brand facts",
              "Verify OAI-SearchBot access in robots.txt and Cloudflare WAF",
            ],
            [
              "Perplexity AI",
              "PerplexityBot index + real-time Perplexity-User fetch",
              "Recent timestamps, clear citations, comparison breakdowns, technical docs",
              "Covered in detail in our Perplexity AI ranking factors guide",
            ],
          ],
        },
      },
      {
        id: "practical-steps",
        heading: "Four High-Leverage Steps for SEO and AI Search Together",
        paragraphs: [
          "Instead of chasing fragile prompts, apply four grounded optimizations that improve both Google SEO and AI answer visibility simultaneously:",
        ],
        bullets: [
          "Verify crawler access and HTML parity: ensure critical headlines, pricing, capabilities, and FAQs render on the server cleanly and read our [Perplexity ranking factors breakdown](/blogs/perplexity-ai-ranking-factors) on bot permissions.",
          "Write answer-first sections: answer 'what it is', 'who it fits', and 'what it excludes' clearly in the opening sentences under question-shaped H2 headings.",
          "Align entity identity everywhere: match your brand name, HQ location, services, and profiles via [connected Schema.org entity SEO](/blogs/entity-graph-optimization-geo).",
          "Build third-party corroboration: strengthen verified B2B profiles (LinkedIn, Clutch, GoodFirms, Crunchbase) and industry mentions—AI models cross-check off-site consensus.",
        ],
      },
      {
        id: "realistic-tracking",
        heading: "Measuring Visibility in AI Without Exaggeration",
        paragraphs: [
          "Because AI answers are non-deterministic—changing wording based on user geography, follow-up context, and live index updates—tracking requires a structured routine. Follow our [brand tracking methodology for ChatGPT, Perplexity, and Gemini](/blogs/brand-tracking-chatgpt-perplexity-gemini), monitor referral logs cleanly, and connect SEO work directly to qualified website leads via [Technavia's case studies](/case-studies).",
        ],
      },
    ],
    faqs: [
      {
        question: "How can I make my website visible in ChatGPT and other AI search engines?",
        answer:
          "Ensure OAI-SearchBot and PerplexityBot are permitted in robots.txt, deliver core service copy in clean server-rendered HTML, answer real buyer questions directly with clear tables and definitions, and maintain consistent profiles across Clutch, LinkedIn, and reputable directories.",
      },
      {
        question: "Does SEO for AI search replace standard Google SEO?",
        answer:
          "No. Google Search Central confirms that its AI Overviews build directly on traditional search indexing and quality signals, while external AI search tools still depend heavily on crawlable web pages and off-site authority.",
      },
      {
        question: "How long does it take to see visibility improvements in AI search?",
        answer:
          "Fixing crawl blocks and brand-entity confusion can improve how accurately tools summarize your brand within weeks of re-crawling, whereas competing for unbranded category citations typically builds over sustained months alongside authority growth.",
      },
      {
        question: "Can Technavia help improve both our Google rankings and AI visibility?",
        answer:
          "Yes. Our monthly Search Growth Partnership integrates technical SEO, AEO question clarity, GEO entity signals, ethical backlinks, and ongoing prompt-set testing under one coordinated plan.",
      },
    ],
    sources: [
      {
        title: "AI features and your website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Overview of OpenAI crawlers",
        publisher: "OpenAI Documentation",
        url: "https://platform.openai.com/docs/bots",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Perplexity Crawlers Documentation",
        publisher: "Perplexity AI",
        url: "https://docs.perplexity.ai/guides/bots",
        retrievedDate: "2026-12-09",
      },
    ],
};

// =========================================================================
// 6. CLUSTER 5 UPGRADE (REPLACES THIN entity-graph-optimization-geo)
// =========================================================================
export const UPGRADED_ENTITY_GRAPH_OPTIMIZATION_GEO: ArticleItem = {
    slug: "entity-graph-optimization-geo",
    status: "published",
    type: "Guide",
    category: "AI Visibility",
    date: "August 2025",
    lastUpdated: "December 9, 2026",
    publishedIso: "2025-08-01",
    updatedIso: "2026-12-09",
    readTime: "7 min read",
    title: "Entity SEO: Increase Brand Visibility With SEO",
    subtitle:
      "How to increase entity visibility using SEO, connected Schema.org @id graphs, Knowledge Graph disambiguation, and off-site profile parity.",
    excerpt:
      "How to increase entity visibility using SEO, connected Schema.org @id graphs, Knowledge Graph alignment, and consistent off-site brand profiles.",
    coverImage: "/images/case-studies/night_pipeline.webp",
    coverImageAlt:
      "Connected Schema.org @id entity graph linking Organization, WebSite, Service, and Article nodes",
    tags: [
      "Entity SEO",
      "Increase Entity Visibility",
      "Schema.org @id",
      "Knowledge Graph",
      "GEO",
    ],
    author: {
      name: "Technavia Technology",
      role: "Search & Entity Architecture",
    },
    keyTakeaways: [
      "Entity SEO shifts optimization from isolated keyword strings to unambiguous real-world entities—connecting your company name, location, services, and proof via clean Schema.org `@id` references.",
      "Disambiguation matters immediately when multiple businesses share similar names: clear visible descriptions plus `disambiguatingDescription` and `sameAs` arrays prevent search engines and AI models from blending entities together.",
      "Disconnected JSON-LD snippets on individual pages force machines to guess relationships; linking `Service`, `Offer`, `Article`, and `FAQPage` nodes back to persistent `#organization` and `#website` URIs creates a coherent entity graph.",
      "Google Search Central stresses that structured data never replaces visible page quality—markup must accurately reflect what humans read on the page.",
    ],
    content: [],
    sections: [
      {
        id: "what-is-entity-seo",
        heading: "What Is Entity SEO and Why Do AI Systems Rely on It?",
        paragraphs: [
          "Search engines and large language models operate on entities—distinct organizations, people, places, services, and concepts—rather than isolated keyword phrases alone. When a brand's name overlaps with unrelated companies or its website uses vague descriptions, both Google and AI search platforms hesitate before recommending or summarizing it.",
          "To increase entity visibility with SEO, a business needs two synchronized layers: unambiguous plain-English identity on visible web pages ([About](/about) and [Services](/services/seo)), and clean machine-readable JSON-LD structured data connecting those pages back to verified public profiles.",
        ],
      },
      {
        id: "how-to-increase-entity-visibility",
        heading: "How to Increase Entity Visibility Using SEO (Step by Step)",
        paragraphs: [
          "Follow this five-step engineering process to turn fragmented mentions into a clear, consistent brand entity:",
        ],
        bullets: [
          "Standardize your canonical entity facts: lock down one official business name, primary domain, headquarters city, phone/email, and core service categories across your entire site footer, About page, and legal/schema metadata.",
          "Use disambiguating context where names collide: for example, Technavia Technology explicitly clarifies its location (Surat, Gujarat, India) and service scope (SEO, AEO, GEO, Websites & AI Automation) so search engines never confuse it with unrelated similarly named entities.",
          "Connect an interconnected Schema.org `@id` graph: link `#website`, `#organization`, `Service`, `OfferCatalog`, `Article`/`BlogPosting`, and `BreadcrumbList` nodes via stable URIs instead of emitting orphan JSON blocks.",
          "Verify `sameAs` profile parity: ensure LinkedIn, Crunchbase, Clutch, GoodFirms, and official social handles display matching domain links, company names, and service descriptions.",
          "Reinforce topic authority internally: link supporting guides (such as [how Search Growth integrates with website engineering](/services/web-development), [off-page SEO citations](/blogs/how-to-do-off-page-seo), and [Google Business Profile optimization](/blogs/google-business-profile-seo-guide)) back to core hubs with natural descriptive anchors.",
        ],
        chartSvg: {
          title: "Connected Schema.org @id Entity Graph Pattern",
          caption:
            "How Technavia links #organization, #website, Services, Pricing Offers, and BlogPosting nodes cleanly across JSON-LD.",
          source: "Technavia JsonLd Architecture (src/components/seo/JsonLd.tsx)",
          svgMarkup: `<svg viewBox="0 0 740 250" width="100%" role="img" aria-label="Diagram showing Organization #organization node connected to #website, sameAs profiles, Service nodes, and Article nodes via @id" xmlns="http://www.w3.org/2000/svg">
  <rect x="0" y="0" width="740" height="250" rx="16" fill="#0B0D10" />
  <rect x="245" y="18" width="250" height="58" rx="12" fill="#14161A" stroke="#D4F542" stroke-width="2" />
  <text x="370" y="42" text-anchor="middle" fill="#D4F542" font-family="monospace" font-size="11" font-weight="bold">CORE BRAND ENTITY</text>
  <text x="370" y="62" text-anchor="middle" fill="#F8F8F5" font-family="sans-serif" font-size="13" font-weight="600">/#organization (Organization + Service)</text>

  <line x1="295" y1="76" x2="125" y2="146" stroke="#D4F542" stroke-width="1.8" />
  <line x1="370" y1="76" x2="370" y2="146" stroke="#38BDF8" stroke-width="1.8" />
  <line x1="445" y1="76" x2="615" y2="146" stroke="#D4F542" stroke-width="1.8" />

  <rect x="24" y="148" width="202" height="78" rx="12" fill="#14161A" stroke="rgba(255,255,255,0.16)" />
  <text x="125" y="174" text-anchor="middle" fill="#D4F542" font-family="monospace" font-size="11">sameAs PROFILES</text>
  <text x="125" y="196" text-anchor="middle" fill="#A8B0BC" font-family="sans-serif" font-size="12">LinkedIn · Crunchbase</text>
  <text x="125" y="214" text-anchor="middle" fill="#A8B0BC" font-family="sans-serif" font-size="12">Clutch · GoodFirms · Social</text>

  <rect x="260" y="148" width="220" height="78" rx="12" fill="#14161A" stroke="#38BDF8" stroke-opacity="0.5" />
  <text x="370" y="174" text-anchor="middle" fill="#7DD3FC" font-family="monospace" font-size="11">SERVICES &amp; OFFERS</text>
  <text x="370" y="196" text-anchor="middle" fill="#F8F8F5" font-family="sans-serif" font-size="12">SEO/AEO/GEO · Web · AI</text>
  <text x="370" y="214" text-anchor="middle" fill="#A8B0BC" font-family="sans-serif" font-size="12">provider → /#organization</text>

  <rect x="514" y="148" width="202" height="78" rx="12" fill="#14161A" stroke="rgba(255,255,255,0.16)" />
  <text x="615" y="174" text-anchor="middle" fill="#D4F542" font-family="monospace" font-size="11">EDITORIAL &amp; SITE GRAPH</text>
  <text x="615" y="196" text-anchor="middle" fill="#A8B0BC" font-family="sans-serif" font-size="12">BlogPosting &amp; Case Studies</text>
  <text x="615" y="214" text-anchor="middle" fill="#A8B0BC" font-family="sans-serif" font-size="12">publisher + isPartOf → #website</text>
</svg>`,
        },
      },
      {
        id: "disconnected-vs-connected",
        heading: "Connected Entity Graphs vs Disconnected Schema Snippets",
        paragraphs: [
          "The table below contrasts weak boilerplate markup with entity-grade Schema implementation:",
        ],
        table: {
          caption: "Entity Graph Engineering Checklist",
          headers: ["Element", "Weak Isolated Markup", "Connected Entity SEO Graph"],
          rows: [
            [
              "Organization Reference",
              "Repeated inline publisher names on each page without an @id",
              "One persistent https://domain/#organization URI referenced across pages",
            ],
            [
              "Name Disambiguation",
              "Generic tagline leaving similar company names ambiguous",
              "Explicit disambiguatingDescription + verified HQ PostalAddress + sameAs links",
            ],
            [
              "Service & Pricing Links",
              "Marketing claims unlinked from schema Service entities",
              "Service + OfferCatalog + UnitPriceSpecification matching visible prices",
            ],
            [
              "Dates & Authorship",
              "Human text months ('November 2025') without ISO strings",
              "Validated ISO-8601 datePublished & dateModified linked to publisher @id",
            ],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "How do I increase entity visibility with SEO without a Wikipedia page?",
        answer:
          "Most B2B companies do not qualify for Wikipedia initially, and you do not need one to clarify your entity. Focus on consistent brand facts on your own site, an interconnected Schema.org @id graph, verified listings across LinkedIn, Crunchbase, Clutch, and GoodFirms, and credible third-party industry citations.",
      },
      {
        question: "Does Schema markup alone put my business into Google's Knowledge Graph?",
        answer:
          "No. Schema markup is a machine-readable hint that clarifies relationships and removes ambiguity, while actual entity confidence grows through real brand searches, consistent external directories, editorial mentions, and authoritative content.",
      },
      {
        question: "What happens if my website and directory profiles describe different services?",
        answer:
          "Conflicting company names, old addresses, or contradictory service descriptions lower trust for both Google and generative AI platforms—causing outdated descriptions or hesitating recommendations. Auditing and aligning your off-site footprint resolves this cleanly.",
      },
      {
        question: "Can Technavia audit and rebuild our Organization and Service JSON-LD graph?",
        answer:
          "Yes. Entity audits, `@id` Schema.org restructuring, metadata tightening, and external profile alignment are core components of our monthly Search Growth Partnership.",
      },
    ],
    sources: [
      {
        title: "Introduction to structured data markup in Google Search",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Organization structured data guidelines",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/organization",
        retrievedDate: "2026-12-09",
      },
      {
        title: "Schema.org Organization & Service Specifications",
        publisher: "Schema.org",
        url: "https://schema.org/Organization",
        retrievedDate: "2026-12-09",
      },
    ],
};
