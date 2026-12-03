export interface WorkflowItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  summary: string;
  description: string;
  tools: string[];
  timestamp: string;
  timeAction: string;
  trigger: string;
  steps: string[];
  result: string;
  img: string;
  caseStudy: {
    client: string;
    metric: string;
    quote: string;
  };
}

export interface ProofScreenshotSlot {
  slotId: string;
  toolLabel: string;
  title: string;
  dimensionHint: string;
  src?: string;
  caption: string;
}

export interface LighthouseScoreSet {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  fcp: string;
  lcp: string;
  tbt: string;
  cls: string;
  si?: string;
}

export interface LighthouseReportSnapshot {
  urlLabel: string;
  desktop: LighthouseScoreSet;
  mobile?: LighthouseScoreSet;
  note: string;
}

export interface WebFeatureBreakdown {
  id: string;
  title: string;
  uxTag: string;
  rationale: string;
  src: string;
  alt: string;
}

export interface CaseStudyStrategyPhase {
  phase: string;
  title: string;
  items: { label: string; detail: string }[];
}

export type CaseStudyCategory = "SEO" | "WEBSITE DEVELOPMENT" | "BUSINESS AUTOMATION";

export interface ResultItem {
  id: string;
  num: string;
  category: CaseStudyCategory;
  companionSlug?: string;
  engagementScope: string;
  client: string;
  industry: string;
  year: string;
  badge: string;
  headline: string;
  metric: string;
  metricSub: string;
  summary: string;
  before: string;
  after: string;
  workflowUsed: string;
  highlights: string[];
  url: string;
  ctaText: string;
  previewImg: string;
  quote: {
    text: string;
    author: string;
    role: string;
  };
  packageUsed: string;
  timeframe: string;
  locationScope: string;
  overview: string;
  challenges: { label: string; detail: string }[];
  kpis: { metric: string; label: string }[];
  baselineScreenshot?: ProofScreenshotSlot;
  auditInsights: { label: string; detail: string }[];
  strategyPhases: CaseStudyStrategyPhase[];
  outcomeScreenshot?: ProofScreenshotSlot;
  lighthouse?: LighthouseReportSnapshot;
  featureShowcase?: WebFeatureBreakdown[];
  resultsAchieved: {
    category: string;
    items: { label: string; detail: string }[];
  }[];
  summaryText: string;
  relatedArticleSlugs: string[];
  relatedFaqIndices: number[];
}

export interface IndustryItem {
  id: string;
  num: string;
  name: string;
  share: string;
  workflows: string[];
  description: string;
  exampleClient: string;
}

export interface ToolItem {
  id: string;
  num: string;
  name: string;
  category: string;
  description: string;
  connectsTo: string[];
  workflowCount: number;
  since: string;
}

export interface ArticleSectionBlock {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subheadings?: {
    heading: string;
    paragraphs: string[];
  }[];
  callout?: {
    title: string;
    body: string;
    tone?: "lime" | "info" | "warning";
  };
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  chartSvg?: {
    title: string;
    caption: string;
    source: string;
    svgMarkup: string;
  };
}

export interface ArticleSourceCitation {
  title: string;
  publisher: string;
  url: string;
  publishedDate?: string;
  retrievedDate: string;
}

export interface ArticleItem {
  slug: string;
  status?: "published" | "draft";
  type: string;
  category: "Web Engineering" | "AI Visibility" | "AI Automations";
  date: string;
  lastUpdated?: string;
  publishedIso?: string;
  updatedIso?: string;
  readTime: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  coverImage: string;
  coverImageAlt?: string;
  tags: string[];
  featured?: boolean;
  author: {
    name: string;
    role: string;
  };
  keyTakeaways?: string[];
  content: string[];
  sections?: ArticleSectionBlock[];
  faqs?: {
    question: string;
    answer: string;
  }[];
  sources?: ArticleSourceCitation[];
}

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
  category?: string;
}

// -------------------------------------------------------------
// TECHNAVIA CORE CAPABILITIES & SERVICES
// -------------------------------------------------------------
export const WORKFLOWS: WorkflowItem[] = [
  {
    id: "seo",
    num: "01",
    title: "Search Growth Partnership (SEO, AEO & GEO)",
    tagline: "Flagship monthly SEO, AEO & GEO partnership customized to your business, competition, and market.",
    summary:
      "Consistent search visibility comes from strong foundations: technical SEO health, keyword & search-intent mapping, competitor gap analysis, helpful on-page structure, ethical backlinks, AEO clarity, GEO entity work, and regular prompt-set checks.",
    description:
      "When prospective buyers search on Google or evaluate options through AI assistants, unclear messaging and weak technical foundations hold great companies back. Technavia pairs traditional & technical SEO with AEO and GEO inside a tailored monthly Search Growth Partnership.",
    tools: ["Technical SEO", "Content & Intent", "AEO & FAQs", "GEO & Schema", "Monthly Reporting"],
    timestamp: "MONTHLY",
    timeAction: "Search Visibility · Ongoing Strategy",
    trigger: "Custom monthly roadmap shaped around your competition",
    steps: [
      "Audit technical SEO, search intent, competitor gaps & consistent baseline AI prompts",
      "Improve site hierarchy, on-page clarity, headings & internal linking",
      "Build helpful answer-first AEO content, Schema.org markup & brand entity consistency",
      "Pursue relevant, ethical backlinks & refine priorities through monthly reporting",
    ],
    result: "Steadier qualified search impressions, clearer AI brand comprehension, and sustainable enquiry growth.",
    img: "/images/office/seo-studio.webp",
    caseStudy: {
      client: "Seravolve & TGmedia",
      metric: "June – Oct 2026 · Zero to Growth",
      quote: "Built search visibility from zero—scaling Seravolve to 1.2K keywords (DR 32) and TGmedia to 13.4K monthly traffic (DR 29).",
    },
  },
  {
    id: "web-development",
    num: "02",
    title: "Website Development & Optimization",
    tagline: "Separately scoped project work for fast, clear websites built to convert visits into enquiries.",
    summary:
      "Search traffic and campaigns only pay off when visitors understand your value right away. We scope clean, mobile-usable websites and storefronts separately from monthly SEO.",
    description:
      "Slow, cluttered websites erode trust before a buyer reads what you do. Technavia builds fast, responsive business websites and online stores structured cleanly for conversion, technical search crawlability, and full client ownership.",
    tools: ["Conversion UX", "Mobile Speed", "Search Structure", "Clean Copy", "Client Owned"],
    timestamp: "PROJECT",
    timeAction: "Conversion UX · Search-Ready Build",
    trigger: "Separately scoped website or optimization project",
    steps: [
      "Clarify offer hierarchy, buyer flow & plain-English conversion messaging",
      "Optimize frontend rendering, mobile usability & Core Web Vitals fundamentals",
      "Implement search-friendly navigation, URL mapping & clean HTML structure",
      "Deliver clear documentation and full domain, code & content ownership",
    ],
    result: "Faster mobile experiences, clearer product/service positioning, and smoother enquiry paths.",
    img: "/images/case-studies/insights_4.webp",
    caseStudy: {
      client: "Seravolve & CosmoSolar",
      metric: "Shopify & Next.js · Live Telemetry",
      quote: "Launched Seravolve's 3-step skincare quiz storefront (184 ms TTFB) and CosmoSolar's Next.js clean-energy build (30 ms edge TTFB).",
    },
  },
  {
    id: "ai-automations",
    num: "03",
    title: "AI & Workflow Automation",
    tagline: "Project-scoped lead routing, CRM syncing & operational automation—with optional support.",
    summary:
      "As visibility brings more enquiries in, manual copy-pasting lets warm leads stall in shared inboxes. We scope practical automation around the tools your team already uses.",
    description:
      "Practical automation prevents inbound opportunities from going cold while freeing team time from repetitive admin. Technavia connects website forms, notifications, and CRM updates reliably—with logging, error alerts, and optional ongoing maintenance.",
    tools: ["Lead Routing", "CRM Sync", "WhatsApp & Email", "Error Alerts", "Optional Support"],
    timestamp: "PROJECT",
    timeAction: "Intake Connected · CRM Synced",
    trigger: "Website form, campaign lead, or operational workflow event",
    steps: [
      "Map existing inbox, spreadsheet, or CRM workflow gaps cleanly",
      "Connect form capture, structured categorization & prompt enquiry notifications",
      "Sync lead details reliably into your CRM with validation & retry logging",
      "Test live scenarios, document handoffs & add optional ongoing support",
    ],
    result: "Consistent enquiry handling, cleaner CRM records, and fewer dropped follow-ups.",
    img: "/images/case-studies/insights_3.webp",
    caseStudy: {
      client: "B2B Lead Intake Architecture",
      metric: "Scoped Workflow · CRM Sync",
      quote: "Structured webhook capture, CRM logging, and instant team notifications engineered around existing client tools.",
    },
  },
];

