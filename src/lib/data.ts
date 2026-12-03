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

export interface CaseStudyStrategyPhase {
  phase: string;
  title: string;
  items: { label: string; detail: string }[];
}

export interface ResultItem {
  id: string;
  num: string;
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
  baselineScreenshot: ProofScreenshotSlot;
  auditInsights: { label: string; detail: string }[];
  strategyPhases: CaseStudyStrategyPhase[];
  outcomeScreenshot: ProofScreenshotSlot;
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

export interface ArticleItem {
  slug: string;
  type: string;
  category: "Web Engineering" | "AI Visibility" | "AI Automations";
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  featured?: boolean;
  author: {
    name: string;
    role: string;
  };
  content: string[];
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
      client: "COSMO SOLOR",
      metric: "Search Structure · Platform Demo",
      quote: "Restructured commercial solar offerings, mobile layout, and entity clarity into one cohesive platform.",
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
      client: "Seravolve",
      metric: "Interactive Quiz · Production Store",
      quote: "Structured a 3-step skincare quiz and routine storefront experience tailored to mobile shoppers.",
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
      client: "TG media",
      metric: "Interactive Showcase · Lead Flow Demo",
      quote: "Built a self-hosted agency showcase concept pairing rich media framing with streamlined intake.",
    },
  },
];

