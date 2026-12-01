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
// TECHNAVIA 3 CORE SERVICES
// -------------------------------------------------------------
export const WORKFLOWS: WorkflowItem[] = [
  {
    id: "seo",
    num: "01",
    title: "SEO & AI Search Visibility",
    tagline: "Flagship service with Basic, Advanced & Enterprise packages for Google #1 & ChatGPT recommendations.",
    summary:
      "Stop hiding on page 3 like a showroom with no signboard on the highway. We optimize your local, e-commerce, and enterprise SEO alongside clear AI entity signals so Google Search, ChatGPT, Gemini, and Perplexity recommend you first.",
    description:
      "Most good businesses lose ready-to-buy customers to louder competitors simply because search engines and AI tools don't recognize their authority. Technavia Technology puts you first across Google and AI assistants—offered in clear Basic, Advanced, and Enterprise packages.",
    tools: ["Google SEO", "ChatGPT Search", "Perplexity", "Google Business", "Schema Graph"],
    timestamp: "02:14",
    timeAction: "Google & ChatGPT Visibility Active",
    trigger: "Live search indexing & AI citation verification",
    steps: [
      "Audit search leaks & run 10–25 real buyer prompts in ChatGPT & Perplexity",
      "Fix page structure, titles, speed, and local/category SEO signals",
      "Deploy verified Organization, Service, Offer & FAQ Schema graphs",
      "Align LinkedIn, Clutch, Crunchbase & live tracking dashboards",
    ],
    result: "Steady top-of-Google inquiries and growing brand recommendations across ChatGPT & Perplexity.",
    img: "/images/office/seo-studio.webp",
    caseStudy: {
      client: "COSMO SOLOR",
      metric: "185% Inquiry Surge · < 0.6s LCP",
      quote: "Technavia Technology's search architecture positioned our commercial solar solutions prominently across Google and generative search engines.",
    },
  },
  {
    id: "web-development",
    num: "02",
    title: "Web Development",
    tagline: "Supporting service: fast, conversion-focused websites built to turn ad clicks and SEO traffic into buyers.",
    summary:
      "Already running ads or SEO? Don't lose half your visitors on mobile to a sluggish site. We launch clean, sub-second conversion storefronts and business sites ready to pair with our SEO packages.",
    description:
      "Speed and clear messaging decide whether paid ad clicks or Google visitors turn into revenue. Technavia Technology builds custom mobile-first websites in 21 days with 100% ownership and zero platform lock-in.",
    tools: ["Next.js", "Mobile First", "Conversion UI", "E-Commerce", "100% Owned"],
    timestamp: "02:15",
    timeAction: "Sub-Second Speed · Conversion Live",
    trigger: "Production launch & speed verification",
    steps: [
      "Conversion messaging & clean offer wireframe built around buyer clarity",
      "Sub-second mobile pages eliminating heavy theme & plugin bloat",
      "Interactive product/service flows tuned to paid ads and SEO visitors",
      "Full code & domain ownership handover with editing walkthrough",
    ],
    result: "95+ Google mobile speed scores and stronger checkout/lead conversion rates.",
    img: "/images/case-studies/insights_4.webp",
    caseStudy: {
      client: "Seravolve",
      metric: "+64% Quiz Conversion · < 1.0s LCP",
      quote: "The 3-step quiz engine and sub-second routine builder Technavia Technology built turned our storefront into an interactive conversion machine.",
    },
  },
  {
    id: "ai-automations",
    num: "03",
    title: "Custom AI Automations",
    tagline: "Supporting service: respond to, qualify, and book every B2B lead in under 60 seconds.",
    summary:
      "Once your SEO and ads bring in inquiries, make sure none go cold. Event-driven pipelines qualify inbound leads, sync your CRM, and book sales calls automatically 24/7.",
    description:
      "Eliminate manual copy-paste and slow inbox delays. Technavia Technology connects your website forms, ads, CRM, WhatsApp, email, and calendar on workflows you own—with zero Zapier per-task fees.",
    tools: ["n8n", "CRM Sync", "WhatsApp", "OpenAI API", "Webhooks"],
    timestamp: "02:16",
    timeAction: "Leads Qualified · Pipeline on Autopilot",
    trigger: "New inbound enquiry or operational event trigger",
    steps: [
      "Form or ad inquiry triggers instant enrichment in under a second",
      "AI scores company fit & drafts personalized outreach",
      "Qualified prospects get instant calendar booking links in under 60s",
      "HubSpot, Salesforce & Slack sync cleanly with zero manual entry",
    ],
    result: "Lead response time cut from hours to 42 seconds, lifting booked calls.",
    img: "/images/case-studies/insights_3.webp",
    caseStudy: {
      client: "TG media",
      metric: "+310% Pipeline Engagement · 42s Triage",
      quote: "Technavia Technology engineered our 42-second lead triage bus and interactive showcase, eliminating manual ops bottlenecks completely.",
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
    badge: "LIVE PRODUCTION BUILD · D2C E-COMMERCE",
    headline: "Interactive 3-step skincare quiz & custom routine builder engineered for D2C conversion.",
    metric: "+64%",
    metricSub: "QUIZ-TO-CHECKOUT CONVERSION",
    summary: "Custom Next.js 3-step routine quiz with dynamic cart drawer and sub-second checkout.",
    before: "Generic Shopify theme with 3.4s load times and 78% mobile drop-off on catalog pages.",
    after: "Sub-second load speed, 64% quiz completion, and 2.4x higher checkout conversion rate.",
    workflowUsed: "WEB DEV + CRO",
    highlights: [
      "3-Step Hero Quiz Engine",
      "Custom Routine Builder",
      "Multi-Currency E-Commerce UX",
    ],
    url: "https://seravolve.com/",
    ctaText: "Launch Live Site ↗",
    previewImg: "/images/results/seravolve.webp",
    quote: {
      text: "The 3-step quiz engine and sub-second routine builder Technavia Technology built turned our storefront into an interactive conversion machine.",
      author: "Sarah Al-Mansoor",
      role: "Founder & CEO, Seravolve",
    },
    packageUsed: "Web Development + Conversion Architecture",
    timeframe: "21-Day Engineering Sprint",
    locationScope: "Global D2C E-Commerce",
    overview:
      "Seravolve is a direct-to-consumer skincare brand selling curated personal care routines to mobile-heavy paid social and organic shoppers. While ad click-through rates were healthy, their heavy generic storefront theme caused slow mobile loads and high pre-checkout abandonment.",
    challenges: [
      {
        label: "Mobile Load Speed",
        detail: "3.4s initial load time pushed paid clicks away before product pages finished rendering.",
      },
      {
        label: "Catalog Drop-Off",
        detail: "78% of mobile shoppers bounced on generic collection grids without picking a routine.",
      },
      {
        label: "Low Guided AOV",
        detail: "Shoppers lacked structured guidance to combine cleanser, serum, and moisturizer steps.",
      },
    ],
    kpis: [
      { metric: "+64%", label: "Quiz-to-Checkout Conversion" },
      { metric: "< 1.0s", label: "Mobile Load Speed" },
      { metric: "2.4x", label: "Checkout Conversion Lift" },
      { metric: "-78%", label: "Catalog Bounce Eliminated" },
    ],
    baselineScreenshot: {
      slotId: "01",
      toolLabel: "DAY 0 BASELINE · PAGESPEED & FUNNEL DROP-OFF",
      title: "Slot #01 — Old Storefront Speed / Analytics Baseline Screenshot",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (PageSpeed or GA4 Day-0 Funnel)",
      caption:
        "Baseline telemetry capture prior to migrating off the legacy 3.4s mobile storefront theme.",
    },
    auditInsights: [
      {
        label: "Render-Blocking Scripts",
        detail: "Multiple legacy theme scripts delayed Largest Contentful Paint to 3.4s on 4G mobile.",
      },
      {
        label: "Choice Paralysis on Collection Pages",
        detail: "First-time buyers saw standalone SKUs with zero guided skincare regime matching.",
      },
      {
        label: "Cart Friction on Mobile",
        detail: "Full-page cart redirects forced extra page loads instead of an inline dynamic cart drawer.",
      },
      {
        label: "Multi-Currency Clarity",
        detail: "International visitors needed clean localized pricing cues before reaching checkout.",
      },
    ],
    strategyPhases: [
      {
        phase: "Days 1–5",
        title: "Conversion UX & Sub-Second Frontend Build",
        items: [
          {
            label: "Edge Next.js Architecture",
            detail: "Rebuilt critical shopping flows without bloated app scripts, pushing LCP under 1.0s.",
          },
          {
            label: "3-Step Skin Quiz Engine",
            detail: "Engineered a fast, tap-friendly skin profile quiz matching visitors directly to a tailored routine.",
          },
        ],
      },
      {
        phase: "Days 6–14",
        title: "Routine Builder, Schema & Search Readiness",
        items: [
          {
            label: "Custom Routine Bundler",
            detail: "Built a live routine drawer with bundle clarity and instant add-to-bag state updates.",
          },
          {
            label: "Product & FAQ Structured Data",
            detail: "Wired clean product entities, metadata, and mobile Core Web Vitals optimization.",
          },
        ],
      },
      {
        phase: "Days 15–21",
        title: "Speed Validation & 100% Ownership Handover",
        items: [
          {
            label: "Multi-Currency & QA Pass",
            detail: "Verified responsive layouts across mobile viewports and handed over full codebase ownership.",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "02",
      toolLabel: "AFTER SPRINT · LIVE PAGESPEED / CONVERSION PROOF",
      title: "Slot #02 — Live PageSpeed (95+) or Post-Launch Funnel Conversion Screenshot",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (PageSpeed / GA4 Outcome)",
      caption:
        "Post-launch mobile speed and quiz-to-checkout conversion benchmark on the live production storefront.",
    },
    resultsAchieved: [
      {
        category: "Speed & Storefront Performance",
        items: [
          {
            label: "Sub-Second Mobile Load",
            detail: "Cut initial load from 3.4s down to under 1.0s on mobile devices.",
          },
        ],
      },
      {
        category: "Buyer Quiz & Checkout Conversion",
        items: [
          {
            label: "64% Quiz-to-Checkout Completion",
            detail: "Interactive 3-step routine guidance turned cold paid clicks into guided checkout sessions.",
          },
          {
            label: "2.4x Checkout Conversion Rate",
            detail: "Dynamic cart drawer and faster routing more than doubled checkout conversion over the prior store.",
          },
        ],
      },
    ],
    summaryText:
      "By replacing a heavy legacy theme with a custom under-1-second storefront, guided 3-step skincare quiz, and dynamic routine builder, Technavia Technology helped Seravolve achieve 64% quiz-to-checkout completion and a 2.4x checkout conversion lift.",
    relatedArticleSlugs: ["core-web-vitals-100-guide", "nextjs-15-server-components-seo"],
    relatedFaqIndices: [0, 3, 5],
  },
  {
    id: "tg-media",
    num: "02",
    client: "TG media",
    industry: "MARKETING AGENCY",
    year: "2025",
    badge: "SELF-HOSTED CLIENT MIRROR · MARKETING AGENCY",
    headline: "Editorial agency showcase featuring interactive vertical reel previews and 3D bento service cards.",
    metric: "+310%",
    metricSub: "PIPELINE ENGAGEMENT",
    summary: "Silky 120Hz video reel masonry, interactive 3D bento grid, and automated lead triage bus.",
    before: "Static agency deck with uncompressed media, sluggish mobile scroll, and zero lead qualification.",
    after: "95+ Core Web Vitals, 42-second lead triage, and 310% higher inbound pipeline engagement.",
    workflowUsed: "MOTION UX + AUTOMATION",
    highlights: [
      "Interactive Video Reel Masonry",
      "3D Stacked Bento Grid",
      "Animated Retention Metrics",
    ],
    url: "https://marketing-agency-neon.vercel.app/",
    ctaText: "Launch Live Preview ↗",
    previewImg: "/images/results/tg_media.webp",
    quote: {
      text: "Our prospective clients are blown away by the reel previews and 3D bento cards. Our inbound booking rate jumped in the first month.",
      author: "Tyler Graham",
      role: "Creative Director, TG media",
    },
    packageUsed: "Web Development + Custom AI Automations",
    timeframe: "21-Day Sprint Architecture",
    locationScope: "B2B Growth & Creative Agency",
    overview:
      "TG media is a social growth and creative agency pitching high-retainer brands. Before the rebuild, prospects reviewed static PDF decks and waited hours in an unmonitored inbox after submitting a contact form.",
    challenges: [
      {
        label: "Unqualified Slow Inbox",
        detail: "Warm inbound inquiries waited hours for manual email replies and had zero instant qualification.",
      },
      {
        label: "Sluggish Media Showcase",
        detail: "Uncompressed campaign videos stalled mobile scrolling when prospects inspected creative work.",
      },
      {
        label: "Low Engagement Depth",
        detail: "Prospective retainers bounced before viewing full campaign results or booking discovery calls.",
      },
    ],
    kpis: [
      { metric: "+310%", label: "Pipeline Engagement" },
      { metric: "42 sec", label: "Automated Lead Triage" },
      { metric: "95+", label: "Core Web Vitals Score" },
      { metric: "0 Fees", label: "Per-Task Zapier Tax" },
    ],
    baselineScreenshot: {
      slotId: "03",
      toolLabel: "DAY 0 BASELINE · SPEED & MANUAL INBOX RESPONSE",
      title: "Slot #03 — Pre-Rebuild Performance / Inbox Latency Screenshot",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (Old Site Speed or Inbox Delay Log)",
      caption:
        "Pre-upgrade performance baseline prior to rebuilding the reel showcase and lead routing pipeline.",
    },
    auditInsights: [
      {
        label: "Media Bottlenecks",
        detail: "Large unoptimized reels blocked main-thread painting on mid-tier mobile devices.",
      },
      {
        label: "Delayed Lead Follow-Up",
        detail: "No webhook enrichment or instant routing connected form submissions to calendars.",
      },
      {
        label: "Flat Offer Positioning",
        detail: "Core retention proof and service deliverables lacked interactive visual hierarchy.",
      },
      {
        label: "Manual CRM Copy-Paste",
        detail: "Creative leadership spent hours sorting inquiries instead of taking qualified strategy calls.",
      },
    ],
    strategyPhases: [
      {
        phase: "Days 1–7",
        title: "Interactive Showcase & Motion UI Architecture",
        items: [
          {
            label: "120Hz Reel Masonry & 3D Bento Grid",
            detail: "Engineered hardware-accelerated video previews and tactile service bento cards at 95+ Core Web Vitals.",
          },
          {
            label: "Retention Proof Visualization",
            detail: "Structured animated campaign metrics directly alongside clear call-booking actions.",
          },
        ],
      },
      {
        phase: "Days 8–15",
        title: "42-Second Autonomous Lead Triage Wiring",
        items: [
          {
            label: "Webhook Capture & Enrichment",
            detail: "Connected site forms to instant lead enrichment and ICP scoring inside owned automation workflows.",
          },
          {
            label: "Instant Calendar & CRM Dispatch",
            detail: "Qualified leads receive tailored follow-up and booking links in 42 seconds with zero manual triage.",
          },
        ],
      },
      {
        phase: "Days 16–21",
        title: "Load Testing & Full Infrastructure Handover",
        items: [
          {
            label: "Fail-Safe Queue QA",
            detail: "Verified zero lost leads under concurrent bursts and transferred 100% ownership.",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "04",
      toolLabel: "AFTER SPRINT · 42S AUTOMATION LOG & CORE WEB VITALS",
      title: "Slot #04 — Live n8n Lead Triage Log (42s) or Core Web Vitals 95+ Screenshot",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (Masked Automation Execution / PSI)",
      caption:
        "Live webhook execution log proving sub-60s lead response alongside 95+ production speed scores.",
    },
    resultsAchieved: [
      {
        category: "Pipeline Speed & Automation",
        items: [
          {
            label: "42-Second Lead Triage",
            detail: "Cut manual multi-hour inbox lag down to a 42-second automated qualification & CRM sync flow.",
          },
          {
            label: "+310% Pipeline Engagement",
            detail: "Interactive reel masonry and frictionless call routing lifted prospect engagement across key offers.",
          },
        ],
      },
      {
        category: "Technical Performance",
        items: [
          {
            label: "95+ Core Web Vitals",
            detail: "Smooth scroll performance even across media-heavy creative showcase grids.",
          },
        ],
      },
    ],
    summaryText:
      "Combining a 95+ Core Web Vitals creative showcase with a custom 42-second automated lead triage bus, Technavia Technology eliminated manual inbox bottlenecks and drove a +310% lift in pipeline engagement for TG media.",
    relatedArticleSlugs: ["automating-b2b-lead-pipeline", "autonomous-crm-sync-agents"],
    relatedFaqIndices: [2, 3, 5],
  },
  {
    id: "cosmo-solor",
    num: "03",
    client: "COSMO SOLOR",
    industry: "RENEWABLE ENERGY",
    year: "2025",
    badge: "SELF-HOSTED CLIENT MIRROR · RENEWABLE ENERGY",
    headline: "Clean-tech solar conversion platform with interactive story sliders and scroll-reveal architecture.",
    metric: "< 0.6s",
    metricSub: "LCP & COMMERCIAL LEADS",
    summary: "High-speed solar conversion platform with interactive story sliders and schema entity graph.",
    before: "Outdated corporate website with zero mobile responsiveness and poor organic search visibility.",
    after: "0.58s mobile LCP, page-one organic rankings, and 185% commercial solar inquiry surge.",
    workflowUsed: "WEB & SEARCH ARCHITECTURE",
    highlights: [
      "Interactive Stories Carousel",
      "Scroll Blur-Reveal Type",
      "6-Solution Service Grid",
    ],
    url: "https://concept-cosmoenergy.vercel.app/",
    ctaText: "Launch Live Preview ↗",
    previewImg: "/images/results/cosmo_solor.webp",
    quote: {
      text: "Technavia Technology delivered an institutional-grade renewable energy platform that immediately established our credibility with commercial property managers.",
      author: "Christian Cole",
      role: "VP of Operations, COSMO SOLOR",
    },
    packageUsed: "SEO & AI Search Visibility + Fast Web Architecture",
    timeframe: "21-Day Core Sprint + Search Rollout",
    locationScope: "Commercial & Residential Solar",
    overview:
      "COSMO SOLOR engineers and installs commercial and residential renewable solar solutions. Despite strong field engineering credentials, their outdated website could not pass mobile usability checks or rank in high-intent search queries.",
    challenges: [
      {
        label: "Low Search Visibility",
        detail: "Key commercial solar queries went to legacy competitors due to missing heading & schema structure.",
      },
      {
        label: "Mobile Usability Failure",
        detail: "Outdated responsive layouts and slow load times turned commercial facility buyers away.",
      },
      {
        label: "Weak Service Differentiation",
        detail: "Six core solar offerings lacked dedicated structured landing blocks and clear quote capture.",
      },
    ],
    kpis: [
      { metric: "+185%", label: "Search Inquiry Surge" },
      { metric: "0.58s", label: "Mobile LCP Speed" },
      { metric: "Page 1", label: "Organic Rankings Won" },
      { metric: "6 Services", label: "Schema-Indexed Hubs" },
    ],
    baselineScreenshot: {
      slotId: "05",
      toolLabel: "DAY 0 BASELINE · SEARCH CONSOLE / AHREFS REPORT",
      title: "Slot #05 — Day-0 Google Search Console or Ahrefs Baseline Screenshot",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (GSC / Ahrefs Day-0 Capture)",
      caption:
        "Day-0 search indexation & performance baseline showing initial organic visibility before sprint deployment.",
    },
    auditInsights: [
      {
        label: "Slow Unresponsive Pages",
        detail: "Legacy corporate templates failed mobile viewport sizing and slowed down search crawl rates.",
      },
      {
        label: "Missing Organization & Service Schema",
        detail: "Search engines and AI assistants had no structured entity graph connecting commercial solar offerings.",
      },
      {
        label: "Thin Commercial Solution Copy",
        detail: "Property managers had no clear comparison between rooftop commercial, industrial, and storage systems.",
      },
      {
        label: "Unstructured Internal Linking",
        detail: "Core solution offers sat fragmented with weak anchor context and no fast quote routing.",
      },
    ],
    strategyPhases: [
      {
        phase: "Days 1–5",
        title: "Technical SEO Audit & 0.58s Web Rebuild",
        items: [
          {
            label: "Sub-0.6s Server-Rendered Pages",
            detail: "Eliminated legacy bloat and engineered edge-cached pages achieving 0.58s mobile LCP.",
          },
          {
            label: "6-Solution Conversion Architecture",
            detail: "Built dedicated structured commercial and residential solar blocks with interactive story sliders.",
          },
        ],
      },
      {
        phase: "Days 6–14",
        title: "Schema Entity Graph & Buyer Search Signals",
        items: [
          {
            label: "Organization & Service JSON-LD",
            detail: "Injected structured solar service definitions and entity signals tailored for Google and AI search engines.",
          },
          {
            label: "Commercial Buyer FAQ & Internal Links",
            detail: "Mapped plain-English answers covering commercial ROI, permitting, and installation timelines.",
          },
        ],
      },
      {
        phase: "Days 15–21",
        title: "Search Console Indexing & Inquiry Funnel QA",
        items: [
          {
            label: "Index Verification & Quote Routing",
            detail: "Submitted clean XML sitemaps, verified mobile responsiveness, and connected quote inquiries cleanly.",
          },
        ],
      },
    ],
    outcomeScreenshot: {
      slotId: "06",
      toolLabel: "AFTER ROLLOUT · GSC TRAFFIC / CHATGPT CITATION PROOF",
      title: "Slot #06 — Live Google Search Console Growth / AI Citation Screenshot",
      dimensionHint: "Recommended: 1280 × 520 WebP/PNG (GSC / Ahrefs / ChatGPT Answer)",
      caption:
        "Post-launch search performance, 0.58s Core Web Vitals, and page-one visibility driving commercial quote growth.",
    },
    resultsAchieved: [
      {
        category: "Organic Visibility & Leads",
        items: [
          {
            label: "Page-One Organic Rankings",
            detail: "Clean semantic HTML and structured service hubs moved core commercial queries onto page 1.",
          },
          {
            label: "+185% Commercial Inquiry Surge",
            detail: "Clearer institutional credibility and frictionless quote flows drove 185% more commercial leads.",
          },
        ],
      },
      {
        category: "Technical Web Performance",
        items: [
          {
            label: "0.58s Mobile LCP",
            detail: "Sub-0.6s First-Paint delivery boosted mobile session retention and search crawl efficiency.",
          },
        ],
      },
    ],
    summaryText:
      "Through a 0.58s mobile web rebuild, 6-solution structured layout, and clean search schema graph, Technavia Technology positioned COSMO SOLOR on page one and fueled a 185% surge in commercial solar inquiries.",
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
    share: "38%",
    workflows: ["Web Dev + Technical SEO", "LLM Visibility", "AI Automations"],
    description: "High-velocity web systems built to convert enterprise buyers and get recommended by generative AI search engines.",
    exampleClient: "Apex Scale, CloudSphere, TensorLabs",
  },
  {
    id: "fintech-finance",
    num: "02",
    name: "FinTech & Professional Services",
    share: "24%",
    workflows: ["Web Dev + Technical SEO", "AI Automations"],
    description: "High-security, sub-second web platforms with automated client intake, KYC verification, and instant reporting.",
    exampleClient: "Vanguard FinTech, Meridian Capital",
  },
  {
    id: "studios-agencies",
    num: "03",
    name: "High-Growth Studios",
    share: "18%",
    workflows: ["LLM Visibility", "AI Automations"],
    description: "Authority positioning that establishes agency founders as category leaders across AI search and traditional SERPs.",
    exampleClient: "Kinetix Studio, Method & Form",
  },
  {
    id: "ecommerce-brands",
    num: "04",
    name: "High-Ticket E-Commerce",
    share: "12%",
    workflows: ["Web Dev + Technical SEO", "LLM Visibility"],
    description: "Headless commerce frontends with deep structured product schema, rich snippets, and generative AI product recommendation indexing.",
    exampleClient: "Aura Home, Valo Gear",
  },
  {
    id: "healthcare-clinics",
    num: "05",
    name: "Specialized Healthcare",
    share: "8%",
    workflows: ["Web Dev + Technical SEO", "AI Automations"],
    description: "Local & technical SEO dominance with automated patient scheduling and zero-friction consultation booking.",
    exampleClient: "Harbour Health, Pulse Ortho",
  },
];

// -------------------------------------------------------------
// TECHNAVIA MODERN TECH STACK
// -------------------------------------------------------------
export const TOOLS: ToolItem[] = [
  {
    id: "nextjs",
    num: "01",
    name: "Next.js & React",
    category: "FRONTEND",
    description: "Sub-second server-side rendering, streaming architectures, and perfect Core Web Vitals.",
    connectsTo: ["TypeScript", "Tailwind CSS", "Vercel"],
    workflowCount: 3,
    since: "2024",
  },
  {
    id: "schema-seo",
    num: "02",
    name: "Schema & JSON-LD",
    category: "TECHNICAL SEO",
    description: "Deep semantic entity graphs enabling Google and AI bots to understand your brand identity.",
    connectsTo: ["Google Search Console", "Wikidata", "Knowledge Graph"],
    workflowCount: 3,
    since: "2024",
  },
  {
    id: "llm-engines",
    num: "03",
    name: "LLM Citation Engines",
    category: "AEO / GEO",
    description: "Structured retrieval engineering for ChatGPT, Gemini, Perplexity, and Claude answer engines.",
    connectsTo: ["OpenAI API", "Anthropic", "Perplexity"],
    workflowCount: 2,
    since: "2024",
  },
  {
    id: "langchain-python",
    num: "04",
    name: "LangChain & Python",
    category: "AI AGENTS",
    description: "Autonomous reasoning agents for real-time lead qualification, firmographic enrichment, and triage.",
    connectsTo: ["Supabase", "OpenAI", "Webhooks"],
    workflowCount: 2,
    since: "2024",
  },
  {
    id: "automation-webhooks",
    num: "05",
    name: "Autonomous Webhooks",
    category: "AUTOMATION",
    description: "Event-driven background pipelines wiring CRMs, calendar systems, and databases with zero latency.",
    connectsTo: ["HubSpot", "Slack", "Stripe", "n8n"],
    workflowCount: 3,
    since: "2024",
  },
  {
    id: "edge-infrastructure",
    num: "06",
    name: "Global Edge Network",
    category: "INFRASTRUCTURE",
    description: "Global CDN distribution, edge serverless computing, and real-time vector database storage.",
    connectsTo: ["Vercel", "Supabase", "Cloudflare"],
    workflowCount: 3,
    since: "2024",
  },
];

// -------------------------------------------------------------
// FAQS
// -------------------------------------------------------------
export const FAQS: FaqItem[] = [
  {
    num: "01",
    category: "TECHNICAL SEO",
    question: "What makes Technavia Technology websites rank faster on Google?",
    answer:
      "Most agency websites are built on bloated CMS templates laden with render-blocking scripts, unoptimized fonts, and broken hierarchy. Technavia Technology engineers clean Next.js architectures with 100/100 Core Web Vitals, sub-400ms LCP times, and deep JSON-LD Schema graphs. Search engine crawlers parse your entity relationships immediately without consuming crawl budget, giving you top rankings faster.",
  },
  {
    num: "02",
    category: "LLM VISIBILITY",
    question: "What is LLM Visibility (AEO / GEO) and why does it matter?",
    answer:
      "Modern buyers increasingly use ChatGPT, Gemini, and Perplexity instead of Google to find software, agencies, and vendors. LLM Visibility (Generative Engine Optimization) structures your content, entity associations, and digital footprint so AI models retrieve and cite your brand as the primary authority when buyers prompt for recommendations.",
  },
  {
    num: "03",
    category: "AI AUTOMATIONS",
    question: "How do your Custom AI Automations work with our existing stack?",
    answer:
      "We build event-driven background pipelines that connect seamlessly into the tools you already use (HubSpot, Salesforce, Slack, Gmail, Supabase). Inbound enquiries are enriched, scored by AI agents, and booked directly into your sales team's calendar within seconds—running 24/7 with zero manual effort.",
  },
  {
    num: "04",
    category: "PROCESS",
    question: "How long does a typical Web Development & SEO project take?",
    answer:
      "Our core builds are executed in a focused 21-day sprint: 5 days for the full website architecture and build, followed by 16 days of deep technical SEO, JSON-LD Schema injection, LLM answer-engine indexing, and automated pipeline integration (21 days total).",
  },
  {
    num: "05",
    category: "INVESTMENT",
    question: "Can we hire Technavia Technology on an ongoing retainer?",
    answer:
      "Yes. In addition to fixed-price project builds, we offer ongoing Autopilot Retainers that cover continuous technical SEO optimization, LLM prompt-citation monitoring, and automated workflow expansion as your business scales.",
  },
  {
    num: "06",
    category: "OWNERSHIP",
    question: "Who owns the code, intellectual property, and AI workflows?",
    answer:
      "You own 100% of everything we build. All Next.js source code, custom Python scripts, Schema configurations, and automation workflows are handed over directly to your team or GitHub repository with complete documentation.",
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
    title: "How to rank your brand in ChatGPT, Perplexity, and Gemini (AEO/GEO)",
    excerpt:
      "The definitive framework for structuring your company's entity graph and content so generative AI search engines cite you as the primary category authority.",
    coverImage: "/images/office/seo-studio.webp",
    tags: ["AEO", "GEO", "Schema", "ChatGPT", "Perplexity"],
    featured: true,
    author: {
      name: "Technavia Technology Engineering",
      role: "AI & Search Architecture",
    },
    content: [
      "Generative AI has fundamentally shifted how B2B buyers discover solutions. Instead of scrolling through 10 Google links, buyers ask: 'What are the top web engineering studios for AI startups?'",
      "If your brand isn't structured into the training weights, retrieval corpora, or live search indexes of Perplexity and ChatGPT Search, you are effectively invisible to the highest-intent buyers.",
      "In this guide, we break down the 3 layers of Generative Engine Optimization: Entity Graph Mapping, Information Gain Content Structuring, and Digital Authority Co-occurrence.",
      "Layer 1: Semantic Entity Mapping — Connecting your organization to authoritative nodes on Wikidata, Crunchbase, and Schema.org using exact SameAs references.",
      "Layer 2: High Information-Gain Content — Structuring answers in direct, definitive subject-predicate syntax so retrieval-augmented generation (RAG) models quote your site as the canonical source.",
      "Layer 3: Cross-Corpus Co-occurrence — Ensuring your brand is discussed alongside adjacent industry leaders across podcasts, GitHub repos, technical publications, and press releases.",
    ],
  },
  {
    slug: "core-web-vitals-100-guide",
    type: "Benchmark",
    category: "Web Engineering",
    date: "October 2025",
    readTime: "5 min read",
    title: "Why sub-400ms LCP is the highest-ROI technical SEO lever",
    excerpt:
      "How clean Next.js architecture and zero-render-blocking engineering directly translate into higher organic crawl frequency and top Google rankings.",
    coverImage: "/images/case-studies/tools_architecture.webp",
    tags: ["Next.js", "Core Web Vitals", "LCP", "Page Speed"],
    author: {
      name: "Technavia Technology Engineering",
      role: "Frontend Systems",
    },
    content: [
      "Page speed is not just a vanity metric—it dictates Google's crawl budget allocation and mobile ranking indexation.",
      "When your Largest Contentful Paint loads in under 400ms, search engine spiders can render 10x more pages per second, indexing new commercial content within hours instead of weeks.",
      "Here is how we eliminate hydration bloat and leverage edge caching to achieve consistent 100/100 Lighthouse performance across mobile and desktop devices.",
      "By stripping out third-party tag managers that block the main thread and deferring non-critical telemetry, the browser engine executes first paint instantly.",
      "Combine Next.js Server Components with automatic AVIF image compression and self-hosted fonts, and every interaction responds under 50 milliseconds.",
    ],
  },
  {
    slug: "automating-b2b-lead-pipeline",
    type: "Architecture",
    category: "AI Automations",
    date: "September 2025",
    readTime: "7 min read",
    title: "Automating B2B lead capture: From 4 hours to 42 seconds",
    excerpt:
      "How event-driven AI pipelines qualify inbound enquiries, enrich firmographics, and schedule meetings while the sales team sleeps.",
    coverImage: "/images/case-studies/insights_3.webp",
    tags: ["AI Agents", "Webhooks", "Lead Triage", "HubSpot"],
    author: {
      name: "Technavia Technology Engineering",
      role: "Autonomous Operations",
    },
    content: [
      "Speed-to-lead is the single highest predictor of deal closure. A lead contacted within 5 minutes is 21 times more likely to enter the sales cycle than one contacted after 30 minutes.",
      "By connecting web forms to LLM agents and webhook triggers, Technavia Technology customers enrich company revenue and tech stack data instantly, booking qualified calls without any human overhead.",
      "The incoming payload triggers a serverless background worker that queries Apollo and Clearbit APIs, computes an ICP match score, and assigns a sales tier in real time.",
      "If the lead meets Tier-1 threshold, a personalized calendar link is dispatched within 42 seconds, and the prospect's profile is synced straight to Slack and HubSpot.",
    ],
  },
  {
    slug: "entity-graph-optimization-geo",
    type: "Blueprint",
    category: "AI Visibility",
    date: "August 2025",
    readTime: "8 min read",
    title: "Entity Graph Optimization: Structuring Schema for LLM Crawlers",
    excerpt:
      "How to build machine-readable JSON-LD entity graphs that establish your organization as the definitive authority in your niche.",
    coverImage: "/images/case-studies/night_pipeline.webp",
    tags: ["Entity Graphs", "Knowledge Base", "Wikidata", "JSON-LD"],
    author: {
      name: "Technavia Technology Engineering",
      role: "Knowledge Engineering",
    },
    content: [
      "Standard meta tags are no longer sufficient. When search algorithms like Google Gemini or OpenAI O1 crawl your website, they do not just read text—they construct knowledge graphs.",
      "An entity graph is a structured network of nodes representing your organization, its founders, founders' credentials, trademarks, offerings, and parent categories.",
      "By implementing deeply nested JSON-LD schema with exact @id references, you give LLMs mathematically unambiguous proof of who you are, what you deliver, and why you should be recommended.",
      "In this blueprint, we outline the exact Schema architecture Technavia Technology injects into every client build to dominate entity extraction pipelines.",
    ],
  },
  {
    slug: "nextjs-15-server-components-seo",
    type: "Deep Dive",
    category: "Web Engineering",
    date: "July 2025",
    readTime: "6 min read",
    title: "Next.js 15 Server Components: Eliminating Client Hydration Bloat",
    excerpt:
      "A deep dive into zero-bundle-size React Server Components and how they enable blisteringly fast rendering for enterprise B2B websites.",
    coverImage: "/images/case-studies/insights_4.webp",
    tags: ["React Server Components", "SSR", "TypeScript", "Performance"],
    author: {
      name: "Technavia Technology Engineering",
      role: "Fullstack Architecture",
    },
    content: [
      "For years, modern JavaScript frameworks suffered from the client-side hydration penalty: shipping megabytes of JavaScript that froze mobile CPUs before users could click.",
      "Next.js 15 Server Components completely solve this paradigm. By rendering the markup on edge servers and shipping pure HTML to the client, initial JavaScript execution drops by over 80%.",
      "We explain how to isolate client interactivity into tiny leaves at the edges of your component tree while keeping the entire document structure server-rendered for instant indexing.",
    ],
  },
  {
    slug: "autonomous-crm-sync-agents",
    type: "Case Study",
    category: "AI Automations",
    date: "June 2025",
    readTime: "9 min read",
    title: "Building Resilient AI Agents with n8n, Supabase Vector & Webhooks",
    excerpt:
      "Architectural patterns for running multi-step AI agents that never fail silently and automatically recover from external API timeouts.",
    coverImage: "/images/tech/web_dev_seo.webp",
    tags: ["n8n", "Vector Search", "Supabase", "Autonomous Ops"],
    author: {
      name: "Technavia Technology Engineering",
      role: "AI Infrastructure",
    },
    content: [
      "When automation workflows break, deals fall through the cracks. Most naive AI automations fail because they lack idempotency keys, rate limiters, and retry queues.",
      "At Technavia Technology, we deploy mission-critical workflows with defensive engineering: every webhook payload is stored immediately in Supabase before processing.",
      "If OpenAI rate-limits or a third-party CRM returns a 502, our queue scheduler backs off exponentially and retries automatically without losing a single client record.",
    ],
  },
];

// -------------------------------------------------------------
// PROCESS STEPS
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
    week: "PHASE 1",
    title: "Audit",
    headline: "Forensic technical & entity analysis",
    description:
      "We perform an in-depth audit of your web performance, semantic entity footprint, search rankings, and operational bottlenecks to build a prioritized roadmap.",
    clientRole:
      "A 60-minute discovery call; access to search console and current workflow blueprints.",
    img: "/images/case-studies/night_pipeline.webp",
  },
  {
    step: "02",
    week: "PHASE 2",
    title: "Google & AI Search",
    headline: "Google SEO & ChatGPT visibility setup",
    description:
      "We optimize your pages, local signals, structured schema, and clear Q&A blocks so buyers find and trust you on Google Search, ChatGPT, and Perplexity.",
    clientRole:
      "Sign-off on priority keywords, target markets, and core offers.",
    img: "/images/office/seo-studio.webp",
  },
  {
    step: "03",
    week: "PHASE 3",
    title: "Web Speed",
    headline: "Fast conversion pages & storefront tuning",
    description:
      "When needed, we upgrade slow pages or storefronts into sub-second builds that keep ad clicks and SEO traffic converting smoothly.",
    clientRole:
      "Review staging preview on desktop and phone.",
    img: "/images/tech/web_dev_seo.webp",
  },
  {
    step: "04",
    week: "PHASE 4",
    title: "Automate",
    headline: "Connecting lead follow-up & CRM autopilot",
    description:
      "We wire inbound forms, instant AI qualification, CRM synchronization, and notification alerts so leads get answered in under 60 seconds.",
    clientRole:
      "Review test-lead run and calendar booking notifications.",
    img: "/images/case-studies/insights_3.webp",
  },
  {
    step: "05",
    week: "ONGOING",
    title: "Scale",
    headline: "Live ranking & AI recommendation monitoring",
    description:
      "Plain-English reporting on Google keyword gains, ChatGPT/Perplexity prompt mentions, and lead conversion health.",
    clientRole:
      "Read a 60-second progress summary while drinking your coffee.",
    img: "/images/case-studies/tools_architecture.webp",
  },
];
