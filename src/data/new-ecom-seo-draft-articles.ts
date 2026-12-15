import type { ArticleItem } from "@/lib/data";

/**
 * Draft Batch 2 (C4-C6): Off-Page SEO Step-by-Step, Ecommerce Website SEO, and Shopify SEO Guide.
 * Staged exclusively in DRAFT_ARTICLES (/blogs/drafts/[slug], noindex) until user approves publishing.
 */
export const NEW_SEO_DRAFT_ARTICLES_BATCH_2: ArticleItem[] = [
  // =========================================================================
  // C4. HOW TO DO OFF-PAGE SEO STEP BY STEP
  // =========================================================================
  {
    slug: "how-to-do-off-page-seo",
    status: "published",
    type: "Playbook",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 15, 2026",
    publishedIso: "2026-12-15",
    updatedIso: "2026-12-15",
    readTime: "8 min read",
    title: "How to Do Off-Page SEO Step-by-Step",
    seoTitle: "How to Do Off-Page SEO Step-by-Step (Playbook) | Technavia",
    subtitle:
      "Build authority outside your domain through backlink audits, competitor gap research, useful linkable assets, digital PR, and real brand mentions—without link spam.",
    excerpt:
      "Build authority step-by-step with off-page SEO: backlink audits, competitor link gaps, digital PR, unlinked brand mentions, and external trust signals.",
    seoDescription:
      "Build authority step-by-step with off-page SEO: backlink audits, competitor link gaps, digital PR, unlinked brand mentions, and external trust signals.",
    coverImage: "/images/blog/off-page-seo-cover.webp",
    coverImageAlt:
      "Orbital dark-tech authority nodes sending bright cyan and chartreuse bridge threads toward a faceted sphere representing off-page SEO and brand trust",
    tags: [
      "Off-Page SEO",
      "Link Building",
      "Digital PR",
      "Brand Mentions",
      "E-E-A-T",
      "Entity Authority",
    ],
    author: {
      name: "Technavia Technology",
      role: "Authority & Search Strategy",
    },
    keyTakeaways: [
      "**Off-page SEO is external proof, not just clickable links:** Backlinks, unlinked brand mentions, verified customer reviews, and niche forum discussions all reinforce authority across Google and AI engines.",
      "**Audit before outreach:** Inspect your existing backlink footprint and reverse-engineer reputable sources already linking to two or more direct competitors.",
      "**Create assets editors naturally want to cite:** Original guides, comparison tables, simple tools, and verified project breakdowns earn durable links far better than cold template requests.",
      "**Skip link farms and paid blasts:** Google ignores or penalizes manipulative link schemes that risk long-term domain trust.",
    ],
    content: [],
    sections: [
      {
        id: "on-page-vs-off-page",
        heading: "What Is Off-Page SEO (And Why Does It Still Matter)?",
        paragraphs: [
          "Off-page SEO includes every credible trust signal generated outside your own domain—backlinks from relevant publications, brand mentions in industry roundups, third-party review profiles, podcasts, and community discussions.",
          "Think of it this way: [on-page SEO fundamentals](/blogs/how-to-do-seo) tell search engines what your page is about, whereas off-page SEO proves that independent sources actually trust what you say. Because modern AI platforms cross-check external corroboration alongside Google Search rankings, real off-site reputation strengthens both surfaces simultaneously.",
        ],
        table: {
          caption: "Comparing On-Page, Technical, and Off-Page SEO Responsibilities",
          headers: ["SEO Discipline", "Where Work Happens", "Core Signals Built", "Main Purpose"],
          rows: [
            [
              "Technical SEO",
              "Server, codebase, sitemaps & templates",
              "Crawlability, speed, canonicals, structured data",
              "Ensure bots access and parse every page cleanly",
            ],
            [
              "On-Page SEO",
              "Visible headlines, copy, media & internal links",
              "Search-intent clarity, helpful depth, internal flow",
              "Help humans and bots match the right topic",
            ],
            [
              "Off-Page SEO",
              "External sites, directories, media & communities",
              "Relevant backlinks, reviews, PR & brand mentions",
              "Prove third-party credibility and authority",
            ],
          ],
        },
      },
      {
        id: "step-1-backlink-audit",
        heading: "Step 1: Audit Your Current Backlinks & Brand Search Presence",
        paragraphs: [
          "Before asking other websites to reference you, see where you stand right now. Open Google Search Console's **Links** report alongside a backlink explorer such as Ahrefs Webmaster Tools or Semrush to inspect how many unique **referring domains** point to your site.",
          "Look closely for two things: which of your existing pages naturally attract links, and whether any unnatural spam networks point aggressively at money pages. In most cases Google's automated spam systems ignore low-quality scraper directories automatically, so reserve Google's Disavow tool strictly for clear manual-action risks or paid link cleanups.",
        ],
      },
      {
        id: "step-2-competitor-link-gap",
        heading: "Step 2: Run a Competitor Link Gap (Replicate → Reproduce → Replace)",
        paragraphs: [
          "The fastest shortcut in off-page SEO is looking at which credible websites already link to multiple competitors in your space—especially directories, industry associations, partner ecosystems, and resource lists. If a curator links to three alternatives, they are naturally open to referencing another genuine solution.",
        ],
        chartSvg: {
          title: "Diagram · The 3-Track Competitor Link Gap Framework",
          caption:
            "Turn competitor backlink intelligence into practical outreach tracks without begging for random links.",
          source: "Ahrefs Link Intersect Methodology & Technavia Off-Page Workflow",
          svgMarkup: `<svg viewBox="0 0 720 220" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Three parallel tracks for link building: Replicate directories and profiles, Reproduce stronger resource assets, and Replace broken links">
  <title>Replicate, Reproduce, Replace Off-Page Framework</title>
  <desc>Three-column action diagram showing Track 1 Replicate directory and ecosystem citations, Track 2 Reproduce better guides and research assets, and Track 3 Replace dead broken outbound links.</desc>
  <rect x="16" y="20" width="218" height="170" rx="14" fill="#14161A" stroke="#D4F542" stroke-width="1.6" />
  <text x="32" y="46" font-size="11" font-weight="700" fill="#D4F542">TRACK 01 · REPLICATE</text>
  <text x="32" y="70" font-size="14" font-weight="700" fill="#F8F8F5">Shared Industry Profiles</text>
  <text x="32" y="94" font-size="11.5" fill="currentColor" opacity="0.8">• Verified trade directories</text>
  <text x="32" y="114" font-size="11.5" fill="currentColor" opacity="0.8">• Clutch / GoodFirms / G2</text>
  <text x="32" y="134" font-size="11.5" fill="currentColor" opacity="0.8">• Local business associations</text>
  <text x="32" y="154" font-size="11.5" fill="currentColor" opacity="0.8">• Vendor partner listings</text>

  <rect x="251" y="20" width="218" height="170" rx="14" fill="#14161A" stroke="#38BDF8" stroke-width="1.6" />
  <text x="267" y="46" font-size="11" font-weight="700" fill="#38BDF8">TRACK 02 · REPRODUCE</text>
  <text x="267" y="70" font-size="14" font-weight="700" fill="#F8F8F5">Better Reference Assets</text>
  <text x="267" y="94" font-size="11.5" fill="currentColor" opacity="0.8">• Updated benchmark studies</text>
  <text x="267" y="114" font-size="11.5" fill="currentColor" opacity="0.8">• Step-by-step interactive guides</text>
  <text x="267" y="134" font-size="11.5" fill="currentColor" opacity="0.8">• Clear original visual diagrams</text>
  <text x="267" y="154" font-size="11.5" fill="currentColor" opacity="0.8">• Real project case breakdowns</text>

  <rect x="486" y="20" width="218" height="170" rx="14" fill="#0B0D10" stroke="#A78BFA" stroke-width="1.6" />
  <text x="502" y="46" font-size="11" font-weight="700" fill="#A78BFA">TRACK 03 · REPLACE</text>
  <text x="502" y="70" font-size="14" font-weight="700" fill="#F8F8F5">Dead &amp; Broken Links</text>
  <text x="502" y="94" font-size="11.5" fill="currentColor" opacity="0.8">• Find 404 resources editors</text>
  <text x="510" y="110" font-size="11.5" fill="currentColor" opacity="0.8">still point to in guides</text>
  <text x="502" y="132" font-size="11.5" fill="currentColor" opacity="0.8">• Publish clean replacement</text>
  <text x="502" y="152" font-size="11.5" fill="currentColor" opacity="0.8">• Send a short helpful note</text>
</svg>`,
        },
      },
      {
        id: "step-3-linkable-assets-pr",
        heading: "Steps 3 & 4: Publish Citable Work, Claim Brand Mentions & Digital PR",
        paragraphs: [
          "Cold-emailing writers to link to an ordinary commercial service page almost never works because links do not help their readers. Instead, create genuinely useful guides, calculators, glossaries, or real case stories editors love referencing inside their articles.",
          "Whenever an external article, podcast note, or partner review mentions your brand name or quotes your team without hyperlinking back to your domain, send a polite thank-you email asking if they would add a clean reference link so readers can inspect your work.",
        ],
        bullets: [
          "**Answer journalist & roundup prompts:** Share concise, first-hand engineering or industry observations rather than generic AI-sounding filler paragraphs.",
          "**Turn real delivery into proof:** Case studies backed by reproducible screenshots earn citations far easier than abstract opinion pieces.",
          "**Anchor core brand profiles:** Connect consistent **sameAs** social links cleanly across your website schema—covered in our [Entity Graph GEO guide](/blogs/entity-graph-optimization-geo).",
        ],
      },
      {
        id: "step-5-proof-and-reviews",
        heading: "Step 5: Strengthen Reviews, Community Discussions & Observed Growth",
        paragraphs: [
          "Off-page trust also happens wherever buyers openly compare vendors: verified profiles built through [Google Business Profile SEO](/blogs/google-business-profile-seo-guide), B2B review directories (such as Clutch or GoodFirms), niche software communities, podcasts, and Reddit/forum threads where domain practitioners answer real user problems.",
          "Notice below how **Seravolve**, starting as a fresh D2C skincare domain from near-zero in **June 2026**, grew its domain authority (**DR 4.3 → 32**) alongside **1,200+ keywords** and **1,500+ monthly visits** by **October 2026** when clean technical storefront speed was paired with white-hat authority building. *(Inspect the full breakdown in our [Seravolve SEO case study](/results/seravolve-seo).)*",
        ],
        comparisonImages: {
          caption:
            "Verified Seravolve Ahrefs authority and organic progression from June 2026 baseline to October 2026 outcome.",
          before: {
            src: "/images/case-studies/seravolve-ahrefs-before.webp",
            alt: "Seravolve Ahrefs baseline in June 2026 showing DR 4.3, 1 keyword, and zero organic traffic",
            label: "JUNE 2026 BASELINE",
            metrics: "DR 4.3 · 1 Keyword · 0 Visits",
          },
          after: {
            src: "/images/case-studies/seravolve-ahrefs-after.webp",
            alt: "Seravolve Ahrefs outcome in October 2026 showing DR 32, 1.2K ranking keywords, and 1.5K monthly visits",
            label: "OCTOBER 2026 OUTCOME",
            metrics: "DR 32 · 1.2K KWs · 1.5K Visits",
          },
        },
        callout: {
          tone: "lime",
          title: "Want Structured Authority & On-Site SEO Managed Together?",
          body: "Links work hardest when every landing page clearly matches buyer intent. Compare Technavia's [monthly Search Growth plans](/pricing) starting at ₹25,000/month or explore our [Search Growth Partnership](/services/seo).",
        },
      },
      {
        id: "off-page-traps-to-avoid",
        heading: "Off-Page Traps to Avoid (Link Mills, PBNs & Fake Packages)",
        paragraphs: [
          "Avoid ultra-cheap \"500 high-DA backlinks for ₹2,000\" listings. Automated blog comments, Private Blog Networks (PBNs), and irrelevant guest-post farms leave obvious link-graph footprints that Google's link-spam systems discount or penalize.",
        ],
        table: {
          caption: "Sustainable White-Hat Authority vs. Risky Link Shortcuts",
          headers: ["Approach", "How It Builds Signals", "Risk Level", "Long-Term Business Value"],
          rows: [
            [
              "Original guides, data & tools + PR outreach",
              "Real editors reference helpful pages voluntarily",
              "None (Google-endorsed)",
              "Compounds domain trust & referral enquiries",
            ],
            [
              "Verified directories, reviews & partner citations",
              "Accurate profiles across legitimate industry ecosystems",
              "None",
              "Improves entity disambiguation & buyer trust",
            ],
            [
              "Bulk automated directories & paid PBN blasts",
              "Mass exact-match links on low-quality orphan domains",
              "High (ignored or penalized)",
              "Zero qualified traffic and risky recovery costs",
            ],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "Are unlinked brand mentions useful for off-page SEO?",
        answer:
          "Yes. While clickable editorial links pass traditional link equity directly, consistent unlinked brand mentions across reputable sites, reviews, and forums help search engines and AI models recognize brand authority and context.",
      },
      {
        question: "Which matters more: on-page SEO or off-page SEO?",
        answer:
          "Neither replaces the other. On-page SEO determines which queries a page is relevant for and how effectively visitors convert, while off-page SEO builds external credibility so competitive pages actually outrank similar rivals.",
      },
      {
        question: "Should I buy backlinks to rank faster?",
        answer:
          "No. Buying or exchanging links specifically to manipulate rankings violates Google Search Essentials Spam Policies and can neutralize progress overnight. Focus investment on linkable resources, digital PR, reviews, and genuine ecosystem partnerships.",
      },
      {
        question: "How can I check which sites link to my website right now?",
        answer:
          "Open Google Search Console and navigate to Links -> External links -> Top linking sites, or inspect free referring-domain summaries in Ahrefs Webmaster Tools.",
      },
    ],
    sources: [
      {
        title: "Spam Policies for Google Web Search (Link Spam)",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/essentials/spam-policies#link-spam",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Easy Off-Page SEO Checklist (5 Steps)",
        publisher: "Ahrefs Blog",
        url: "https://ahrefs.com/blog/off-page-seo-checklist/",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Off-Page SEO Checklist: Top 8 Tips",
        publisher: "Semrush",
        url: "https://www.semrush.com/blog/off-page-seo-checklist/",
        retrievedDate: "2026-12-15",
      },
      {
        title: "What Is Off-Page SEO?",
        publisher: "Moz Learn",
        url: "https://moz.com/learn/seo/off-site-seo",
        retrievedDate: "2026-12-15",
      },
    ],
  },

  // =========================================================================
  // C5. HOW TO DO ECOMMERCE WEBSITE SEO
  // Merges: how to do seo for ecommerce website / how to improve seo of ecommerce website / how to do ecommerce website seo
  // =========================================================================
  {
    slug: "ecommerce-seo-guide",
    status: "published",
    type: "Ecommerce Guide",
    category: "Web Engineering",
    date: "December 2026",
    lastUpdated: "December 15, 2026",
    publishedIso: "2026-12-15",
    updatedIso: "2026-12-15",
    readTime: "9 min read",
    title: "How to Do Ecommerce Website SEO: Architecture, Speed & AI Search",
    seoTitle: "How to Do Ecommerce Website SEO: Step-by-Step | Technavia",
    subtitle:
      "Structure categories, control faceted filters, write original product copy, implement Product schema, and grow non-paid sales across Google and AI shopping engines.",
    excerpt:
      "Improve ecommerce website SEO across store architecture, faceted filters, category and product copy, Product schema, and AI shopping discovery.",
    seoDescription:
      "Improve ecommerce website SEO across store architecture, faceted filters, category and product copy, Product schema, and AI shopping discovery.",
    coverImage: "/images/blog/ecommerce-seo-cover.webp",
    coverImageAlt:
      "Isometric dark-tech modular product shelves illuminated with lime and sky-blue lines representing ecommerce website SEO architecture",
    tags: [
      "Ecommerce SEO",
      "Category Page SEO",
      "Faceted Navigation",
      "Product Schema",
      "Core Web Vitals",
      "Online Store SEO",
    ],
    author: {
      name: "Technavia Technology",
      role: "Ecommerce Architecture & SEO",
    },
    keyTakeaways: [
      "**Category pages carry your broadest commercial upside:** Most online stores starve collection/category pages of descriptive copy while wasting blog energy on generic topics.",
      "**Keep every high-priority product within 3 clicks of the homepage:** Flat architecture spreads authority efficiently without orphaned SKUs.",
      "**Control filter URLs aggressively:** Unchecked color, size, and price filters multiply thousands of near-duplicate pages that exhaust Googlebot crawl budget.",
      "**Feed structured data into Shopping and AI discovery:** Complete `Product` + `Offer` + review schema pairs cleanly with Google Merchant Center and AI assistant citations.",
    ],
    content: [],
    sections: [
      {
        id: "ecommerce-page-roles",
        heading: "Why Ecommerce SEO Works Differently Than Standard Website SEO",
        paragraphs: [
          "Running an online store changes what ranks and why it converts. Instead of optimizing ten service pages or fifty blog posts, ecommerce teams manage hundreds or thousands of dynamically generated URLs—homepages, main categories, sub-collections, filter views, individual product pages (PDPs), and buying guides.",
          "Each page type serves one clear buyer stage. Mixing up their roles leads to category pages fighting product pages for identical keywords or thin filter pages bloating Google's index.",
        ],
        table: {
          caption: "The 4 Page Layers in an Ecommerce SEO Strategy",
          headers: ["Store Page Type", "Target Buyer Search", "Primary Role", "Key Optimization Focus"],
          rows: [
            [
              "Homepage",
              "Brand queries + core store identity",
              "Distribute authority down to top categories",
              "Fast LCP hero, clean category links, brand schema",
            ],
            [
              "Category / Collection Pages",
              "Broad buying terms (\"men's linen shirts\")",
              "Capture highest-volume transactional searches",
              "Helpful intro copy, sub-category links, FAQ block",
            ],
            [
              "Product Pages (PDPs)",
              "Exact model/spec searches (\"unscented niacinamide serum 30ml\")",
              "Convert high-intent shoppers ready to check out",
              "Original benefits, crisp images, Product/Offer JSON-LD",
            ],
            [
              "Buying Guides & Comparisons",
              "Early research (\"how to layer vitamin c and niacinamide\")",
              "Attract top-funnel search & backlinks",
              "Direct answers linking straight into categories/PDPs",
            ],
          ],
        },
      },
      {
        id: "flat-store-architecture",
        heading: "Step 1: Build a Flat, 3-Click Store Architecture",
        paragraphs: [
          "Search crawlers discover important products faster—and pass stronger authority—when critical category and product hubs sit within **three clicks of your homepage**. Deep nested folders buried six levels down rarely receive crawl priority or internal link equity.",
          "Keep navigation top menus organized cleanly around how real buyers shop (**Brand → Category → Subcategory → Product**), backed by clickable **breadcrumb navigation** (`Home / Skincare / Serums / ...`) on every template. *Running specifically on Shopify? Read our dedicated [Shopify SEO guide](/blogs/shopify-seo-guide) covering collection URLs and Liquid quirks, or explore our [Seravolve storefront engineering case study](/results/seravolve).*",
        ],
        chartSvg: {
          title: "Diagram · Flat 3-Click Ecommerce Taxonomy & Internal Equity Flow",
          caption:
            "Every key collection and top product stays reachable in 3 clicks while blogs funnel authority back into commercial categories.",
          source: "Google Search Central Ecommerce Structure Guidelines",
          svgMarkup: `<svg viewBox="0 0 720 265" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Ecommerce hierarchy chart connecting Homepage in Click 0 to Main Categories in Click 1, Subcategories in Click 2, and Product Pages in Click 3, with buying guides feeding categories">
  <title>Flat 3-Click Ecommerce Architecture Diagram</title>
  <desc>Tree diagram demonstrating clean store URL depth from Homepage to Categories, Subcategories, and Product Pages plus supporting Buying Guides linking horizontally to Categories.</desc>
  <rect x="275" y="14" width="170" height="44" rx="10" fill="#14161A" stroke="#D4F542" stroke-width="1.8" />
  <text x="360" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#D4F542">HOMEPAGE</text>
  <text x="360" y="49" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">Click 0 · Root Authority</text>

  <line x1="360" y1="58" x2="155" y2="90" stroke="#D4F542" stroke-opacity="0.55" stroke-width="1.5" />
  <line x1="360" y1="58" x2="360" y2="90" stroke="#D4F542" stroke-opacity="0.55" stroke-width="1.5" />
  <line x1="360" y1="58" x2="565" y2="90" stroke="#A78BFA" stroke-opacity="0.65" stroke-dasharray="4 3" stroke-width="1.5" />

  <rect x="65" y="90" width="180" height="46" rx="10" fill="#14161A" stroke="#38BDF8" stroke-width="1.5" />
  <text x="155" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F8F8F5">CATEGORY HUB A</text>
  <text x="155" y="126" text-anchor="middle" font-size="10" fill="#38BDF8">Click 1 · Primary Keywords</text>

  <rect x="270" y="90" width="180" height="46" rx="10" fill="#14161A" stroke="#38BDF8" stroke-width="1.5" />
  <text x="360" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F8F8F5">CATEGORY HUB B</text>
  <text x="360" y="126" text-anchor="middle" font-size="10" fill="#38BDF8">Click 1 · Primary Keywords</text>

  <rect x="475" y="90" width="180" height="46" rx="10" fill="#0B0D10" stroke="#A78BFA" stroke-width="1.5" />
  <text x="565" y="111" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F8F8F5">BUYING GUIDES</text>
  <text x="565" y="126" text-anchor="middle" font-size="10" fill="#A78BFA">Informational + Links In ↓</text>

  <path d="M475,113 L454,113" stroke="#A78BFA" stroke-width="1.8" />
  <line x1="155" y1="136" x2="95" y2="168" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.4" />
  <line x1="155" y1="136" x2="215" y2="168" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.4" />
  <line x1="360" y1="136" x2="360" y2="168" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.4" />

  <rect x="24" y="168" width="142" height="42" rx="8" fill="#0B0D10" stroke="currentColor" stroke-opacity="0.2" />
  <text x="95" y="187" text-anchor="middle" font-size="11" font-weight="600" fill="#F8F8F5">Sub-Category 1</text>
  <text x="95" y="201" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.65">Click 2 · Spec Modifier</text>

  <rect x="176" y="168" width="142" height="42" rx="8" fill="#0B0D10" stroke="currentColor" stroke-opacity="0.2" />
  <text x="247" y="187" text-anchor="middle" font-size="11" font-weight="600" fill="#F8F8F5">Sub-Category 2</text>
  <text x="247" y="201" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.65">Click 2 · Spec Modifier</text>

  <rect x="330" y="168" width="160" height="42" rx="8" fill="#0B0D10" stroke="#22C55E" stroke-opacity="0.5" />
  <text x="410" y="187" text-anchor="middle" font-size="11" font-weight="600" fill="#F8F8F5">Product Pages (PDPs)</text>
  <text x="410" y="201" text-anchor="middle" font-size="9.5" fill="#22C55E">Click 2–3 · SKU Checkout</text>

  <text x="360" y="244" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.55">Breadcrumb trails link PDPs cleanly back up to Sub-Categories and Category Hubs.</text>
</svg>`,
        },
      },
      {
        id: "keyword-research-and-on-page",
        heading: "Steps 2 & 3: Map Keywords and Optimize Categories & Product Pages",
        paragraphs: [
          "Avoid dumping identical supplier text onto 500 SKUs—search engines filter duplicate manufacturer descriptions aggressively. Write concise, helpful copy tailored to what buyers actually check before paying.",
        ],
        bullets: [
          "**Keyword research with real buyer language:** Pull exact phrases from marketplace autocomplete suggestions, customer support chats, and Google Search Console query exports.",
          "**Category copy placement:** Add one crisp 2-sentence headline summary above the product grid (so phones still see products quickly!) and place deeper buying guidance + comparison FAQs below the product grid.",
          "**Original PDP specifics:** Include clear dimensions, ingredients/materials, care steps, compatibility notes, descriptive image file names and **alt** attributes, plus genuine customer reviews.",
          "**Templated metadata done carefully:** Dynamic templates help large catalogs scale title tags safely (`[Product Name] — [Key Spec] | Brand`), provided you customize top-revenue categories by hand.",
        ],
        image: {
          src: "/images/case-studies/features/seravolve-feat-1-quiz.webp",
          alt: "Interactive skincare diagnostic quiz built into Seravolve storefront to connect buyer questions directly with matching products",
          caption:
            "Real example from Technavia's Seravolve storefront build: matching user intent interactively rather than leaving shoppers stranded inside crowded filter grids.",
        },
      },
      {
        id: "technical-faceted-filters-and-stock",
        heading: "Step 4: Tame Faceted Navigation, Out-of-Stock SKUs & Speed",
        paragraphs: [
          "Store filters—size, color, price range, sort-by-newest—are the single biggest technical SEO leak in ecommerce. Left unchecked, clicking three filters in different orders creates thousands of thin near-duplicate parameter URLs (`?color=black&size=m&sort=asc`) that drain crawl capacity.",
        ],
        chartSvg: {
          title: "Diagram · Faceted Filter Indexation Decision Tree",
          caption:
            "Index only clean static URLs that match real keyword demand; keep sort and multi-filter noise out of the index.",
          source: "Google Search Central Managing Faceted Navigation",
          svgMarkup: `<svg viewBox="0 0 720 215" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Decision tree for ecommerce filter URLs showing whether to make them clean static pages or block/canonicalize them">
  <title>Faceted Filter Crawl Decision Tree</title>
  <desc>Flowchart checking whether a store filter combination holds sustained search demand, branching into clean indexable category URL vs canonical/noindex parameter blocking.</desc>
  <rect x="20" y="72" width="185" height="68" rx="12" fill="#14161A" stroke="#D4F542" stroke-width="1.6" />
  <text x="112" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F8F8F5">Filter / Sort URL</text>
  <text x="112" y="118" text-anchor="middle" font-size="10.5" fill="#D4F542">?color= &amp;size= &amp;sort=</text>

  <line x1="205" y1="106" x2="250" y2="106" stroke="currentColor" stroke-opacity="0.4" stroke-width="1.5" />
  <rect x="250" y="64" width="175" height="84" rx="12" fill="#0B0D10" stroke="#38BDF8" stroke-width="1.5" />
  <text x="337" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#38BDF8">REAL SEARCH DEMAND?</text>
  <text x="337" y="114" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">Do buyers actively</text>
  <text x="337" y="130" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.8">search this combo?</text>

  <line x1="425" y1="84" x2="478" y2="54" stroke="#22C55E" stroke-width="1.6" />
  <text x="450" y="60" font-size="10" font-weight="700" fill="#22C55E">YES</text>
  <rect x="480" y="18" width="222" height="74" rx="12" fill="#14161A" stroke="#22C55E" stroke-width="1.5" />
  <text x="496" y="42" font-size="11" font-weight="700" fill="#22C55E">DEDICATED SUB-COLLECTION</text>
  <text x="496" y="60" font-size="10.5" fill="currentColor" opacity="0.82">Clean static slug, custom H1,</text>
  <text x="496" y="76" font-size="10.5" fill="currentColor" opacity="0.82">self-canonical &amp; in sitemap.</text>

  <line x1="425" y1="126" x2="478" y2="156" stroke="#F87171" stroke-width="1.6" />
  <text x="450" y="154" font-size="10" font-weight="700" fill="#F87171">NO</text>
  <rect x="480" y="118" width="222" height="78" rx="12" fill="#0B0D10" stroke="#F87171" stroke-opacity="0.6" stroke-width="1.5" />
  <text x="496" y="142" font-size="11" font-weight="700" fill="#F87171">KEEP OUT OF INDEX</text>
  <text x="496" y="160" font-size="10.5" fill="currentColor" opacity="0.82">Canonical to base category,</text>
  <text x="496" y="176" font-size="10.5" fill="currentColor" opacity="0.82">noindex or robots parameter rule.</text>
</svg>`,
        },
        table: {
          caption: "How to Handle Inventory & Stock Changes Without Losing Search Equity",
          headers: ["Inventory Status", "Recommended SEO Action", "Why It Works"],
          rows: [
            [
              "Temporarily Out of Stock",
              "Keep page live `200 OK`, label clearly, add restock alert & similar alternatives",
              "Preserves existing backlinks and Search rankings until stock returns",
            ],
            [
              "Discontinued SKU (Direct Replacement Exists)",
              "`301` redirect old product URL to the upgraded model or closest sub-category",
              "Passes accumulated authority and prevents shoppers hitting dead ends",
            ],
            [
              "Discontinued SKU (No Replacement)",
              "Remove internal links and return clean `404` or `410 Gone`",
              "Allows search engines to drop dead inventory cleanly from index",
            ],
          ],
        },
      },
      {
        id: "schema-merchant-center-ai",
        heading: "Steps 5 & 6: Structured Data, Feeds, Conversion Speed & Links",
        paragraphs: [
          "Complete **Product JSON-LD schema** (`price`, `priceCurrency`, `availability`, `AggregateRating`, shipping and return policies) helps Google verify product eligibility for rich visual snippets and Merchant Center free listings—and gives AI assistants clean attributes when comparing options in **ChatGPT, Perplexity, or Google AI Mode**.",
          "Need an experienced team to fix technical catalog leaks, boost page speed, and scale organic revenue across your store? Explore our [Website Development & Storefront Engineering service](/services/web-development), review [monthly optimization packages on Pricing](/pricing), or inspect our [Seravolve live store & SEO proof](/results/seravolve-seo).",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does ecommerce SEO take to show revenue impact?",
        answer:
          "Technical cleanup and internal linking tweaks on existing categories can yield ranking improvements within weeks, whereas scaling competitive non-branded categories and domain authority typically compounds across 3 to 6+ months depending on niche competition and catalog hygiene.",
      },
      {
        question: "Should an ecommerce store write blog posts or optimize category pages first?",
        answer:
          "Optimize category and top product pages first. Commercial categories capture buyers ready to purchase today, whereas informational blogs support top-of-funnel discovery and feed internal authority upward into those categories.",
      },
      {
        question: "Does Core Web Vitals speed directly help ecommerce conversion rates?",
        answer:
          "Yes—fast Largest Contentful Paint (LCP) and low Interaction to Next Paint (INP) reduce checkout abandonment on mobile connections while helping search engines crawl deeper inventories reliably.",
      },
      {
        question: "How do out-of-stock products avoid hurting SEO?",
        answer:
          "Never delete or suddenly 404 temporarily out-of-stock pages that already earn traffic or backlinks. Keep the URL live with an expected restock indicator and link related alternatives cleanly.",
      },
    ],
    sources: [
      {
        title: "Ecommerce Best Practices in Google Search",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Product Structured Data & Merchant Listings",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/appearance/structured-data/product",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Ecommerce SEO: 8 Steps to Grow Visibility in Search and AI",
        publisher: "Semrush",
        url: "https://www.semrush.com/blog/ecommerce-seo/",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Ecommerce SEO: A Beginner's Guide",
        publisher: "Ahrefs Blog",
        url: "https://ahrefs.com/blog/ecommerce-seo/",
        retrievedDate: "2026-12-15",
      },
    ],
  },

  // =========================================================================
  // C6. HOW TO DO SEO FOR A SHOPIFY WEBSITE
  // Keyword: how to do seo for shopify website
  // =========================================================================
  {
    slug: "shopify-seo-guide",
    status: "published",
    type: "Platform Guide",
    category: "Web Engineering",
    date: "December 2026",
    lastUpdated: "December 15, 2026",
    publishedIso: "2026-12-15",
    updatedIso: "2026-12-15",
    readTime: "8 min read",
    title: "How to Do SEO for a Shopify Website Beyond Default Settings",
    seoTitle: "How to Do SEO for a Shopify Website (2026) | Technavia",
    subtitle:
      "What Shopify automates automatically, where Liquid themes create hidden duplicate links and script bloat, and how we built Seravolve's Shopify store to rank and load fast.",
    excerpt:
      "Actionable Shopify SEO steps covering collection structure, canonical duplicates, robots.txt.liquid, Core Web Vitals speed, and schema markup.",
    seoDescription:
      "Actionable Shopify SEO steps covering collection structure, canonical duplicates, robots.txt.liquid, Core Web Vitals speed, and schema markup.",
    coverImage: "/images/blog/shopify-seo-cover.webp",
    coverImageAlt:
      "Minimal dark glass and brushed metallic modular blocks aligning on an obsidian grid with chartreuse lime speed lines representing Shopify SEO and storefront speed",
    tags: [
      "Shopify SEO",
      "Shopify Collections",
      "Canonical Tags",
      "robots.txt.liquid",
      "Shopify Speed",
      "D2C Ecommerce",
    ],
    author: {
      name: "Technavia Technology",
      role: "Shopify & Storefront Engineering",
    },
    keyTakeaways: [
      "**Shopify handles plumbing, not strategy:** Auto-generated sitemaps, SSL, and default canonicals help—but keyword hierarchy, collection copy, and speed depend entirely on you.",
      "**Inspect theme links for collection duplicates:** Legacy Shopify themes often link using `within: collection`, creating duplicate `/collections/.../products/...` paths unnecessarily.",
      "**Audit heavy third-party apps relentlessly:** Uninstalled Shopify apps frequently leave leftover JavaScript snippets inside `theme.liquid` that slow mobile Core Web Vitals.",
      "**Pair Merchant Center feeds with rich JSON-LD:** Sync clean pricing, stock, and return structured data across Google Shopping and organic listings.",
    ],
    content: [],
    sections: [
      {
        id: "shopify-auto-vs-manual",
        heading: "What Shopify Handles Automatically vs. What You Still Own",
        paragraphs: [
          "Shopify gives online brands a reliable hosted foundation out of the box—automatic HTTPS certificates, child XML sitemaps, basic canonical hints, and global CDN caching. However, treating those built-in defaults as a full SEO strategy leaves stores buried behind competitors who apply deeper [ecommerce SEO architecture](/blogs/ecommerce-seo-guide) and [step-by-step website SEO](/blogs/how-to-do-seo) across collections, speed, and product clarity.",
        ],
        table: {
          caption: "Shopify Native Automation vs. Store Owner & Developer Responsibilities",
          headers: ["What Shopify Automates Out of the Box", "What You Must Still Optimize Manually"],
          rows: [
            [
              "Auto-generates `/sitemap.xml` & child sitemaps",
              "Verify custom domain & submit sitemap cleanly in Google Search Console",
            ],
            [
              "Provides managed `robots.txt` defaults",
              "Customize `robots.txt.liquid` carefully if filter/search parameters bloat crawl budget",
            ],
            [
              "Adds default `<link rel=\"canonical\">` tags on products",
              "Fix theme Liquid links (`within: collection`) & prune thin `/collections/tag` indexation",
            ],
            [
              "Includes basic theme title & description fields",
              "Research commercial intent, write persuasive collection/product copy & FAQ blocks",
            ],
            [
              "Basic CDN image delivery",
              "Audit slow third-party apps, WebP sizing, INP responsiveness & full JSON-LD schema",
            ],
          ],
        },
      },
      {
        id: "shopify-setup-and-collections",
        heading: "Steps 1 & 2: Lock Your Domain, Search Console & Collection Hubs",
        paragraphs: [
          "Confirm inside **Settings → Domains** that your primary root domain is connected cleanly and your placeholder `.myshopify.com` subdomain redirects to it automatically. Connect **Google Search Console**, verify domain ownership, and submit `/sitemap.xml`, plus connect the official Google & YouTube channel to sync **Google Merchant Center** organic listings.",
          "Inside Shopify navigation, treat **Collection pages (`/collections/...`)** as your primary commercial ranking hubs rather than hiding keywords solely inside blog posts. Create focused collections matching how shoppers filter your catalog (such as skin concerns, materials, or gift bundles) while keeping every core collection reachable cleanly from your main header.",
        ],
      },
      {
        id: "shopify-duplicate-content-fix",
        heading: "Step 3: Fix Shopify's Internal Collection-Product Duplicate Trap",
        paragraphs: [
          "Shopify enforces fixed folder paths (`/collections/`, `/products/`, `/pages/`, `/blogs/`). One quirk inside older or heavily modified Shopify themes silently splits internal authority: generating product card URLs via `{{ product.url | within: collection }}` instead of plain `{{ product.url }}`.",
          "Even though Shopify adds a canonical tag pointing back to `/products/item-name`, forcing Googlebot to crawl five different `/collections/cat-a/products/item-name` internal URLs confuses internal signal flow. Auditing your collection-grid snippet removes that noise permanently.",
        ],
        chartSvg: {
          title: "Diagram · Fixing Shopify Duplicate Internal Product Links",
          caption:
            "Changing internal collection-grid anchor references to point straight to `/products/...` consolidates crawl and link equity cleanly.",
          source: "Shopify Theme Architecture & Technavia Store Engineering",
          svgMarkup: `<svg viewBox="0 0 720 230" style="max-width: 100%; height: auto; font-family: 'Inter', system-ui, sans-serif" role="img" aria-label="Comparison showing cluttered duplicate Shopify product links created by within collection Liquid filter versus clean direct canonical product links">
  <title>Shopify Internal Product URL Duplication Fix</title>
  <desc>Two-row architecture comparison showing noisy duplicate paths under collections versus direct canonical /products/ linking in Shopify themes.</desc>
  <rect x="20" y="20" width="680" height="82" rx="14" fill="#0B0D10" stroke="#F87171" stroke-opacity="0.6" stroke-width="1.5" />
  <text x="40" y="46" font-size="11" font-weight="700" fill="#F87171">COMMON THEME FLAW · LIQUID USING | within: collection</text>
  <text x="40" y="68" font-size="12" fill="currentColor" opacity="0.82">Links point to:  /collections/serums/products/niacinamide   +   /collections/bestsellers/products/niacinamide</text>
  <text x="40" y="88" font-size="10.5" fill="currentColor" opacity="0.58">Result: Crawlers hit multiple non-canonical internal URLs for the exact same product.</text>

  <rect x="20" y="122" width="680" height="86" rx="14" fill="#14161A" stroke="#D4F542" stroke-width="1.8" />
  <text x="40" y="148" font-size="11" font-weight="700" fill="#D4F542">CLEAN ENGINEERING · DIRECT {{ product.url }} ANCHORS</text>
  <text x="40" y="170" font-size="12" font-weight="600" fill="#F8F8F5">Every collection card links straight to:   /products/niacinamide</text>
  <text x="40" y="190" font-size="10.5" fill="#D4F542" opacity="0.9">Result: Zero internal URL fragmentation, cleaner crawl logs, and focused canonical authority.</text>
</svg>`,
        },
        callout: {
          tone: "info",
          title: "Also Check Tag Archives & robots.txt.liquid Carefully",
          body: "Shopify auto-generates filter tag pages like `/collections/serums/vegan` and `/collections/all`. Avoid indexing thin tag combinations lacking distinct search demand, and only customize `robots.txt.liquid` carefully after auditing Search Console—mistaken `Disallow` rules can block legitimate pages overnight.",
        },
      },
      {
        id: "speed-on-page-seravolve-proof",
        heading: "Steps 4 & 5: Speed Up Shopify Templates, Copy & Schema (Real Store Proof)",
        paragraphs: [
          "Apps are the silent performance killer on Shopify. Installing review widgets, countdown bars, wishlist drawers, and chat scripts loads dozens of third-party network files onto every mobile product view. Keep only essential apps, purge leftover snippet code from uninstalled apps inside `theme.liquid`, prioritize eager loading for above-the-fold hero visuals, and inspect templates using Google PageSpeed Insights.",
          "When Technavia built and optimized D2C Shopify skincare store **Seravolve** from scratch between **June and October 2026**, combining lightweight storefront engineering (**92 Desktop Lighthouse**, **0.7s First Contentful Paint**, **1.4s Largest Contentful Paint**) with structured collection/routine content lifted organic presence from **1 keyword to 1,200+ ranking keywords** and **DR 4.3 → 32**. *(Explore both the [Seravolve storefront build](/results/seravolve) and [SEO case study](/results/seravolve-seo).)*",
        ],
        comparisonImages: {
          caption:
            "Seravolve Shopify store SEO progression from June 2026 launch baseline to October 2026 outcome alongside custom routine UI.",
          before: {
            src: "/images/case-studies/seravolve-ahrefs-before.webp",
            alt: "Seravolve Shopify domain Ahrefs baseline in June 2026 showing DR 4.3, 1 keyword, and zero traffic",
            label: "JUNE 2026 LAUNCH",
            metrics: "DR 4.3 · 1 Keyword · 0 Visits",
          },
          after: {
            src: "/images/case-studies/seravolve-ahrefs-after.webp",
            alt: "Seravolve Shopify domain Ahrefs results in October 2026 showing DR 32, 1.2K keywords, and 1.5K monthly visits",
            label: "OCT 2026 MILESTONE",
            metrics: "DR 32 · 1.2K KWs · 1.5K Visits",
          },
        },
      },
      {
        id: "shopify-apps-blogging-links",
        heading: "Step 6: Shopify SEO Apps, Content Hubs & Authority Building",
        paragraphs: [
          "New merchants often ask whether installing an all-in-one Shopify SEO app solves rankings automatically. Most SEO plugins merely automate bulk alt text templates or duplicate schema tags your modern Online Store 2.0 theme already handles—and sometimes create conflicting `Product` JSON-LD blocks!",
          "Need developer-level Liquid fixes, fast Shopify UX, or ongoing organic catalog scaling? Inspect Technavia's [monthly Search Growth plans](/pricing) or book a [Shopify store audit call](/book?type=audit) with our engineering team.",
        ],
        image: {
          src: "/images/case-studies/features/seravolve-feat-2-routines.webp",
          alt: "Custom routine discovery cards on Seravolve Shopify website connecting buyer skincare needs directly to curated products",
          caption:
            "Connecting educational buying flows and curated routines cleanly into Shopify product templates turns informational readers into buyers.",
        },
        table: {
          caption: "When Shopify SEO Apps Help vs. When Native Theme Edits Win",
          headers: ["SEO Task on Shopify", "Built Into Native Admin / Theme?", "Best Practice"],
          rows: [
            [
              "Title tags, metas & clean URL handles",
              "Yes — Search Engine Listing panel on every item",
              "Edit key collections and products manually in native Shopify admin",
            ],
            [
              "Clean `Product`, `Offer` & `BreadcrumbList` JSON-LD",
              "Included in modern Online Store 2.0 themes",
              "Test in Google Rich Results Test; avoid running 2 overlapping schema apps",
            ],
            [
              "301 URL redirects during catalog changes",
              "Yes — Online Store → Navigation → View URL Redirects",
              "Use native bulk CSV redirect import before launching URL changes",
            ],
            [
              "Large-scale metafields or bulk alt synchronization",
              "App can speed up massive catalogs (5,000+ SKUs)",
              "Audit any app's script footprint on storefront speed first",
            ],
          ],
        },
      },
    ],
    faqs: [
      {
        question: "Is Shopify good for SEO compared to WooCommerce or custom storefronts?",
        answer:
          "Yes—Shopify powers thousands of high-ranking D2C stores cleanly once collection structure, duplicate product links, theme speed, and original copy are handled properly. Custom Next.js storefronts offer finer technical routing control when deep programmatic architectures require it.",
      },
      {
        question: "Do I need a paid Shopify SEO app to rank on Google?",
        answer:
          "Usually no. Core title tags, meta descriptions, image alt attributes, clean URL handles, XML sitemaps, and 301 redirects are built directly into Shopify without monthly plugin fees or extra scripts.",
      },
      {
        question: "Can I remove /collections/ or /products/ from Shopify URLs?",
        answer:
          "No—Shopify requires `/collections/` and `/products/` prefixes in its standard storefront router. Google handles those subdirectories cleanly without penalty; focus on short, readable handles right after the slash.",
      },
      {
        question: "What is the fastest way to improve SEO on an existing Shopify store?",
        answer:
          "Focus on your highest-margin Collection pages first: add concise buyer-focused descriptions, verify unique H1/title alignment, clean `within: collection` internal links, remove unused slow app scripts, and build internal links from helpful buying guides.",
      },
    ],
    sources: [
      {
        title: "Search Engine Optimization (SEO) Overview",
        publisher: "Shopify Help Center",
        url: "https://help.shopify.com/en/manual/promoting-marketing/seo",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Customize robots.txt.liquid for Shopify Themes",
        publisher: "Shopify Developer Docs",
        url: "https://shopify.dev/docs/storefronts/themes/seo/robots-txt",
        retrievedDate: "2026-12-15",
      },
      {
        title: "Shopify SEO: Optimization Guide for Beginners",
        publisher: "Semrush",
        url: "https://www.semrush.com/blog/shopify-seo/",
        retrievedDate: "2026-12-15",
      },
      {
        title: "The Complete Shopify SEO Guide for 2026",
        publisher: "Charle Agency",
        url: "https://www.charleagency.com/articles/shopify-seo-guide/",
        retrievedDate: "2026-12-15",
      },
    ],
  },
];