// -------------------------------------------------------------
// CASE STUDIES / RESULTS DATA
// -------------------------------------------------------------
export const RESULTS: ResultItem[] = [
  {
    id: "seravolve-seo",
    num: "01",
    category: "SEO",
    companionSlug: "seravolve",
    engagementScope: "Website Development + SEO from zero (June – Oct 2026)",
    client: "Seravolve",
    industry: "D2C SKINCARE",
    year: "2026",
    badge: "SEO CASE STUDY · JUNE – OCT 2026",
    headline: "0 to 1.5K Monthly Organic Traffic",
    metric: "1 → 1.2K",
    metricSub: "RANKED KEYWORDS (JUNE – OCT 2026)",
    summary: "Scaled search authority and organic skincare discovery from a zero-traffic starting point (DR 4.3 to DR 32, 0 to 1.5K monthly traffic).",
    before: "June 2026 baseline: DR 4.3, 18 backlinks across 17 domains, 1 keyword, and 0 estimated organic traffic.",
    after: "October 2026 Ahrefs: DR 32 (+1), 8K backlinks across 2K domains, 1.2K keywords, and 1.5K traffic ($1.2K value).",
    workflowUsed: "SEARCH GROWTH · SEO + AEO",
    highlights: [
      "DR 4.3 → DR 32",
      "Keywords 1 → 1.2K",
      "Traffic 0 → 1.5K",
    ],
    url: "https://seravolve.com/",
    ctaText: "View Live Store ↗",
    previewImg: "/images/results/seravolve.webp",
    quote: {
      text: "Starting in June 2026 with no website and no organic visibility, Seravolve built foundational domain authority (DR 32) and 1.2K ranking skincare keywords by October 2026.",
      author: "Seravolve SEO Growth Dossier",
      role: "June – Oct 2026 · Ahrefs Verified",
    },
    packageUsed: "Search Growth Partnership (SEO & Technical Foundation)",
    timeframe: "June – Oct 2026 (5 Months)",
    locationScope: "India · D2C Skincare Market",
    overview:
      "Seravolve came to Technavia in June 2026 starting completely from scratch—with no existing website and no SEO footprint. While launching the Shopify storefront, Technavia executed foundational technical SEO, skincare category intent mapping, on-page optimization, and ethical authority building through October 2026.",
    challenges: [
      {
        label: "Zero Starting Search Footprint",
        detail: "June 2026 Ahrefs snapshot showed just 1 ranking keyword, 0 monthly organic visits, and minimal domain authority (DR 4.3).",
      },
      {
        label: "High-Competition Skincare SERPs",
        detail: "Competing against established national D2C brands required clear ingredient and routine-intent pages rather than generic product tags.",
      },
      {
        label: "Brand-New Domain Trust Deficit",
        detail: "With only 17 referring domains in June, building relevant backlinks and clean indexable hierarchy from scratch was essential.",
      },
    ],
    kpis: [
      { metric: "4.3 → 32", label: "Ahrefs Domain Rating (June → Oct)" },
      { metric: "1 → 1.2K", label: "Organic Keywords Ranked" },
      { metric: "0 → 1.5K", label: "Monthly Organic Visits" },
      { metric: "$0 → $1.2K", label: "Estimated Traffic Value / Mo" },
    ],
    baselineScreenshot: {
      slotId: "01",
      toolLabel: "AHREFS SITE EXPLORER · JUNE 2026 BASELINE",
      title: "Seravolve Before (June 2026) — DR 4.3 · 1 Keyword · 0 Traffic",
      dimensionHint: "1024 × 341 WebP (Ahrefs Baseline Capture)",
      src: "/images/case-studies/seravolve-ahrefs-before.webp",
      caption:
        "June 2026 baseline capture for seravolve.com: Domain Rating 4.3, UR 1.3, 18 backlinks, 17 referring domains, 1 organic keyword, and 0 organic traffic.",
    },
    auditInsights: [
      {
        label: "Zero Non-Branded Visibility",
        detail: "At launch in June 2026, only 1 keyword appeared in Ahrefs index with $0 estimated traffic value.",
      },
      {
        label: "Thin Category Targeting",
        detail: "Skincare shoppers search by concern, skin type, and routine steps—requiring dedicated intent-matched collections.",
      },
      {
        label: "Crawl & Schema Readiness",
        detail: "Launching on a clean URL taxonomy with JSON-LD product schema enabled search engines to categorize SKUs immediately.",
      },
      {
        label: "Referring Domain Gap",
        detail: "Expanding from 17 referring domains toward broad topical authority was critical to earn DR momentum.",
      },
    ],
    strategyPhases: [
      {
        phase: "June 2026 · Phase 01",
        title: "Technical SEO Launch & Search-Intent Taxonomy",
        items: [
          {
            label: "Clean Collection Architecture",
            detail: "Structured skincare category pages, routine pages, and JSON-LD markup from day one of launch.",
          },
          {
            label: "Ingredient & Concern Keyword Mapping",
            detail: "Mapped non-branded Indian skincare search intent across cleansers, barrier care, and routine bundles.",
          },
        ],
      },
      {
        phase: "Jul – Aug 2026 · Phase 02",
        title: "On-Page Optimization & Content Depth",
        items: [
          {
            label: "Editorial Blog & FAQ Hubs",
            detail: "Published plain-English skincare education supporting commercial routine and collection internal links.",
          },
          {
            label: "Technical Health & Internal Linking",
            detail: "Maintained clean crawl paths and balanced Health Score (43) across growing catalog pages.",
          },
        ],
      },
      {
        phase: "Sep – Oct 2026 · Phase 03",
        title: "Authority Development & Growth Tracking",
        items: [
          {
            label: "Referring Domain Expansion",
            detail: "Grew referring domains from 17 to 2K and backlinks from 18 to 8K by October 2026.",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "02",
      toolLabel: "AHREFS SITE EXPLORER · OCT 2026 OUTCOME",
      title: "Seravolve After (Oct 2026) — DR 32 · 1.2K Keywords · 1.5K Traffic",
      dimensionHint: "1024 × 341 WebP (Ahrefs Outcome Capture)",
      src: "/images/case-studies/seravolve-ahrefs-after.webp",
      caption:
        "October 2026 outcome capture for seravolve.com: Health Score 43, DR 32, 8K backlinks across 2K referring domains, 1.2K organic keywords, 1.5K monthly visits, and $1.2K traffic value.",
    },
    resultsAchieved: [
      {
        category: "Organic Visibility Growth (June → Oct 2026)",
        items: [
          {
            label: "1 to 1.2K Organic Keywords",
            detail: "Expanded from a single indexed keyword in June 2026 to 1.2K ranking skincare queries by October 2026.",
          },
          {
            label: "0 to 1.5K Monthly Organic Traffic ($1.2K Value)",
            detail: "Built consistent non-paid search acquisition alongside ongoing D2C campaigns.",
          },
        ],
      },
      {
        category: "Domain & Link Authority",
        items: [
          {
            label: "DR 4.3 → DR 32 · Referring Domains 17 → 2K",
            detail: "Strengthened domain credibility from near-zero to 8K backlinks and 2K referring domains.",
          },
        ],
      },
    ],
    summaryText:
      "Between June and October 2026, Technavia took Seravolve from 0 traffic and 1 keyword to DR 32, 1.2K ranked keywords, and 1.5K monthly organic visits—working alongside the custom Shopify storefront.",
    relatedArticleSlugs: ["ranking-in-chatgpt-perplexity", "entity-graph-optimization-geo"],
    relatedFaqIndices: [0, 2, 4],
  },
  {
    id: "seravolve",
    num: "02",
    category: "WEBSITE DEVELOPMENT",
    companionSlug: "seravolve-seo",
    engagementScope: "Website Development + SEO from zero (June – Oct 2026)",
    client: "Seravolve",
    industry: "D2C E-COMMERCE",
    year: "2026",
    badge: "WEBSITE DEVELOPMENT · LIVE PRODUCTION",
    headline: "Interactive Skincare Storefront",
    metric: "92 / 100",
    metricSub: "LIGHTHOUSE DESKTOP · 0.7s FCP · SHOPIFY",
    summary: "Engineered from scratch on Shopify with a 3-step skin assessment, guided day/night routine flow, JSON-LD markup, and 184 ms live server TTFB.",
    before: "No existing website, no online storefront, and no structured digital product discovery flow in June 2026.",
    after: "Live D2C Shopify storefront serving an interactive 3-step skin quiz, 184 ms TTFB, 1.96 s FCP, and 3.28 s full load.",
    workflowUsed: "WEBSITE DEVELOPMENT · SHOPIFY UX",
    highlights: [
      "3-Step Skincare Quiz",
      "184 ms Live TTFB",
      "Shopify + JSON-LD",
    ],
    url: "https://seravolve.com/",
    ctaText: "View Live Store ↗",
    previewImg: "/images/results/seravolve.webp",
    quote: {
      text: "Launched Seravolve from scratch with an interactive 3-step skincare chemistry quiz and structured day/night routine flow built for mobile shoppers.",
      author: "Seravolve Build Overview",
      role: "Production Shopify Storefront · Live Telemetry",
    },
    packageUsed: "Website Development & Storefront Architecture",
    timeframe: "June – Oct 2026",
    locationScope: "India · D2C E-Commerce",
    overview:
      "Seravolve partnered with Technavia in June 2026 starting with no website. We designed and launched their production Shopify storefront (`seravolve.com`) featuring an above-the-fold 3-step interactive skincare quiz (`Find Your Exact Skincare Chemistry.`), dedicated Routine workflows, Indian currency & shipping localization, and clean search-ready product markup.",
    challenges: [
      {
        label: "Zero Existing Web Presence",
        detail: "Launching a new D2C skincare brand required an approachable storefront that builds clinical-meets-Ayurvedic trust on first visit.",
      },
      {
        label: "Catalog Selection Paralysis",
        detail: "First-time skincare buyers need clear guidance by skin type (`Oily`, `Dry`, `Combination`, `Sensitive`) rather than generic product grids.",
      },
      {
        label: "Mobile Storefront Usability",
        detail: "Needed fast initial server response and straightforward routine browsing tailored to smartphone shoppers across India.",
      },
    ],
    kpis: [
      { metric: "92 / 100", label: "Lighthouse Desktop Performance" },
      { metric: "92 / 100", label: "Lighthouse Technical SEO Score" },
      { metric: "1.4 s", label: "Desktop LCP (0.007 CLS)" },
      { metric: "3-Step Quiz", label: "Interactive Routine Matching" },
    ],
    auditInsights: [
      {
        label: "92/100 Desktop Lighthouse Score",
        detail: "Verified Google Lighthouse desktop audit recorded 92 Performance, 92 SEO, 0.7 s FCP, 1.4 s LCP, 20 ms TBT, and 0.007 CLS on seravolve.com.",
      },
      {
        label: "Guided Above-the-Fold Skin Quiz",
        detail: "Placed interactive skin-type qualification directly in the hero section so visitors build routines instead of bouncing from flat product grids.",
      },
      {
        label: "Routine-Kit Merchandising UX",
        detail: "Structured multi-step skincare bundles (`2 STEPS`, `3 STEPS`) alongside a custom builder card to raise session engagement and basket value.",
      },
      {
        label: "Clean Shopify SEO Foundation",
        detail: "Zero-blocking navigation and valid JSON-LD product markup paired directly with Seravolve's companion Search Growth engagement.",
      },
    ],
    strategyPhases: [
      {
        phase: "June 2026 · Phase 01",
        title: "Storefront Setup, IA & Quiz UX",
        items: [
          {
            label: "Interactive 3-Step Quiz",
            detail: "Built skin type, concern, and seasonal routine matching right into the homepage flow.",
          },
          {
            label: "Shopify Information Architecture",
            detail: "Structured Home, Shop, Routines, About, Blog, and Contact journeys with clear CTAs.",
          },
        ],
      },
      {
        phase: "Jul – Oct 2026 · Phase 02",
        title: "Structured Metadata, Speed & Store Refinement",
        items: [
          {
            label: "Structured Product Schema",
            detail: "Embedded valid JSON-LD structured data supporting clean rich snippet eligibility.",
          },
          {
            label: "Companion SEO Alignment",
            detail: "Paired storefront URLs and blog content directly with Seravolve's SEO campaign for cohesive organic discovery.",
          },
        ],
      },
    ],
    lighthouse: {
      urlLabel: "seravolve.com",
      desktop: {
        performance: 92,
        accessibility: 86,
        bestPractices: 74,
        seo: 92,
        fcp: "0.7 s",
        lcp: "1.4 s",
        tbt: "20 ms",
        cls: "0.007",
        si: "1.9 s",
      },
      mobile: {
        performance: 61,
        accessibility: 86,
        bestPractices: 75,
        seo: 92,
        fcp: "2.6 s",
        lcp: "5.8 s",
        tbt: "520 ms",
        cls: "0",
      },
      note: "Audited with Google Lighthouse on live production Shopify storefront (https://seravolve.com/) running active third-party analytics and storefront apps.",
    },
    featureShowcase: [
      {
        id: "seravolve-quiz",
        title: "Above-the-Fold 3-Step Skin Chemistry Quiz",
        uxTag: "CONVERSION UX",
        src: "/images/case-studies/features/seravolve-feat-1-quiz.webp",
        alt: "Seravolve interactive 3-step skincare quiz in the homepage hero",
        rationale:
          "Eliminates first-visit confusion by guiding shoppers through Skin Type, Concern, and Season directly in the hero before showing product catalogs.",
      },
      {
        id: "seravolve-routines",
        title: "Modular 2-Step & 3-Step Routine Kit Builder",
        uxTag: "MERCHANDISING UI",
        src: "/images/case-studies/features/seravolve-feat-2-routines.webp",
        alt: "Seravolve curated routine kit grid and Make Your Own Routine CTA",
        rationale:
          "Pairs curated multi-step kits (Daily UV Defence, Smooth Skin, Acne Control) with a dedicated custom routine card to lift cross-SKU discovery.",
      },
      {
        id: "seravolve-compare",
        title: "Side-by-Side Clean Formulation Comparison Matrix",
        uxTag: "TRUST ARCHITECTURE",
        src: "/images/case-studies/features/seravolve-feat-3-compare.webp",
        alt: "Why Choose Seravolve comparison matrix against mass brands",
        rationale:
          "Uses high-contrast column highlighting to let buyers verify clean ingredients, cruelty-free claims, and packaging standards in under three seconds.",
      },
    ],
    resultsAchieved: [
      {
        category: "Measured Live Performance (Chrome Telemetry)",
        items: [
          {
            label: "184 ms TTFB · 1.96 s FCP · 2.24 s DOMContentLoaded",
            detail: "Observed directly on https://seravolve.com/ across live production Shopify catalog assets (3.28 s full load).",
          },
          {
            label: "Quiz-Led Conversion Experience",
            detail: "Replaced passive collection browsing with a 3-step skin chemistry assessment.",
          },
        ],
      },
    ],
    summaryText:
      "Starting from no website in June 2026, Technavia built Seravolve's complete Shopify store (`184 ms TTFB`, `1.96 s FCP`), guided 3-step routine quiz, and structured foundation supporting rapid organic growth.",
    relatedArticleSlugs: ["core-web-vitals-100-guide", "nextjs-15-server-components-seo"],
    relatedFaqIndices: [1, 3, 5],
  },
  {
    id: "tg-media-seo",
    num: "03",
    category: "SEO",
    companionSlug: "tg-media",
    engagementScope: "Website Development + SEO from zero (June 2026 onward)",
    client: "TGmedia",
    industry: "MARKETING AGENCY",
    year: "2026",
    badge: "SEO CASE STUDY · ZERO TO 13.4K TRAFFIC",
    headline: "Zero to 13.4K Monthly Visits",
    metric: "0 → 13.4K",
    metricSub: "MONTHLY TRAFFIC (0 → 1.3K KW)",
    summary: "Took TGmedia from DR 0 and 0 organic keywords in June to DR 29, 1.9K referring domains, 39 Top-3 rankings, and $5.6K traffic value.",
    before: "June 2026 baseline: DR 0, UR 2.1, 9 backlinks across 8 domains, 0 keywords, and 0 organic traffic.",
    after: "Post-campaign Ahrefs: DR 29, UR 34, 8.6K backlinks across 1.9K domains, 1.3K keywords (39 Top 3), and 13.4K traffic ($5.6K value).",
    workflowUsed: "SEARCH GROWTH · SEO FROM ZERO",
    highlights: [
      "DR 0 → DR 29",
      "Traffic 0 → 13.4K",
      "39 Top-3 Keywords",
    ],
    url: "https://marketing-agency-neon.vercel.app/",
    ctaText: "Inspect Hosted Site ↗",
    previewImg: "/images/results/tg_media.webp",
    quote: {
      text: "Starting in June with no website and no SEO history (DR 0, 0 keywords), TGmedia scaled to 1.3K ranked keywords, 39 Top-3 positions, and 13.4K monthly organic traffic.",
      author: "TGmedia SEO Growth Dossier",
      role: "Domain Protected · Ahrefs Verified Before/After",
    },
    packageUsed: "Search Growth Partnership (Full Zero-to-Scale SEO)",
    timeframe: "June 2026 Onward",
    locationScope: "Client Domain Protected (Hosted Preview Authorized)",
    overview:
      "TGmedia engaged Technavia in June starting from zero—with neither a website nor an SEO footprint. Note: Per client privacy agreement, their live production domain and corporate name are kept confidential and redacted in proof captures, while our self-hosted demonstration of the agency site is linked with permission.",
    challenges: [
      {
        label: "Ground-Zero Domain Authority (DR 0)",
        detail: "June Ahrefs baseline recorded DR 0, UR 2.1, only 9 backlinks, and zero ranking keywords.",
      },
      {
        label: "Competitive Agency Search Landscape",
        detail: "Digital and social marketing terms are heavily contested by established regional and global agencies.",
      },
      {
        label: "Confidential Client Identity",
        detail: "Required strict redaction of production URL details while showcasing verifiable Ahrefs growth progression.",
      },
    ],
    kpis: [
      { metric: "0 → 29", label: "Domain Rating (Protected Domain)" },
      { metric: "0 → 1.3K", label: "Keywords (39 in Top 3)" },
      { metric: "0 → 13.4K", label: "Monthly Organic Visits" },
      { metric: "$0 → $5.6K", label: "Estimated Traffic Value / Mo" },
    ],
    baselineScreenshot: {
      slotId: "03",
      toolLabel: "AHREFS BASELINE · JUNE (DOMAIN REDACTED)",
      title: "TGmedia Before — DR 0 · 0 Keywords · 0 Traffic (Domain Protected)",
      dimensionHint: "1024 × 342 WebP (Redacted Ahrefs Capture)",
      src: "/images/case-studies/tgmedia-ahrefs-before.webp",
      caption:
        "June baseline Ahrefs capture (client domain masked): DR 0, UR 2.1, 9 backlinks, 8 referring domains, 0 keywords, and 0 monthly traffic.",
    },
    auditInsights: [
      {
        label: "Clean Slate Technical Setup",
        detail: "No legacy crawl debt allowed Technavia to design clean URLs, service hubs, and metadata from day one.",
      },
      {
        label: "Service + Trend Topic Clusters",
        detail: "Paired commercial service pages with topical editorial content targeting agency buyers and decision-makers.",
      },
      {
        label: "Referring Domain Acceleration",
        detail: "Grew referring domains from 8 to 1.9K to establish sustainable authority across competitive SERPs.",
      },
      {
        label: "High-Intent Top-3 Capture",
        detail: "Reached 39 Top-3 keyword positions alongside 1.3K total ranking terms.",
      },
    ],
    strategyPhases: [
      {
        phase: "June 2026 · Phase 01",
        title: "Zero-Baseline Architecture & Technical Launch",
        items: [
          {
            label: "Search-Ready Site Architecture",
            detail: "Launched clean semantic structure covering agency services, proof impact, and insights.",
          },
          {
            label: "Competitor & Keyword Mapping",
            detail: "Identified realistic non-branded service and trend queries to target early traction.",
          },
        ],
      },
      {
        phase: "Phase 02",
        title: "Authority Building & On-Page Expansion",
        items: [
          {
            label: "Referring Domains: 8 → 1.9K",
            detail: "Built 8.6K backlinks across 1.9K referring domains, lifting DR from 0 to 29 and UR from 2.1 to 34.",
          },
          {
            label: "Top-3 Visibility & Traffic Value",
            detail: "Scaled to 1.3K keywords (39 in Top 3) and 13.4K estimated monthly visits ($5.6K traffic value).",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "04",
      toolLabel: "AHREFS OUTCOME · GROWTH SNAPSHOT (DOMAIN REDACTED)",
      title: "TGmedia After — DR 29 · 1.3K Keywords · 13.4K Traffic (Domain Protected)",
      dimensionHint: "1024 × 342 WebP (Redacted Ahrefs Capture)",
      src: "/images/case-studies/tgmedia-ahrefs-after.webp",
      caption:
        "Post-growth Ahrefs capture (client domain masked): DR 29, UR 34, 8.6K backlinks, 1.9K referring domains, 1.3K keywords (39 Top 3), 13.4K organic traffic, and $5.6K traffic value.",
    },
    resultsAchieved: [
      {
        category: "Organic Visibility Growth (From Zero)",
        items: [
          {
            label: "0 → 1.3K Keywords (39 Top 3)",
            detail: "Grew from zero indexed terms in June to 1.3K organic keywords with 39 ranking in the top 3 results.",
          },
          {
            label: "0 → 13.4K Traffic ($5.6K Estimated Value)",
            detail: "Generated substantial organic traffic equity across a domain that started at zero.",
          },
        ],
      },
      {
        category: "Domain Authority Trajectory",
        items: [
          {
            label: "DR 0 → 29 · Referring Domains 8 → 1.9K",
            detail: "Established strong search authority with UR rising from 2.1 to 34.",
          },
        ],
      },
    ],
    summaryText:
      "Starting from zero in June, TGmedia scaled from DR 0 and 0 keywords to DR 29, 1.3K organic keywords (39 Top 3), and 13.4K monthly visits—backed by clean technical foundations.",
    relatedArticleSlugs: ["ranking-in-chatgpt-perplexity", "automating-b2b-lead-pipeline"],
    relatedFaqIndices: [0, 2, 4],
  },
  {
    id: "tg-media",
    num: "04",
    category: "WEBSITE DEVELOPMENT",
    companionSlug: "tg-media-seo",
    engagementScope: "Website Development + SEO from zero (June 2026)",
    client: "TGmedia",
    industry: "MARKETING AGENCY",
    year: "2026",
    badge: "WEBSITE DEVELOPMENT · HOSTED MIRROR",
    headline: "Next.js Editorial Agency Platform",
    metric: "96 / 100",
    metricSub: "LIGHTHOUSE PERF · 100 SEO · NEXT.JS",
    summary: "Custom Next.js agency build hosted at marketing-agency-neon.vercel.app with 30 ms TTFB, 2.94 s load, interactive media showcase, and structured intake.",
    before: "No existing website or digital portfolio presence when partnering with Technavia in June 2026.",
    after: "Live Next.js platform serving editorial creator cards, clean navigation, 30 ms edge TTFB, and 2.94 s load.",
    workflowUsed: "WEBSITE DEVELOPMENT · NEXT.JS",
    highlights: [
      "30 ms Edge TTFB",
      "Next.js Architecture",
      "Hosted Client Mirror",
    ],
    url: "https://marketing-agency-neon.vercel.app/",
    ctaText: "Inspect Hosted Site ↗",
    previewImg: "/images/results/tg_media.webp",
    quote: {
      text: "Engineered a custom Next.js agency platform with 30 ms edge response times and an editorial media layout—shown here via our authorized hosted mirror.",
      author: "TGmedia Website Overview",
      role: "Authorized Hosted Build (Real Domain Confidential)",
    },
    packageUsed: "Website Development & Editorial Showcase",
    timeframe: "June 2026 Build",
    locationScope: "Hosted Mirror Authorized (Domain Protected)",
    overview:
      "Alongside their SEO program starting in June, TGmedia had zero website in place. Technavia built their custom Next.js platform pairing editorial video/creator showcase tiles with clean Services, Benefits, Impact, Blog, and Contact routing. Per client confidentiality, we present the authorized self-hosted build at marketing-agency-neon.vercel.app.",
    challenges: [
      {
        label: "No Existing Website",
        detail: "The agency needed a credible, high-contrast digital flagship built from scratch to support outbound and organic traffic.",
      },
      {
        label: "Media-Rich Editorial Layout",
        detail: "Showcasing vertical social video creative without sluggish script blocking on desktop or mobile viewports.",
      },
      {
        label: "Clear Client Conversion Flow",
        detail: "Directing visitors cleanly from visual work samples into direct consultation enquiries.",
      },
    ],
    kpis: [
      { metric: "96 / 100", label: "Lighthouse Desktop Performance" },
      { metric: "100 / 100", label: "Best Practices & Technical SEO" },
      { metric: "0 ms TBT", label: "Zero Blocking Time · 1.0 s LCP" },
      { metric: "94 / 100", label: "WCAG Accessibility Score" },
    ],
    auditInsights: [
      {
        label: "96 Perf · 100 SEO · 100 Best Practices",
        detail: "Verified Google Lighthouse desktop audit achieved 96 Performance, 94 Accessibility, 100 Best Practices, 100 SEO, and 0 ms Total Blocking Time.",
      },
      {
        label: "Data-Led Agency Bento Cards",
        detail: "Replaced generic paragraphs with custom visual retention bars (`99%`) and inline trend visualizations.",
      },
      {
        label: "Sticky Split Editorial Flow",
        detail: "Anchored service benefit positioning on the left while scrollable proof pillars guide visitors naturally down the page.",
      },
      {
        label: "Confidential Domain Architecture",
        detail: "Hosted mirror (`marketing-agency-neon.vercel.app`) demonstrates full UI craft while keeping the client's production domain private.",
      },
    ],
    strategyPhases: [
      {
        phase: "June 2026 · Phase 01",
        title: "Next.js Setup & Visual Storytelling Grid",
        items: [
          {
            label: "Editorial Hero & Creator Grid",
            detail: "Built visual portfolio cards showcasing social campaign formats right above the fold.",
          },
          {
            label: "Edge Hosting on Vercel",
            detail: "Configured fast static/edge routing delivering 0.7 s FCP and 1.0 s LCP on desktop.",
          },
        ],
      },
      {
        phase: "Phase 02",
        title: "Conversion Paths & SEO Readiness",
        items: [
          {
            label: "Clean Information Architecture",
            detail: "Structured Services, Benefits, Impact, Blog, Feedback, and Contact sections for clarity.",
          },
        ],
      },
    ],
    lighthouse: {
      urlLabel: "marketing-agency-neon.vercel.app (Hosted Mirror)",
      desktop: {
        performance: 96,
        accessibility: 94,
        bestPractices: 100,
        seo: 100,
        fcp: "0.7 s",
        lcp: "1.0 s",
        tbt: "0 ms",
        cls: "0.012",
        si: "1.7 s",
      },
      mobile: {
        performance: 62,
        accessibility: 94,
        bestPractices: 100,
        seo: 100,
        fcp: "3.1 s",
        lcp: "10.5 s",
        tbt: "40 ms",
        cls: "0",
      },
      note: "Audited with Google Lighthouse on the authorized hosted Next.js mirror (marketing-agency-neon.vercel.app). Client production domain redacted per agreement.",
    },
    featureShowcase: [
      {
        id: "tgmedia-bento",
        title: "Retention Rate & Analytics Bento Card System",
        uxTag: "DATA VISUALIZATION UI",
        src: "/images/case-studies/features/tgmedia-feat-1-bento.webp",
        alt: "TGmedia Performance Marketing retention bar chart and Analytics trend graph",
        rationale:
          "Turns abstract agency claims into scannable micro-charts (`99% Audience Retention`) and responsive bento tiles that communicate capability at a glance.",
      },
      {
        id: "tgmedia-benefits",
        title: "Sticky Editorial Narrative + Pillar Split Architecture",
        uxTag: "EDITORIAL LAYOUT",
        src: "/images/case-studies/features/tgmedia-feat-2-benefits.webp",
        alt: "TGmedia Everything You Need to Grow sticky left column and service pillars",
        rationale:
          "Pairs a sticky left positioning summary and topic hashtags with vertical scrollable benefits divided by a crisp 1 px accent rule.",
      },
      {
        id: "tgmedia-impact",
        title: "Radial Platform Ecosystem & Proof Hub",
        uxTag: "BRAND STORYTELLING",
        src: "/images/case-studies/features/tgmedia-feat-3-impact.webp",
        alt: "TGmedia Real Impact Real Metrics radial social channel motif",
        rationale:
          "Establishes multi-platform reach visually before leading visitors into verified metrics (`120+ Projects`) and client feedback.",
      },
    ],
    resultsAchieved: [
      {
        category: "Measured Live Telemetry (Chrome)",
        items: [
          {
            label: "30 ms TTFB · 2.86 s FCP · 2.94 s Load",
            detail: "Observed directly on https://marketing-agency-neon.vercel.app/ across 49 requests with 0 console errors.",
          },
        ],
      },
    ],
    summaryText:
      "Built from zero in June 2026, TGmedia's Next.js website delivers 30 ms edge TTFB, clean service hierarchy, and a showcase-driven layout—presented via an authorized hosted preview.",
    relatedArticleSlugs: ["nextjs-15-server-components-seo", "core-web-vitals-100-guide"],
    relatedFaqIndices: [1, 3, 5],
  },
  {
    id: "cosmo-solor",
    num: "05",
    category: "WEBSITE DEVELOPMENT",
    engagementScope: "Website Development (July 2026 — Iran Client · Hosted Mirror)",
    client: "CosmoSolar",
    industry: "RENEWABLE ENERGY",
    year: "2026",
    badge: "WEBSITE DEVELOPMENT · HOSTED MIRROR",
    headline: "Clean-Energy Conversion Site",
    metric: "95 / 100",
    metricSub: "LIGHTHOUSE DESKTOP · 90 MOBILE · 100 SEO",
    summary: "Engineered in July 2026 as a custom Next.js solar platform (26 requests, 1,783 KB, 0 console errors), shown via client-approved hosted link.",
    before: "Needed a clean, modern digital platform from July 2026 to present residential and commercial solar solutions clearly.",
    after: "Deployed lightweight Next.js build at concept-cosmoenergy.vercel.app (30 ms TTFB, 2.41 s FCP, 2.48 s full load).",
    workflowUsed: "WEBSITE DEVELOPMENT · NEXT.JS",
    highlights: [
      "30 ms Edge TTFB",
      "26 Total Requests",
      "Residential & Commercial Solar",
    ],
    url: "https://concept-cosmoenergy.vercel.app/",
    ctaText: "Inspect Hosted Site ↗",
    previewImg: "/images/results/cosmo_solor.webp",
    quote: {
      text: "Built in July 2026 to help homeowners and commercial buyers explore solar solutions cleanly—delivering 30 ms edge response and 2.48 s full load via an authorized hosted mirror.",
      author: "CosmoSolar Web Build Overview",
      role: "July 2026 Website Development · Domain Confidential",
    },
    packageUsed: "Website Development & Architecture",
    timeframe: "July 2026 Build",
    locationScope: "Iran · Clean Energy (Hosted Preview Authorized)",
    overview:
      "CosmoSolar partnered with Technavia in July 2026 specifically for Website Development. Based in Iran, the client authorized showcasing our engineering work via a self-hosted Vercel deployment (`concept-cosmoenergy.vercel.app`) while keeping their local production domain confidential. Built with Next.js, the site presents residential and business solar solutions with a streamlined consultation CTA and lightweight asset footprint.",
    challenges: [
      {
        label: "Communicating Technical Solar Offerings",
        detail: "Both homeowners and commercial facility managers needed quick clarity across solar solutions, installation steps, and FAQs.",
      },
      {
        label: "Lightweight Cross-Network Delivery",
        detail: "Minimizing network requests and payload size ensures clean loading across varied regional internet connections.",
      },
      {
        label: "Client Domain Confidentiality",
        detail: "Production Iranian domain stays private while full interactive UX remains testable on Technavia's hosted mirror.",
      },
    ],
    kpis: [
      { metric: "95 / 100", label: "Desktop Lighthouse Performance" },
      { metric: "90 / 100", label: "Mobile Lighthouse Performance" },
      { metric: "100 / 100", label: "Best Practices & SEO (0 CLS)" },
      { metric: "0.3 s FCP", label: "Speed Index 0.6 s · 0 ms TBT" },
    ],
    auditInsights: [
      {
        label: "95 Desktop · 90 Mobile Lighthouse",
        detail: "Verified Google Lighthouse runs scored 95 Performance on desktop (0.3 s FCP, 0.6 s Speed Index) and 90 Performance on mobile with 100/100 SEO & Best Practices.",
      },
      {
        label: "Zero Layout Shift & Blocking Time",
        detail: "Measured 0 CLS and 0 ms Total Blocking Time on desktop, preserving rock-solid visual stability on interactive drawers.",
      },
      {
        label: "Bespoke Vector Solar Iconography",
        detail: "Custom crisp line illustrations simplify technical residential & commercial solar capabilities for everyday homeowners.",
      },
      {
        label: "Modular 4-Step Conversion Flow",
        detail: "Guided users from ROI benefits accordions into an explicit 4-step consultation & installation sequence.",
      },
    ],
    strategyPhases: [
      {
        phase: "July 2026 · Phase 01",
        title: "Clean Energy Positioning & Next.js UI",
        items: [
          {
            label: "Focused Architectural Hero",
            detail: "Paired clean solar residence photography with direct consultation calls to action.",
          },
          {
            label: "Residential & Commercial Solution Hubs",
            detail: "Separated distinct solar offerings cleanly so buyers scan relevant services effortlessly.",
          },
        ],
      },
      {
        phase: "July 2026 · Phase 02",
        title: "Lightweight Optimization & Hosted Delivery",
        items: [
          {
            label: "95 Desktop / 90 Mobile Lighthouse",
            detail: "Engineered lean vector assets and zero-bloat Next.js pages scoring 100 Best Practices and 100 SEO.",
          },
        ],
      },
    ],
    lighthouse: {
      urlLabel: "concept-cosmoenergy.vercel.app (Hosted Mirror)",
      desktop: {
        performance: 95,
        accessibility: 96,
        bestPractices: 100,
        seo: 100,
        fcp: "0.3 s",
        lcp: "1.5 s",
        tbt: "0 ms",
        cls: "0",
        si: "0.6 s",
      },
      mobile: {
        performance: 90,
        accessibility: 96,
        bestPractices: 100,
        seo: 100,
        fcp: "1.0 s",
        lcp: "3.6 s",
        tbt: "80 ms",
        cls: "0",
      },
      note: "Audited with Google Lighthouse on the authorized hosted mirror (concept-cosmoenergy.vercel.app); production Iranian domain remains confidential.",
    },
    featureShowcase: [
      {
        id: "cosmosolar-solutions",
        title: "Custom Line-Art Residential & Commercial Solutions Grid",
        uxTag: "VECTOR DESIGN SYSTEM",
        src: "/images/case-studies/features/cosmosolar-feat-1-solutions.webp",
        alt: "CosmoSolar custom line-art card grid with electric lime icon anchors",
        rationale:
          "Pairs crisp architectural solar line illustrations with bright lime badge anchors so residential and industrial buyers scan offerings without dense technical jargon.",
      },
      {
        id: "cosmosolar-benefits",
        title: "Interactive Solar ROI Benefits Split Panel",
        uxTag: "INTERACTIVE ACCORDION UX",
        src: "/images/case-studies/features/cosmosolar-feat-2-benefits.webp",
        alt: "CosmoSolar Why Solar Energy is a Smart Long-Term Investment interactive list",
        rationale:
          "Combines progressive-disclosure benefit rows (Lower Electricity Bills, Government Incentives, Energy Independence) with real solar site-inspection photography.",
      },
      {
        id: "cosmosolar-steps",
        title: "Sticky 4-Step Consultation-to-Activation Roadmap",
        uxTag: "CONVERSION CLARITY",
        src: "/images/case-studies/features/cosmosolar-feat-3-steps.webp",
        alt: "CosmoSolar From Consultation to Clean Energy in 4 Simple Steps UI",
        rationale:
          "Reduces high-ticket solar purchase anxiety by splitting the onboarding journey into four numbered steps alongside a sticky explainer column.",
      },
    ],
    resultsAchieved: [
      {
        category: "Measured Website Engineering Telemetry",
        items: [
          {
            label: "30 ms TTFB · 2.31 s DOMContentLoaded · 2.48 s Full Load",
            detail: "Measured directly on https://concept-cosmoenergy.vercel.app/ across 26 clean requests (1,783 KB total, 0 errors).",
          },
        ],
      },
    ],
    summaryText:
      "Built in July 2026 as a dedicated Website Development engagement, CosmoSolar demonstrates fast, lightweight Next.js engineering (`30 ms TTFB`, `2.48 s load`, `26 requests`) hosted transparently via an approved mirror.",
    relatedArticleSlugs: ["core-web-vitals-100-guide", "nextjs-15-server-components-seo"],
    relatedFaqIndices: [1, 3, 5],
  },
];

export const WEB_DEVELOPMENT_RESULTS: ResultItem[] = RESULTS.filter(
  (item) => item.category === "WEBSITE DEVELOPMENT"
);

// -------------------------------------------------------------
// SECTORS & CLIENT TYPES
// -------------------------------------------------------------
export const INDUSTRIES: IndustryItem[] = [
  {
    id: "b2b-saas",
    num: "01",
    name: "B2B SaaS & Tech",
    share: "Core Focus",
    workflows: ["Search Growth (SEO/AEO/GEO)", "Web Development", "Lead Automation"],
    description: "Clear product positioning, search-intent landing pages, and AI search clarity for growing software companies.",
    exampleClient: "Representative Sector",
  },
  {
    id: "fintech-finance",
    num: "02",
    name: "Professional & Financial Services",
    share: "Core Focus",
    workflows: ["Search Growth", "Conversion UX", "Intake Workflows"],
    description: "Trust-focused web messaging, authoritative Q&A hubs, and clean enquiry handling without unnecessary friction.",
    exampleClient: "Representative Sector",
  },
  {
    id: "studios-agencies",
    num: "03",
    name: "Agencies & Consultancies",
    share: "Core Focus",
    workflows: ["AEO & GEO Clarity", "Case Structure", "CRM Intake"],
    description: "Clear capability structure and search visibility helping specialist agencies earn qualified buyer enquiries.",
    exampleClient: "TGmedia (Hosted Mirror)",
  },
  {
    id: "ecommerce-brands",
    num: "04",
    name: "D2C & E-Commerce Brands",
    share: "Core Focus",
    workflows: ["Category SEO", "Storefront UX", "Mobile Speed"],
    description: "Search-ready category architecture, product clarity, and smoother mobile shopping journeys.",
    exampleClient: "Seravolve (Live Storefront)",
  },
  {
    id: "healthcare-clinics",
    num: "05",
    name: "Clinics & Healthcare",
    share: "Core Focus",
    workflows: ["Local SEO & AEO", "Appointment UX", "Enquiry Routing"],
    description: "Plain-English treatment explanations, local visibility, and responsive enquiry paths for clinics and practices.",
    exampleClient: "Representative Sector",
  },
];

// -------------------------------------------------------------
// TECHNAVIA TOOLING & ECOSYSTEM
// -------------------------------------------------------------
export const TOOLS: ToolItem[] = [
  {
    id: "nextjs",
    num: "01",
    name: "Modern Web Frameworks",
    category: "WEBSITES",
    description: "Clean, fast server-rendered and CMS frontends selected around maintainability and mobile speed.",
    connectsTo: ["Next.js", "TypeScript", "Shopify", "WordPress"],
    workflowCount: 0,
    since: "Scoped",
  },
  {
    id: "schema-seo",
    num: "02",
    name: "Technical SEO & Schema",
    category: "SEARCH SEO",
    description: "Crawlability audits, clean internal linking, and JSON-LD structured data applied where helpful.",
    connectsTo: ["Google Search Console", "Schema.org", "Analytics"],
    workflowCount: 0,
    since: "Scoped",
  },
  {
    id: "llm-engines",
    num: "03",
    name: "AEO & GEO Visibility Testing",
    category: "AEO / GEO",
    description: "Answer clarity, entity consistency, and periodic checking using a consistent set of real buyer prompts.",
    connectsTo: ["ChatGPT Search", "Perplexity", "Gemini"],
    workflowCount: 0,
    since: "Scoped",
  },
  {
    id: "langchain-python",
    num: "04",
    name: "Enquiry Classification & Logic",
    category: "INTAKE LOGIC",
    description: "Deterministic form rules and optional AI categorization to organize inbound enquiries cleanly.",
    connectsTo: ["Form Payloads", "Routing Rules", "Alerts"],
    workflowCount: 0,
    since: "Scoped",
  },
  {
    id: "automation-webhooks",
    num: "05",
    name: "CRM & Workflow Integrations",
    category: "AUTOMATION",
    description: "Practical webhooks syncing forms, emails, notifications, and customer tracking tools reliably.",
    connectsTo: ["n8n", "CRMs", "Email & WhatsApp"],
    workflowCount: 0,
    since: "Scoped",
  },
  {
    id: "edge-infrastructure",
    num: "06",
    name: "Hosting & Core Web Telemetry",
    category: "INFRASTRUCTURE",
    description: "Clean hosting configuration, asset optimization, and analytics monitoring tied to real visitor outcomes.",
    connectsTo: ["Core Web Vitals", "GA4", "CDN Hosting"],
    workflowCount: 0,
    since: "Scoped",
  },
];

// -------------------------------------------------------------
// HOME FAQS
// -------------------------------------------------------------
export const FAQS: FaqItem[] = [
  {
    num: "01",
    category: "SEARCH GROWTH",
    question: "What is Technavia's Search Growth Partnership?",
    answer:
      "It is our flagship recurring monthly programme combining traditional and technical SEO, keyword and intent research, content improvements, internal linking, ethical backlinks, AEO answer optimization, GEO entity clarity, and consistent AI prompt benchmarking—all scoped around your business, competition, and website.",
  },
  {
    num: "02",
    category: "AEO & GEO",
    question: "How do AEO and GEO help with ChatGPT, Gemini, and Perplexity?",
    answer:
      "AEO focuses on direct, question-focused answers across your site, while GEO strengthens brand entity signals, structured schema, and off-site clarity. We check AI visibility over time using a consistent prompt set—while being clear that AI answers vary by platform, user, location, context, and time.",
  },
  {
    num: "03",
    category: "WEBSITES",
    question: "Are Website Development and AI Automation included automatically?",
    answer:
      "No—full website builds, major UX overhauls, and workflow automation are scoped separately as focused project engagements. That way clients focused only on monthly SEO growth do not pay for unwanted web rebuilds.",
  },
  {
    num: "04",
    category: "PRICING & SCOPE",
    question: "How are Technavia's monthly plans and custom projects priced?",
    answer:
      "Monthly plans start with Search Visibility (₹25,000/month for SEO, AEO & GEO) and Growth & Conversion (₹35,000/month adding ongoing conversion optimization and agreed minor site improvements). Custom Growth Systems, full website builds, and AI automations are scoped individually—see our Pricing page for full details.",
  },
  {
    num: "05",
    category: "EXPECTATIONS",
    question: "Do you guarantee top Google rankings or specific traffic numbers?",
    answer:
      "No reputable agency can honestly guarantee specific ranking positions or fixed AI placements, because search engines and AI platforms continuously evolve. We guarantee honest work on technical health, clear content, ethical authority, and transparent reporting.",
  },
  {
    num: "06",
    category: "OWNERSHIP",
    question: "Do we keep full ownership of our website, content, and systems?",
    answer:
      "Yes. Any website code, copy improvements, schema markup, or custom workflows delivered under paid engagements belong cleanly to your business with straightforward handover documentation.",
  },
];

// -------------------------------------------------------------
// ARTICLES & INSIGHTS
// -------------------------------------------------------------
export const ARTICLES: ArticleItem[] = [
  {
    slug: "brand-tracking-chatgpt-perplexity-gemini",
    status: "published",
    type: "Guide",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 3, 2026",
    publishedIso: "2026-12-03",
    updatedIso: "2026-12-03",
    readTime: "7 min read",
    title: "Brand Tracking in ChatGPT, Perplexity & Gemini",
    subtitle: "How to monitor AI mentions, share of voice, sentiment, and citations without flawed spot-checks",
    excerpt:
      "Measure AI visibility, share of voice, and citations across ChatGPT, Perplexity, and Gemini accurately without branded-prompt bias.",
    coverImage: "/images/office/seo-studio.webp",
    coverImageAlt: "Technavia Technology strategy workstation analyzing AI search brand visibility",
    tags: ["AI Brand Tracking", "ChatGPT", "Perplexity", "Gemini", "GEO", "Share of Voice"],
    author: {
      name: "Technavia Technology",
      role: "Search & GEO Strategy",
    },
    keyTakeaways: [
      "AI brand tracking measures how frequently AI assistants name, rank, describe, and cite your business across a repeatable panel of unbranded buyer questions.",
      "Keep aided (branded) and unaided (category) prompts strictly separated—counting answers that already contain your brand name inflates visibility scores artificially.",
      "Before chasing copy rewrites, verify that retrieval crawlers such as OAI-SearchBot, PerplexityBot, and Googlebot can access server-rendered HTML on your site.",
      "ChatGPT, Perplexity, and Gemini update dynamically by user context and location, so repeatable monthly prompt sets outperform casual one-off searches.",
    ],
    content: [
      "Checking how ChatGPT, Perplexity, or Gemini describes your business is very different from checking a Google keyword ranking. Search engines return ten blue links and expose click and impression data inside Google Search Console. Conversational answer engines typically synthesize a short shortlist of options and often drop links altogether unless grounded web retrieval is triggered.",
      "If your evaluation consists of opening your personal ChatGPT history and asking about your own company name, you are measuring memory personalization and branded recall—not real discovery performance. This guide lays out a grounded methodology to track brand visibility across ChatGPT, Perplexity, and Gemini consistently.",
    ],
    sections: [
      {
        id: "what-is-ai-brand-tracking",
        heading: "What is brand tracking in ChatGPT, Perplexity, and Gemini?",
        paragraphs: [
          "AI brand tracking is the structured process of running a fixed set of buyer questions across conversational answer engines to record whether your company is mentioned, how prominently it is positioned, whether sentiment is accurate, and which web URLs are cited as supporting evidence.",
          "Unlike Google Search Console, answer platforms do not provide an official impression report segmented by every unbranded prompt a user types. Tracking therefore relies on repeatable prompt panels evaluated on a defined cadence, paired with server crawl checks to ensure pages are actually reachable—a foundation also covered in our primer on [how AEO and GEO improve AI brand clarity](/blogs/ranking-in-chatgpt-perplexity).",
        ],
        callout: {
          title: "AI answers vary by context, prompt phrasing, and time",
          body: "No tool or SEO agency can guarantee a fixed ranking inside generative models. Track directional consistency over a stable prompt library rather than reacting to a single chat transcript.",
          tone: "lime",
        },
      },
      {
        id: "why-spot-checks-mislead",
        heading: "Why do casual manual AI checks produce misleading metrics?",
        paragraphs: [
          "Three methodological errors spoil almost every informal audit we inspect. Each error turns real signal into noise and leads teams to celebrate flat performance—or panic over harmless math shifts.",
        ],
        subheadings: [
          {
            heading: "1. Blending aided and unaided prompts into one score",
            paragraphs: [
              "An unaided category query (such as evaluating service providers for commercial web performance) tests whether an assistant discovers you on merit. An aided prompt that already names your company only checks what the assistant says once prompted. Combining both into one visibility percentage exaggerates market presence.",
            ],
          },
          {
            heading: "2. Treating branded prompts as organic wins",
            paragraphs: [
              "Seeing your company summarized favorably when a buyer asks for pricing on your exact brand name confirms accuracy and entity health, not new demand capture. Keep branded accuracy tracking separate from competitive discovery tracking.",
            ],
          },
          {
            heading: "3. Misreading average position drops after gaining new mentions",
            paragraphs: [
              "Imagine your brand was previously cited #1 on only 2 prompts, then expands to #4 on 6 additional prompts. Average numerical rank changes from 1.0 to 3.25—which looks worse on a naive dashboard even though total visibility quadrupled. Always track total mentions and appearance rate beside position.",
            ],
          },
        ],
      },
      {
        id: "core-metrics-to-measure",
        heading: "Which metrics actually matter when tracking AI visibility?",
        paragraphs: [
          "Skip invented aggregate health scores whose weights nobody can explain. Track the five discrete outputs listed below, broken out cleanly per engine (ChatGPT, Perplexity, Gemini) and per prompt type.",
        ],
        table: {
          caption: "Five Core Metrics for AI Brand Tracking Across ChatGPT, Perplexity & Gemini",
          headers: ["Metric", "What It Measures", "Watch Out For"],
          rows: [
            [
              "Unaided Visibility Rate",
              "Share of category/problem prompts naming your brand.",
              "Do not mix branded prompts into this denominator.",
            ],
            [
              "Share of Voice (SoV)",
              "Your brand mentions vs. named direct competitors on the same panel.",
              "Verify competitors match actual category rivals, not forums.",
            ],
            [
              "Prominence Position",
              "Order your brand appears inside synthesized recommendations (1st, 2nd, etc.).",
              "Read alongside mention count so new mentions don't look like drops.",
            ],
            [
              "Citation Rate & URL Split",
              "How often the engine links to your domain vs. third-party pages.",
              "Separately classify owned pages vs. editorial, G2/Clutch, and forums.",
            ],
            [
              "Factual Accuracy & Sentiment",
              "Whether services, pricing model, and geography match verified reality.",
              "Check for outdated legacy claims, wrong domains, or name collisions.",
            ],
          ],
        },
        chartSvg: {
          title: "Repeatable AI Brand Tracking Architecture",
          caption: "Keep crawler checks, unbranded prompt panels, branded accuracy checks, and citation classification isolated from each other.",
          source: "Technavia Article Studio · AEO/GEO Measurement Framework",
          svgMarkup: `<svg viewBox="0 0 640 240" role="img" aria-label="Four-lane AI brand tracking pipeline showing crawler access, unaided discovery prompts, branded accuracy prompts, and citation audit" style="max-width:100%;height:auto;font-family:var(--font-mono),monospace">
  <rect x="8" y="14" width="144" height="212" rx="14" fill="#0B0D10" stroke="#D4F542" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="80" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#D4F542">1. CRAWL ACCESS</text>
  <text x="80" y="74" text-anchor="middle" font-size="10" fill="#F8F8F5">OAI-SearchBot</text>
  <text x="80" y="96" text-anchor="middle" font-size="10" fill="#F8F8F5">PerplexityBot</text>
  <text x="80" y="118" text-anchor="middle" font-size="10" fill="#F8F8F5">Googlebot</text>
  <text x="80" y="156" text-anchor="middle" font-size="9.5" fill="#A8B0BC">Server HTML &amp;</text>
  <text x="80" y="172" text-anchor="middle" font-size="9.5" fill="#A8B0BC">robots.txt verified</text>

  <line x1="152" y1="120" x2="168" y2="120" stroke="#D4F542" stroke-width="1.5"/>

  <rect x="168" y="14" width="144" height="212" rx="14" fill="#0B0D10" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="240" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#7DD3FC">2. UNAIDED PANEL</text>
  <text x="240" y="74" text-anchor="middle" font-size="10" fill="#F8F8F5">Category queries</text>
  <text x="240" y="96" text-anchor="middle" font-size="10" fill="#F8F8F5">Problem queries</text>
  <text x="240" y="118" text-anchor="middle" font-size="10" fill="#F8F8F5">Region qualifiers</text>
  <text x="240" y="156" text-anchor="middle" font-size="9.5" fill="#A8B0BC">Yields Visibility %</text>
  <text x="240" y="172" text-anchor="middle" font-size="9.5" fill="#A8B0BC">&amp; Share of Voice</text>

  <line x1="312" y1="120" x2="328" y2="120" stroke="#38BDF8" stroke-width="1.5"/>

  <rect x="328" y="14" width="144" height="212" rx="14" fill="#0B0D10" stroke="#FFFFFF" stroke-opacity="0.2" stroke-width="1.5"/>
  <text x="400" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">3. AIDED CHECKS</text>
  <text x="400" y="74" text-anchor="middle" font-size="10" fill="#F8F8F5">"[Brand] pricing"</text>
  <text x="400" y="96" text-anchor="middle" font-size="10" fill="#F8F8F5">"[Brand] reviews"</text>
  <text x="400" y="118" text-anchor="middle" font-size="10" fill="#F8F8F5">"[Brand] vs X"</text>
  <text x="400" y="156" text-anchor="middle" font-size="9.5" fill="#A8B0BC">Audits factual</text>
  <text x="400" y="172" text-anchor="middle" font-size="9.5" fill="#A8B0BC">entity accuracy</text>

  <line x1="472" y1="120" x2="488" y2="120" stroke="#D4F542" stroke-width="1.5"/>

  <rect x="488" y="14" width="144" height="212" rx="14" fill="#0B0D10" stroke="#D4F542" stroke-opacity="0.45" stroke-width="1.5"/>
  <text x="560" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#D4F542">4. CITATION AUDIT</text>
  <text x="560" y="74" text-anchor="middle" font-size="10" fill="#F8F8F5">Owned URLs</text>
  <text x="560" y="96" text-anchor="middle" font-size="10" fill="#F8F8F5">Editorial press</text>
  <text x="560" y="118" text-anchor="middle" font-size="10" fill="#F8F8F5">Directories/UGC</text>
  <text x="560" y="156" text-anchor="middle" font-size="9.5" fill="#A8B0BC">Separates site work</text>
  <text x="560" y="172" text-anchor="middle" font-size="9.5" fill="#A8B0BC">from off-site PR</text>
</svg>`,
        },
      },
      {
        id: "engine-differences",
        heading: "How do ChatGPT, Perplexity, and Gemini differ in tracking?",
        paragraphs: [
          "Although business buyers move back and forth among all three assistants, each system relies on different crawl controls and grounding paths according to official documentation from OpenAI, Perplexity, and Google.",
        ],
        table: {
          caption: "Official Search Retrieval & Crawler Behavior by Platform",
          headers: ["Platform", "Search Index Crawler", "Live User Fetcher", "Key Tracking Note"],
          rows: [
            [
              "ChatGPT (OpenAI)",
              "OAI-SearchBot (separate from GPTBot training crawler)",
              "ChatGPT-User (on-demand user fetches)",
              "Blocking GPTBot opts out of model training without removing your site from ChatGPT Search, provided OAI-SearchBot is allowed.",
            ],
            [
              "Perplexity AI",
              "PerplexityBot (discovery/index crawler)",
              "Perplexity-User (live answer retrieval)",
              "Citations lean heavily on inline source attribution, page freshness, and answer extractability across third-party and owned URLs.",
            ],
            [
              "Google Gemini / AI Overviews",
              "Googlebot (Search index & AI features)",
              "Shared Google Search serving infrastructure",
              "Google confirms AI Overviews and AI Mode build on core Search eligibility; blocking Google-Extended does not opt a page out of AI Overviews.",
            ],
          ],
        },
      },
      {
        id: "how-to-build-workflow",
        heading: "How should your business set up a monthly AI brand tracking routine?",
        paragraphs: [
          "You do not need expensive enterprise software just to start tracking honestly. A focused routine combines four monthly checks tied directly to real buyer intent:",
        ],
        bullets: [
          "Verify crawler reachability first: Inspect robots.txt, CDN/WAF rules, and raw served HTML to confirm pages do not depend solely on delayed client-side JavaScript to render core copy.",
          "Lock a 20-to-35 prompt benchmark set: Draw questions from actual Search Console queries, sales calls, and service comparisons—keeping unaided and branded prompts in separate tabs.",
          "Inspect the cited URLs, not just brand mentions: When a directory or industry guide outranks you inside citations, updating a generic blog post alone will not fix an off-site authority gap.",
          "Pair AI checks with traditional metrics: Evaluate organic clicks, Search Console impressions, and qualified enquiries via our [Search Growth Partnership](/services/seo) and [transparent monthly plans](/pricing).",
        ],
      },
    ],
    faqs: [
      {
        question: "Does blocking GPTBot hide my website from ChatGPT Search?",
        answer:
          "No. Per OpenAI's official crawler documentation, GPTBot governs foundation model training while OAI-SearchBot governs inclusion in ChatGPT search results. Disallowing GPTBot keeps your content out of training datasets without blocking OAI-SearchBot search citations.",
      },
      {
        question: "Why doesn't Google Search Console show exact ChatGPT or Perplexity rankings?",
        answer:
          "Google Search Console reports impressions, clicks, and positions exclusively across Google Search properties, including Google AI features integrated with Search. Third-party engines such as ChatGPT and Perplexity operate separate retrieval layers and require dedicated prompt testing.",
      },
      {
        question: "Should we add branded prompts to raise our AI visibility percentage?",
        answer:
          "No. Adding prompts that already contain your brand name artificially lifts your average visibility score without reflecting how unfamiliar buyers discover you. Keep aided accuracy checks completely separate from unaided category prompts.",
      },
      {
        question: "What happens if an AI assistant cites competitors instead of our site?",
        answer:
          "First check whether search bots can fetch plain HTML cleanly without WAF or JavaScript blocks. Next inspect the actual URLs the assistant cited: if third-party directories or comparison pages dominate, strengthen external profile consistency alongside clear [entity SEO and Schema.org foundations](/blogs/entity-graph-optimization-geo).",
      },
    ],
    sources: [
      {
        title: "AI Features and Your Website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
        retrievedDate: "2026-12-03",
      },
      {
        title: "Overview of OpenAI Crawlers (OAI-SearchBot, GPTBot, ChatGPT-User)",
        publisher: "OpenAI Platform Documentation",
        url: "https://developers.openai.com/api/docs/bots",
        retrievedDate: "2026-12-03",
      },
      {
        title: "Perplexity Crawlers (PerplexityBot and Perplexity-User)",
        publisher: "Perplexity AI Documentation",
        url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
        retrievedDate: "2026-12-03",
      },
    ],
  },
  {
    slug: "perplexity-ai-ranking-factors",
    status: "published",
    type: "Guide",
    category: "AI Visibility",
    date: "December 2026",
    lastUpdated: "December 3, 2026",
    publishedIso: "2026-12-03",
    updatedIso: "2026-12-03",
    readTime: "7 min read",
    title: "Perplexity AI Ranking Factors: What Matters Most",
    subtitle: "How PerplexityBot and Perplexity-User select sources—and which page signals earn citations",
    excerpt:
      "See how PerplexityBot and Perplexity-User retrieve sources, plus the technical, freshness, and citation factors that matter most.",
    coverImage: "/images/case-studies/night_pipeline.webp",
    coverImageAlt: "Server pipeline and structured web architecture for Perplexity citation retrieval",
    tags: ["Perplexity AI", "PerplexityBot", "AEO", "GEO", "Citations", "Technical SEO"],
    author: {
      name: "Technavia Technology",
      role: "Technical SEO & GEO Engineering",
    },
    keyTakeaways: [
      "Perplexity relies on real-time retrieval-augmented generation (RAG) powered by PerplexityBot for indexing and Perplexity-User for live answer fetches.",
      "Allowing PerplexityBot in robots.txt and serving readable content in initial HTML are hard prerequisites—blocking the crawler prevents Perplexity from indexing page copy.",
      "Unlike generic brand prose, Perplexity rewards clear answer-first openings, clean heading hierarchy, visible update timestamps with matching schema, and specific verifiable facts.",
      "High domain authority across Google helps, but independent comparisons, documentation, and third-party directory corroboration heavily influence who gets cited inline.",
    ],
    content: [
      "Perplexity operates differently from classic search engines: every answer is built in real time with numbered inline footnotes pointing directly back to source web pages. Because buyers routinely click those citation pills to verify pricing, technical specs, or vendor credibility, businesses naturally ask what determines whether Perplexity cites their page.",
      "While Perplexity does not publish a numeric scoring algorithm, its official crawler documentation and observed retrieval behavior point to clear technical, editorial, and off-site foundations that consistently separate cited pages from invisible ones.",
    ],
    sections: [
      {
        id: "how-perplexity-retrieves-sources",
        heading: "How does Perplexity choose which websites to rank and cite?",
        paragraphs: [
          "Perplexity combines index retrieval with live web fetching and neural reranking. When a user submits a query, the platform retrieves candidate URLs relevant to sub-questions, inspects extractable text passages, evaluates freshness and source reliability, and synthesizes a concise answer with numbered inline citations.",
          "Notice the critical prerequisite: if a firewall, aggressive bot filter, or client-side rendering delay blocks crawlers from reading your page text at HTTP fetch time, no keyword tweak can win the citation. Keeping clean server-rendered HTML—just as we detail in our guide on [clean HTML structure and site speed](/blogs/nextjs-15-server-components-seo)—is step one.",
        ],
        chartSvg: {
          title: "How Perplexity Moves From Query to Inline Citation",
          caption: "Technical crawlability and initial HTML readability filter candidates before editorial extractability is ever evaluated.",
          source: "Perplexity Official Crawler Docs & Technavia Technical GEO Audit Workflow",
          svgMarkup: `<svg viewBox="0 0 640 210" role="img" aria-label="Four stage Perplexity retrieval pipeline: Query Expansion, PerplexityBot Crawl Check, Passage Extraction and Freshness Reranking, Inline Citation Output" style="max-width:100%;height:auto;font-family:var(--font-mono),monospace">
  <rect x="10" y="25" width="142" height="160" rx="14" fill="#0B0D10" stroke="#38BDF8" stroke-opacity="0.5" stroke-width="1.5"/>
  <text x="81" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7DD3FC">STAGE 01</text>
  <text x="81" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Sub-Query</text>
  <text x="81" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Retrieval</text>
  <text x="81" y="132" text-anchor="middle" font-size="9.5" fill="#A8B0BC">Splits intent into</text>
  <text x="81" y="148" text-anchor="middle" font-size="9.5" fill="#A8B0BC">focused web lookups</text>

  <path d="M154 105 L170 105" stroke="#D4F542" stroke-width="2"/>

  <rect x="170" y="25" width="142" height="160" rx="14" fill="#0B0D10" stroke="#D4F542" stroke-opacity="0.55" stroke-width="1.5"/>
  <text x="241" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#D4F542">STAGE 02</text>
  <text x="241" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Crawler &amp; HTML</text>
  <text x="241" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Access Gate</text>
  <text x="241" y="132" text-anchor="middle" font-size="9.5" fill="#A8B0BC">PerplexityBot allowed;</text>
  <text x="241" y="148" text-anchor="middle" font-size="9.5" fill="#A8B0BC">raw text in HTML</text>

  <path d="M314 105 L330 105" stroke="#D4F542" stroke-width="2"/>

  <rect x="330" y="25" width="142" height="160" rx="14" fill="#0B0D10" stroke="#38BDF8" stroke-opacity="0.5" stroke-width="1.5"/>
  <text x="401" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7DD3FC">STAGE 03</text>
  <text x="401" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Freshness &amp;</text>
  <text x="401" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Fact Extraction</text>
  <text x="401" y="132" text-anchor="middle" font-size="9.5" fill="#A8B0BC">Direct definitions,</text>
  <text x="401" y="148" text-anchor="middle" font-size="9.5" fill="#A8B0BC">tables &amp; dateModified</text>

  <path d="M474 105 L490 105" stroke="#D4F542" stroke-width="2"/>

  <rect x="490" y="25" width="142" height="160" rx="14" fill="#0B0D10" stroke="#D4F542" stroke-opacity="0.65" stroke-width="1.5"/>
  <text x="561" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="#D4F542">STAGE 04</text>
  <text x="561" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Inline Source</text>
  <text x="561" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#F8F8F5">Footnote Link</text>
  <text x="561" y="132" text-anchor="middle" font-size="9.5" fill="#A8B0BC">Attributed domain</text>
  <text x="561" y="148" text-anchor="middle" font-size="9.5" fill="#A8B0BC">next to specific claim</text>
</svg>`,
        },
      },
      {
        id: "perplexitybot-vs-perplexity-user",
        heading: "PerplexityBot vs. Perplexity-User: Why crawler access comes first",
        paragraphs: [
          "According to Perplexity's official crawler documentation, the platform relies on two distinct user agents—neither of which is used to pre-train foundation models, and both of which publish verifiable JSON IP lists.",
        ],
        table: {
          caption: "Perplexity User Agents & Robots.txt Behavior",
          headers: ["User Agent", "Primary Purpose", "Robots.txt Handling", "Impact If Blocked"],
          rows: [
            [
              "PerplexityBot",
              "Indexing & surfacing websites across Perplexity search answers.",
              "Honours robots.txt strictly (Allow / Disallow updates within ~24h).",
              "Your domain may still appear by name or headline only, without indexed body text or deep citations.",
            ],
            [
              "Perplexity-User",
              "Real-time page visits triggered when an individual user asks a direct question.",
              "Follows live user action rather than scheduled background crawling.",
              "WAF / Cloudflare bot challenges blocking its IPs cause timeouts and dropped live answers.",
            ],
          ],
        },
        callout: {
          title: "Watch silent CDN and security rule blocks",
          body: "Many teams allow PerplexityBot in robots.txt while an overly strict WAF rule challenges automated fetchers at the server edge. Confirm real HTTP 200 delivery in server logs.",
          tone: "warning",
        },
      },
      {
        id: "what-factors-matter-most",
        heading: "Which on-page and off-site signals matter most for Perplexity?",
        paragraphs: [
          "Once retrieval access and indexation are confirmed, four practical qualities decide whether Perplexity lifts your passage cleanly instead of skipping to a competitor or third-party roundup.",
        ],
        subheadings: [
          {
            heading: "1. Answer-first openings and self-contained passages",
            paragraphs: [
              "Avoid delaying the main point behind three paragraphs of scene-setting prose. Open major H2 sections with a crisp 40-to-60 word factual answer that names the entity or product explicitly next to its capability so lifted sentences still make sense outside the full article.",
            ],
          },
          {
            heading: "2. Factual specificity backed by primary citations",
            paragraphs: [
              "Vague marketing adjectives cannot be cited cleanly as evidence. Concrete definitions, exact pricing or technical constraints, transparent methodologies, and inline attributions to Tier 1 primary sources give answer engines verifiable statements to quote.",
            ],
          },
          {
            heading: "3. Real freshness signals and matching schema dates",
            paragraphs: [
              "For rapidly moving software, search, and AI topics, up-to-date content carries visible weight. Display accurate publication and update dates on the visible page and mirror them honestly inside BlogPosting JSON-LD (datePublished and dateModified) only when meaningful material changes occur.",
            ],
          },
          {
            heading: "4. Corroboration across third-party sources",
            paragraphs: [
              "Perplexity rarely treats a brand's own sales page as sole proof for subjective queries like 'best provider' comparisons. Consistent entity profiles across LinkedIn, Crunchbase, Clutch, and credible independent articles corroborate what your own website claims—without relying on spammy directory dumps.",
            ],
          },
        ],
      },
      {
        id: "what-does-not-work",
        heading: "What myths waste time when optimizing for Perplexity?",
        paragraphs: [
          "Just as Google Search Central explicitly clarifies for AI search features, there is no secret Perplexity meta tag or special markdown trick that overrides weak page substance. Several popular shortcuts backfire directly:",
        ],
        bullets: [
          "Creating dozens of near-identical location or synonym pages: Scaled thin pages trigger spam filters rather than citation trust.",
          "Assuming an llms.txt file replaces crawlable HTML: llms.txt can serve as a helpful index summary, yet crawlers still inspect real rendered page content and structured markup.",
          "Faking dateModified timestamps without substantive edits: Manipulating schema dates while leaving stale facts creates trust mismatches that hurt long-term authority.",
          "Separating AI optimization from real SEO and conversion UX: If you want structured ongoing implementation, review our [Search Growth Partnership](/services/seo), [entity and Schema.org guide](/blogs/entity-graph-optimization-geo), or [monthly engagement scope](/pricing).",
        ],
      },
    ],
    faqs: [
      {
        question: "Does ranking #1 on Google guarantee a Perplexity citation?",
        answer:
          "No. Perplexity blends traditional web retrieval with neural reranking focused on passage relevance, freshness, and source clarity. Strong Google SEO is a major head start, yet structured, clearly sourced mid-ranking pages frequently earn citations over vague top-ranking pages.",
      },
      {
        question: "Should I allow PerplexityBot in robots.txt?",
        answer:
          "Yes, if you want Perplexity to index full page copy and cite your guides with direct links. Per Perplexity's documentation, PerplexityBot is used strictly for search indexing rather than training foundation models.",
      },
      {
        question: "Does Perplexity use structured data like Schema.org JSON-LD?",
        answer:
          "Structured JSON-LD (BlogPosting, Organization, BreadcrumbList, and visible FAQPage markup) helps clarify entity relationships, authorship, and update timestamps when those details visibly appear on the page.",
      },
      {
        question: "How long does it take for robots.txt updates to affect Perplexity?",
        answer:
          "According to Perplexity's official crawler documentation, changes made to robots.txt directives typically take up to 24 hours to be reflected across their indexing systems.",
      },
    ],
    sources: [
      {
        title: "Perplexity Crawlers Documentation (PerplexityBot & Perplexity-User)",
        publisher: "Perplexity AI",
        url: "https://docs.perplexity.ai/docs/resources/perplexity-crawlers",
        retrievedDate: "2026-12-03",
      },
      {
        title: "AI Features and Your Website",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
        retrievedDate: "2026-12-03",
      },
      {
        title: "Creating Helpful, Reliable, People-First Content",
        publisher: "Google Search Central",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        retrievedDate: "2026-12-03",
      },
    ],
  },
  {
    slug: "ranking-in-chatgpt-perplexity",
    type: "Guide",
    category: "AI Visibility",
    date: "November 2025",
    readTime: "6 min read",
    title: "How AEO & GEO Help Businesses Earn Visibility in AI Answers",
    excerpt:
      "How clear service explanations, entity consistency, and structured content help ChatGPT, Gemini, and Perplexity understand your business without chasing hype.",
    coverImage: "/images/office/seo-studio.webp",
    tags: ["AEO", "GEO", "Entity Clarity", "AI Search", "Perplexity"],
    featured: true,
    author: {
      name: "Technavia Technology",
      role: "Search & Growth Strategy",
    },
    content: [
      "More business buyers now ask ChatGPT, Gemini, and Perplexity to summarize categories, compare options, and explain who handles specific services before they ever click a website link.",
      "Unlike classic search rankings, AI answers vary by platform, user prompt phrasing, location, browsing context, and time. Nobody can truthfully promise fixed placement inside generative answers.",
      "What does consistently improve your odds is Answer Engine Optimization (AEO) paired with Generative Engine Optimization (GEO)—three grounded habits rather than technical tricks.",
      "First: plain-English service clarity. State who you serve, what problems you solve, where you operate, and how your commercial offer works without hiding behind vague jargon.",
      "Second: brand and entity consistency. Your website copy, Schema.org markup, LinkedIn, Crunchbase, Clutch, and directory profiles should all tell the exact same factual story.",
      "Third: consistent benchmark testing. Instead of guessing month to month, track how core buyer prompts mention or describe your business over time alongside real search console impressions and enquiries.",
    ],
  },
  {
    slug: "core-web-vitals-100-guide",
    type: "Guide",
    category: "Web Engineering",
    date: "October 2025",
    readTime: "5 min read",
    title: "Why Website Speed & Core Web Vitals Still Matter for Conversion & SEO",
    excerpt:
      "Separating real-world mobile usability from vanity speed scores—and why cleaner, lighter web pages keep visitors long enough to enquire.",
    coverImage: "/images/case-studies/tools_architecture.webp",
    tags: ["Core Web Vitals", "Mobile UX", "Technical SEO", "Conversion"],
    author: {
      name: "Technavia Technology",
      role: "Web & Technical SEO",
    },
    content: [
      "Page speed does not guarantee rankings on its own, and chasing an abstract lab score at the expense of real user clarity rarely grows revenue.",
      "At the same time, bloated scripts, heavy video embeds, and jumping mobile layouts create immediate friction—especially for buyers arriving from mobile search or campaigns.",
      "Good Core Web Vitals focus on three practical user realities: the main content loads promptly (LCP), taps and menus respond smoothly (INP), and buttons stay steady while loading (CLS).",
      "In practice, lab diagnostics highlight code bottlenecks cleanly, while Search Console field data confirms how actual visitors experience your site across real devices and networks.",
      "Trimming unnecessary third-party scripts, optimizing images, and simplifying page structure protects user attention so strong SEO copy actually gets read.",
    ],
  },
  {
    slug: "automating-b2b-lead-pipeline",
    type: "Guide",
    category: "AI Automations",
    date: "September 2025",
    readTime: "6 min read",
    title: "Practical Lead Handling & Workflow Automation for Growing Teams",
    excerpt:
      "How prompt enquiry notifications, structured routing, and clean CRM syncing prevent warm prospects from sitting idle in shared inboxes.",
    coverImage: "/images/case-studies/insights_3.webp",
    tags: ["Lead Handling", "Workflows", "CRM Sync", "Operations"],
    author: {
      name: "Technavia Technology",
      role: "Growth Systems",
    },
    content: [
      "Improving your Google and AI visibility only delivers commercial returns if your business actually handles the resulting enquiries promptly and cleanly.",
      "In many growing service businesses, form submissions sit inside shared email folders until someone manually copies contact notes into spreadsheets or a CRM hours later.",
      "Practical workflow automation solves this without rebuilding your company around complicated software: capture the form payload cleanly, organize key context, send a polite confirmation, and alert the right team member.",
      "Rather than promising unrealistic sub-second SLAs regardless of external API latency, reliable workflows prioritize validation, clear logging, and straightforward human handoff when a prospect is ready to talk.",
    ],
  },
  {
    slug: "entity-graph-optimization-geo",
    type: "Guide",
    category: "AI Visibility",
    date: "August 2025",
    readTime: "7 min read",
    title: "Entity SEO & Schema Markup in Plain English",
    excerpt:
      "How consistent business identity, Schema.org markup, and reputable profiles prevent search engines and AI tools from confusing your brand.",
    coverImage: "/images/case-studies/night_pipeline.webp",
    tags: ["Entity SEO", "Schema.org", "Brand Clarity", "GEO"],
    author: {
      name: "Technavia Technology",
      role: "Search & Entity Strategy",
    },
    content: [
      "When two companies share similar names or vague website descriptions, both Google and AI search tools hesitate—or cite the wrong organization entirely.",
      "Entity SEO is simply making sure your company is unmistakable as one real business: consistent name, headquarters location, core services, and verified third-party profiles connected via clean Schema.org markup.",
      "Good JSON-LD schema never compensates for weak copy on the visible page, and it is never a magic ranking switch. Think of it as clean machine-readable labels confirming what your page already explains clearly.",
      "When your homepage, About page, service descriptions, and LinkedIn/Clutch/directory entries align seamlessly, both buyers and automated search systems interpret your expertise with far less ambiguity.",
    ],
  },
  {
    slug: "nextjs-15-server-components-seo",
    type: "Guide",
    category: "Web Engineering",
    date: "July 2025",
    readTime: "6 min read",
    title: "Why Clean HTML & Site Structure Help Both Users and Search Crawlers",
    excerpt:
      "How server-rendered content, clear headings, and logical internal links make websites easier to crawl, maintain, and convert.",
    coverImage: "/images/case-studies/insights_4.webp",
    tags: ["Site Structure", "Crawlability", "HTML", "Web Performance"],
    author: {
      name: "Technavia Technology",
      role: "Web Architecture",
    },
    content: [
      "When websites depend heavily on complex client-side scripts just to show basic headings and service text, search crawlers and lightweight readers have to work much harder to interpret what the page sells.",
      "Clean, server-rendered HTML delivers your core headlines, explanations, structured links, and metadata straight in the initial response—improving crawlability and speeding up first impressions on slower connections.",
      "Just as important as the framework underneath is clear information architecture: distinct URLs for each core service, honest anchor text between related pages, and straightforward paths to get in touch.",
    ],
  },
  {
    slug: "autonomous-crm-sync-agents",
    type: "Guide",
    category: "AI Automations",
    date: "June 2025",
    readTime: "7 min read",
    title: "Connecting Website Enquiries to Your CRM Without Fragile Hacks",
    excerpt:
      "Practical patterns for validation, retry handling, and transparent error alerts when integrating forms with third-party business tools.",
    coverImage: "/images/tech/web_dev_seo.webp",
    tags: ["CRM Integration", "Webhooks", "Error Handling", "Workflows"],
    author: {
      name: "Technavia Technology",
      role: "Automation Delivery",
    },
    content: [
      "No integration stays healthy automatically forever. Third-party APIs update, rate limits tighten, and form fields evolve over time.",
      "Instead of claiming workflows never fail, resilient business automation plans for failures cleanly: validate payloads at capture, log submissions safely before downstream steps run, and send clear alerts if an external service rejects an update.",
      "Combined with straightforward documentation and optional ongoing maintenance, teams gain dependable workflow support without blind spots.",
    ],
  },
];

// Non-indexed editorial drafts previewable at /blogs/drafts/[slug] prior to publication approval
export const DRAFT_ARTICLES: ArticleItem[] = [];

// -------------------------------------------------------------
// HOW WE WORK STEPS
// -------------------------------------------------------------
export interface ProcessStepItem {
  step: string;
  week: string;
  title: string;
  headline: string;
  description: string;
  clientRole: string;
  img: string;
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: "01",
    week: "STAGE 01",
    title: "Discovery & Priorities",
    headline: "Website, search & goal review",
    description:
      "We inspect your website, search presence, competitive market, and commercial priorities—establishing a customized Search Growth plan or project scope.",
    clientRole:
      "Share business priorities, target markets, and Search Console/analytics access.",
    img: "/images/case-studies/night_pipeline.webp",
  },
  {
    step: "02",
    week: "STAGE 02",
    title: "Technical Foundations",
    headline: "Crawlability, intent & on-page structure",
    description:
      "We address indexation issues, speed fundamentals, keyword intent mapping, clearer headings, and internal linking across core service or store pages.",
    clientRole:
      "Review focus pages, priority search intent, and copy adjustments.",
    img: "/images/office/seo-studio.webp",
  },
  {
    step: "03",
    week: "STAGE 03",
    title: "AEO & GEO Alignment",
    headline: "Answer clarity, schema & entity signals",
    description:
      "We publish clear customer Q&As, align brand entity profiles, apply structured data where useful, and run consistent AI prompt benchmarks over time.",
    clientRole:
      "Confirm company facts, service nuances, and factual statements.",
    img: "/images/tech/web_dev_seo.webp",
  },
  {
    step: "04",
    week: "STAGE 04",
    title: "Web & Workflow Support",
    headline: "Conversion improvements & lead handling",
    description:
      "When scoped as separate supporting projects, we improve page speed, mobile conversion flows, and practical intake-to-CRM workflow connections.",
    clientRole:
      "Test updated landing flows and verify enquiry notifications.",
    img: "/images/case-studies/insights_3.webp",
  },
  {
    step: "05",
    week: "MONTHLY",
    title: "Authority & Iteration",
    headline: "Content, ethical backlinks & reporting",
    description:
      "Ongoing monthly execution covering content refinement, ethical backlink acquisition, conversion & analytics review, and honest monthly strategy updates.",
    clientRole:
      "Monthly progress review covering visibility trends and business leads.",
    img: "/images/case-studies/tools_architecture.webp",
  },
];