// -------------------------------------------------------------
// CASE STUDIES / RESULTS DATA
// -------------------------------------------------------------
export const RESULTS: ResultItem[] = [
  {
    id: "seravolve",
    num: "01",
    client: "Seravolve",
    industry: "D2C E-COMMERCE",
    year: "2025",
    badge: "PRODUCTION BUILD · D2C SKINCARE",
    headline: "Interactive 3-step skincare quiz and routine shopping experience built around mobile clarity.",
    metric: "PRODUCTION",
    metricSub: "GUIDED STOREFRONT UX",
    summary: "Built a structured 3-step skincare quiz, guided routine flow, and cleaner product-page hierarchy.",
    before: "Heavy storefront template with unguided collection browsing and unnecessary mobile friction.",
    after: "Guided skincare routine builder with cleaner mobile flows and search-ready product structure.",
    workflowUsed: "WEBSITE DEV + UX",
    highlights: [
      "3-Step Skincare Quiz",
      "Guided Routine Builder",
      "Mobile Storefront UX",
    ],
    url: "https://seravolve.com/",
    ctaText: "View Live Store ↗",
    previewImg: "/images/results/seravolve.webp",
    quote: {
      text: "Rebuilt the storefront around an interactive 3-step skincare quiz and cleaner routine navigation so mobile shoppers reach the right products with less friction.",
      author: "Seravolve Build Overview",
      role: "Production D2C Storefront",
    },
    packageUsed: "Website Development & Conversion Architecture",
    timeframe: "Project Engagement",
    locationScope: "D2C E-Commerce",
    overview:
      "Seravolve is a direct-to-consumer skincare storefront focused on curated routines. Technavia worked on simplifying mobile product discovery through an interactive 3-step quiz and guided routine structure designed to reduce browsing hesitation.",
    challenges: [
      {
        label: "Template Complexity",
        detail: "Default storefront layouts packed excessive scripts and unfocused navigation onto small mobile screens.",
      },
      {
        label: "Choice Friction on Collections",
        detail: "First-time visitors faced dozens of standalone SKUs without clear step-by-step routine guidance.",
      },
      {
        label: "Scattered Routine Discovery",
        detail: "Shoppers needed an easier path from identifying skin goals to adding compatible routine items together.",
      },
    ],
    kpis: [
      { metric: "3-Step Quiz", label: "Guided Routine Matching" },
      { metric: "Mobile UX", label: "Streamlined Add-to-Bag Flow" },
      { metric: "SEO Markup", label: "Structured Collection Pages" },
      { metric: "100% Owned", label: "Client Storefront Assets" },
    ],
    baselineScreenshot: {
      slotId: "01",
      toolLabel: "BASELINE SNAPSHOT · PRE-OPTIMIZATION CAPTURE",
      title: "Slot #01 — Baseline Speed & Funnel Evidence (Verified Analytics Pending)",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (PageSpeed or Analytics Export)",
      caption:
        "Reserved space for verified pre-project PageSpeed or storefront analytics screenshots once approved for public display.",
    },
    auditInsights: [
      {
        label: "Heavy Theme Overhead",
        detail: "Third-party storefront scripts slowed down initial visual readiness across mobile connections.",
      },
      {
        label: "Guided Selection Opportunity",
        detail: "Matching skincare questions directly to product bundles simplified customer decision-making.",
      },
      {
        label: "Inline Drawer Convenience",
        detail: "Streamlined cart interaction kept shoppers focused without disruptive full-page redirects.",
      },
      {
        label: "Structured Product Clarity",
        detail: "Clear ingredient descriptions and category structure supported better search understanding.",
      },
    ],
    strategyPhases: [
      {
        phase: "Stage 01",
        title: "Conversion UX & Storefront Restructuring",
        items: [
          {
            label: "Focused Frontend Flow",
            detail: "Trimmed unnecessary storefront scripts and prioritized clean mobile visual hierarchy.",
          },
          {
            label: "3-Step Skin Quiz",
            detail: "Designed an interactive step-by-step routine selector guiding visitors to compatible products.",
          },
        ],
      },
      {
        phase: "Stage 02",
        title: "Routine Bundler & Technical Clarity",
        items: [
          {
            label: "Custom Routine Drawer",
            detail: "Added clear bundle presentation with clean add-to-bag actions.",
          },
          {
            label: "Product Metadata & Structure",
            detail: "Organized product headings, category context, and structured markup cleanly.",
          },
        ],
      },
      {
        phase: "Stage 03",
        title: "Cross-Device Testing & Handover",
        items: [
          {
            label: "Responsive QA & Handover",
            detail: "Tested key flows across mobile and desktop viewports with clear team documentation.",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "02",
      toolLabel: "OUTCOME SNAPSHOT · POST-LAUNCH TELEMETRY",
      title: "Slot #02 — Verified Post-Launch Analytics / Speed Screenshot (Pending Approval)",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (Verified Telemetry Screenshot)",
      caption:
        "Reserved space for verified post-launch telemetry once client-approved metrics are cleared for publishing.",
    },
    resultsAchieved: [
      {
        category: "Storefront Experience",
        items: [
          {
            label: "Streamlined Mobile Discovery",
            detail: "Replaced generic grid browsing with an interactive 3-step routine finder.",
          },
        ],
      },
      {
        category: "Technical Foundations",
        items: [
          {
            label: "Cleaner Code & Structure",
            detail: "Organized product metadata and shopping flows for usability and search readiness.",
          },
        ],
      },
    ],
    summaryText:
      "By restructuring catalog browsing around an interactive 3-step skincare quiz, clearer routine grouping, and cleaner mobile flows, Technavia built a more guided shopping experience for Seravolve.",
    relatedArticleSlugs: ["core-web-vitals-100-guide", "nextjs-15-server-components-seo"],
    relatedFaqIndices: [0, 3, 5],
  },
  {
    id: "tg-media",
    num: "02",
    client: "TG media",
    industry: "MARKETING AGENCY",
    year: "2025",
    badge: "CONCEPT DEMO BUILD · AGENCY SHOWCASE",
    headline: "Editorial agency showcase concept pairing structured service cards with streamlined consultation intake.",
    metric: "DEMO BUILD",
    metricSub: "INTERACTIVE SHOWCASE",
    summary: "Self-hosted demonstration concept showcasing creative reel previews, structured service framing, and lead intake.",
    before: "Static presentation decks with heavy uncompressed embeds and disorganized enquiry handoffs.",
    after: "Structured interactive concept preview with cleaner media pacing and direct enquiry capture.",
    workflowUsed: "WEB DESIGN + WORKFLOW CONCEPT",
    highlights: [
      "Interactive Media Masonry",
      "Structured Bento Services",
      "Streamlined Lead Form",
    ],
    url: "https://marketing-agency-neon.vercel.app/",
    ctaText: "Inspect Concept Build ↗",
    previewImg: "/images/results/tg_media.webp",
    quote: {
      text: "Interactive agency demonstration concept built to show how structured media, clear positioning, and simplified enquiry forms replace static slide decks.",
      author: "TG media Concept Overview",
      role: "Interactive Concept & Mirror Build",
    },
    packageUsed: "Website Showcase Concept + Workflow Pattern",
    timeframe: "Concept Build",
    locationScope: "Creative & Growth Agency Model",
    overview:
      "TG media is a hosted interactive demonstration build created to illustrate how creative and growth agencies can showcase portfolio reels, structure offers cleanly, and organize inbound consultation requests without slow static decks.",
    challenges: [
      {
        label: "Disorganized Lead Intake",
        detail: "Creative teams often lose prospect context when enquiries arrive via scattered forms without routing.",
      },
      {
        label: "Heavy Video & Asset Embeds",
        detail: "Unoptimized campaign reels slow down initial page interaction on everyday mobile connections.",
      },
      {
        label: "Weak Offer Hierarchy",
        detail: "Unclear agency service summaries leave prospective buyers unsure what an engagement includes.",
      },
    ],
    kpis: [
      { metric: "Interactive UI", label: "Masonry Showcase Layout" },
      { metric: "Bento Cards", label: "Clear Service Framing" },
      { metric: "Structured Intake", label: "Routed Consultation Form" },
      { metric: "Live Mirror", label: "Publicly Inspectable Demo" },
    ],
    baselineScreenshot: {
      slotId: "03",
      toolLabel: "BASELINE SLOT · BEFORE / REFERENCE STATE",
      title: "Slot #03 — Reference Performance Snapshot (Placeholder / Optional)",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG",
      caption:
        "Space reserved for benchmark comparison screenshots when published from live client analytics.",
    },
    auditInsights: [
      {
        label: "Media Pacing Discipline",
        detail: "Separating above-the-fold layout speed from heavy media playback keeps scrolling smooth.",
      },
      {
        label: "Direct Consultation Context",
        detail: "Capturing priority goals inline reduces back-and-forth email triage.",
      },
      {
        label: "Visual Service Clarity",
        detail: "Grouping deliverables in clean bento modules makes capabilities scannable in seconds.",
      },
      {
        label: "Consistent Routing Pattern",
        detail: "Structured webhook intake illustrates how enquiries can feed team alerts and CRMs reliably.",
      },
    ],
    strategyPhases: [
      {
        phase: "Stage 01",
        title: "Visual Showcase & Positioning Architecture",
        items: [
          {
            label: "Reel Masonry & Bento Grid",
            detail: "Structured creative highlights and service scopes into a clean high-contrast grid.",
          },
          {
            label: "Scannable Proof Layout",
            detail: "Paired visual samples alongside direct consultation calls to action.",
          },
        ],
      },
      {
        phase: "Stage 02",
        title: "Structured Intake & Routing Pattern",
        items: [
          {
            label: "Focused Lead Capture",
            detail: "Designed lightweight form steps capturing project goals with minimal friction.",
          },
          {
            label: "CRM & Alert Ready",
            detail: "Structured payloads cleanly so team notifications and follow-up tools integrate smoothly.",
          },
        ],
      },
      {
        phase: "Stage 03",
        title: "Cross-Browser Verification",
        items: [
          {
            label: "Public Preview Deployment",
            detail: "Hosted cleanly for responsive testing across mobile and desktop viewports.",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "04",
      toolLabel: "OUTCOME SLOT · PRODUCTION METRICS",
      title: "Slot #04 — Verified Analytics / Workflow Telemetry (Pending Live Data)",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG",
      caption:
        "Reserved slot for verified live client metrics; current build is presented transparently as an interactive showcase.",
    },
    resultsAchieved: [
      {
        category: "Showcase Structure",
        items: [
          {
            label: "Clear Service Framing",
            detail: "Organized agency services and case visuals into a scannable digital experience.",
          },
          {
            label: "Streamlined Enquiry Path",
            detail: "Replaced generic multi-page PDF decks with direct in-browser inspection and intake.",
          },
        ],
      },
      {
        category: "Technical Layout",
        items: [
          {
            label: "Responsive Asset Loading",
            detail: "Tuned card hierarchy and viewport sizing across desktop and smartphone screens.",
          },
        ],
      },
    ],
    summaryText:
      "Built as a live interactive demonstration build, the TG media concept illustrates how agencies can pair strong service clarity with responsive showcase UX and structured consultation intake.",
    relatedArticleSlugs: ["automating-b2b-lead-pipeline", "autonomous-crm-sync-agents"],
    relatedFaqIndices: [2, 3, 5],
  },
  {
    id: "cosmo-solor",
    num: "03",
    client: "COSMO SOLOR",
    industry: "RENEWABLE ENERGY",
    year: "2025",
    badge: "CONCEPT DEMO BUILD · CLEAN ENERGY",
    headline: "Commercial solar platform concept engineered around structured service clarity and search-ready pages.",
    metric: "DEMO BUILD",
    metricSub: "SEARCH & WEB STRUCTURE",
    summary: "Self-hosted renewable energy concept demonstrating 6-service clarity, clean hierarchy, and structured quote capture.",
    before: "Outdated corporate energy layouts lacking mobile clarity, dedicated solution hubs, and search structure.",
    after: "Search-ready layout organizing residential & commercial solar services into clear enquiry paths.",
    workflowUsed: "WEB & SEARCH ARCHITECTURE",
    highlights: [
      "6-Solution Solar Grid",
      "Search-Friendly Hierarchy",
      "Structured Quote Flow",
    ],
    url: "https://concept-cosmoenergy.vercel.app/",
    ctaText: "Inspect Concept Build ↗",
    previewImg: "/images/results/cosmo_solor.webp",
    quote: {
      text: "Renewable energy concept platform demonstrating how dedicated service hubs, plain-English explanations, and schema structure present complex technical offerings clearly.",
      author: "COSMO SOLOR Concept Overview",
      role: "Renewable Energy Web Architecture Demo",
    },
    packageUsed: "Search Structure & Web Architecture Pattern",
    timeframe: "Concept Build",
    locationScope: "Commercial & Residential Solar Model",
    overview:
      "COSMO SOLOR is an interactive concept build showing how commercial and residential solar engineering firms can move past dated brochure sites toward structured service hubs, plain-English clarity, and responsive quote capture.",
    challenges: [
      {
        label: "Fragmented Service Explanations",
        detail: "Complex industrial solar and battery options often sit in dense brochures instead of structured web pages.",
      },
      {
        label: "Dated Mobile Usability",
        detail: "Legacy corporate sites struggle with responsive sizing and scannability for busy facility buyers.",
      },
      {
        label: "Weak Entity & Schema Clarity",
        detail: "Search engines and AI assistants need structured service context to categorize regional energy providers.",
      },
    ],
    kpis: [
      { metric: "6 Solutions", label: "Structured Service Blocks" },
      { metric: "Clean HTML", label: "Search-Crawlable Layout" },
      { metric: "Entity Schema", label: "Clear Service Metadata" },
      { metric: "Live Mirror", label: "Inspectable Concept Site" },
    ],
    baselineScreenshot: {
      slotId: "05",
      toolLabel: "BASELINE SLOT · PRE-LAUNCH BENCHMARK",
      title: "Slot #05 — Search Console Baseline Slot (Verified Live Data Pending)",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG",
      caption:
        "Reserved slot for before-and-after Google Search Console telemetry on live commercial deployments.",
    },
    auditInsights: [
      {
        label: "Mobile Readability Improvements",
        detail: "Clean viewport scaling and spacing let commercial decision-makers evaluate options on phone or tablet.",
      },
      {
        label: "Service-Level Context",
        detail: "Separating distinct commercial, industrial, and storage systems strengthens topical clarity.",
      },
      {
        label: "Comparison & Trust Framing",
        detail: "Structured process blocks explain installation stages without heavy technical jargon.",
      },
      {
        label: "Internal Linking Paths",
        detail: "Logical navigation guides visitors cleanly from capability summaries to consultation requests.",
      },
    ],
    strategyPhases: [
      {
        phase: "Stage 01",
        title: "Information Architecture & Solution Layout",
        items: [
          {
            label: "Clean Page Structure",
            detail: "Organized corporate, commercial, and residential energy information cleanly above and below the fold.",
          },
          {
            label: "6-Solution Grid",
            detail: "Gave each distinct energy solution clear visibility and an obvious next step.",
          },
        ],
      },
      {
        phase: "Stage 02",
        title: "Search Readiness & Plain-English Positioning",
        items: [
          {
            label: "Semantic Headings & Metadata",
            detail: "Structured semantic headings, descriptive alt text, and search-friendly page hierarchy.",
          },
          {
            label: "Clear Consultation Prompts",
            detail: "Placed plain-English enquiry paths alongside key technical sections.",
          },
        ],
      },
      {
        phase: "Stage 03",
        title: "Responsive Verification & Hosting",
        items: [
          {
            label: "Cross-Viewport Deployment",
            detail: "Verified responsive grids and accessible navigation across desktop and mobile viewports.",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "06",
      toolLabel: "OUTCOME SLOT · SEARCH CONSOLE / AI BENCHMARK",
      title: "Slot #06 — Verified Search Visibility Screenshot (Pending Live Client Data)",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG",
      caption:
        "Reserved slot for verified post-launch search console growth once live deployment metrics are cleared.",
    },
    resultsAchieved: [
      {
        category: "Clarity & Navigation",
        items: [
          {
            label: "Structured Service Hierarchy",
            detail: "Transformed complex energy services into clean, scannable solution sections.",
          },
          {
            label: "Clear Enquiry Flows",
            detail: "Provided direct consultation intake paths tailored to commercial property teams.",
          },
        ],
      },
      {
        category: "Search Readiness",
        items: [
          {
            label: "Crawlable Web Architecture",
            detail: "Clean semantic HTML and clear headings ready for ongoing SEO, AEO, and GEO campaigns.",
          },
        ],
      },
    ],
    summaryText:
      "Designed as a live architectural concept build, COSMO SOLOR demonstrates how renewable and B2B industrial firms can combine responsive web clarity with search-friendly service structure.",
    relatedArticleSlugs: ["ranking-in-chatgpt-perplexity", "entity-graph-optimization-geo"],
    relatedFaqIndices: [0, 1, 3],
  },
];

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
    exampleClient: "TG media (Concept Demo)",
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
    question: "Do you sell cookie-cutter monthly SEO tiers?",
    answer:
      "No. Rather than forcing every company into rigid one-size-fits-all tiers, we review your website condition, market competition, target geographies, and priorities first, then define a realistic monthly Search Growth scope or project quote.",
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
