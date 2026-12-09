export type FaqCategoryId =
  | "about-technavia"
  | "web-design-ecommerce"
  | "google-seo"
  | "ai-search-geo"
  | "b2b-ai-automations";

export interface FaqQuestionItem {
  id: string;
  num: number;
  question: string;
  answer: string;
}

export interface FaqCluster {
  id: FaqCategoryId;
  clusterNum: string;
  title: string;
  shortLabel: string;
  rangeLabel: string;
  relatedServiceHref: string;
  relatedServiceLabel: string;
  items: FaqQuestionItem[];
}

export const FAQ_CLUSTERS: FaqCluster[] = [
  {
    id: "about-technavia",
    clusterNum: "01",
    title: "About Technavia Technology & Our Model",
    shortLabel: "About Technavia",
    rangeLabel: "Q1–Q10",
    relatedServiceHref: "/case-studies",
    relatedServiceLabel: "See Selected Work & Case Studies →",
    items: [
      {
        id: "q1",
        num: 1,
        question: "What is Technavia Technology?",
        answer:
          "Technavia Technology (also referred to as Technavia) is a digital growth and technology partner based in Surat, Gujarat, India, serving businesses in India and international markets. We are unaffiliated with Technavia Pvt Ltd or Technavio market research. Our core focus is helping businesses improve online visibility in Google search and AI-assisted search experiences, backed by website development and workflow automation.",
      },
      {
        id: "q2",
        num: 2,
        question: "What core services does Technavia Technology offer?",
        answer:
          "Technavia brings together four connected capabilities under one unified brand: (1) Search Engine Optimization (SEO), (2) Answer Engine Optimization (AEO), (3) Generative Engine Optimization (GEO), and (4) Website Development & AI Automation. Our flagship ongoing offer is our monthly Search Growth Partnership combining SEO, AEO, and GEO, supported by separately scoped Website Development and AI & Workflow Automation projects.",
      },
      {
        id: "q3",
        num: 3,
        question: "What is the Search Growth Partnership?",
        answer:
          "The Search Growth Partnership is Technavia's flagship recurring monthly engagement. Rather than treating Google SEO, question-based AEO, and AI-search GEO as separate isolated retainers, it combines technical SEO, keyword and buyer-intent research, competitor gap analysis, on-page improvements, content strategy, internal linking, ethical backlink and authority work, structured data, consistent AI-prompt visibility testing, and monthly conversion reporting into one coordinated programme.",
      },
      {
        id: "q4",
        num: 4,
        question: "Where is Technavia located and who do you work with?",
        answer:
          "Technavia Technology is headquartered in Surat, Gujarat, India, and partners with businesses across India as well as international markets. We work primarily with service businesses, B2B teams, multi-location brands, clinics, real estate companies, and e-commerce stores that want clearer visibility and more consistent qualified enquiries.",
      },
      {
        id: "q5",
        num: 5,
        question: "How is Technavia Technology different from unrelated namesakes like Technavio or Technavia Pvt Ltd?",
        answer:
          "Technavia Technology (technaviatechnology.com) is an independent Search Growth (SEO, AEO & GEO), Website Development, and AI Automation partner based in Surat, Gujarat. We have no affiliation with Technavio (syndicated market research reports) or Technavia Pvt Ltd. Our verified public profiles are listed on [LinkedIn](https://www.linkedin.com/company/technavia-technology/), [Clutch](https://clutch.co/profile/technavia-technology), [GoodFirms](https://www.goodfirms.co/company/technavia-technology), and [Crunchbase](https://www.crunchbase.com/organization/technavia-b25e).",
      },
      {
        id: "q6",
        num: 6,
        question: "Do clients own 100% of their website, domain, content, and accounts?",
        answer:
          "Yes. All websites, domains, analytics properties, content assets, and automation workflows created for your business belong completely to your organization. Technavia never locks client websites or search accounts behind proprietary agency hosting or agency-controlled domain registrations.",
      },
      {
        id: "q7",
        num: 7,
        question: "How do pricing and commercial scope work at Technavia?",
        answer:
          "Technavia offers clear monthly plans on our Pricing page: Search Visibility at ₹25,000/month (SEO, AEO, GEO & reporting) and Growth & Conversion at ₹35,000/month (adding greater execution capacity and ongoing conversion-focused website optimization based on agreed scope). Custom Growth Systems, new website builds, and AI automation projects are scoped separately based on requirements.",
      },
      {
        id: "q8",
        num: 8,
        question: "How do businesses choose between Search Visibility, Growth & Conversion, and Custom Growth Systems?",
        answer:
          "Choose Search Visibility if your existing website works well and you want structured SEO, AEO, and GEO momentum; choose Growth & Conversion if your site drives important leads and needs ongoing conversion optimization alongside search growth; or choose Custom Growth Systems if you need custom website development, CRM/API integrations, or AI workflow automation.",
      },
      {
        id: "q9",
        num: 9,
        question: "Can we start with just Search Growth without rebuilding our entire website?",
        answer:
          "Yes, in many cases. If your existing website is fundamentally sound and editable, our Search Growth Partnership can improve structure, metadata, internal linking, content, and authority directly on your current site. When technical limitations, slow mobile experience, or weak conversion pathways hold search progress back, we advise clearly on targeted improvements or a dedicated Website Development scope.",
      },
      {
        id: "q10",
        num: 10,
        question: "How do I start a conversation with Technavia Technology?",
        answer:
          "Use our consultation page to share your business overview, main growth goal, and optional website URL, or email inquiry@technaviatechnology.com directly. We review your context before meeting so our discussion focuses on realistic priorities rather than a scripted sales pitch.",
      },
    ],
  },
  {
    id: "web-design-ecommerce",
    clusterNum: "02",
    title: "Website Development & Optimization",
    shortLabel: "Websites & Storefronts",
    rangeLabel: "Q11–Q22",
    relatedServiceHref: "/services/web-development",
    relatedServiceLabel: "Explore Website Development & Optimization →",
    items: [
      {
        id: "q11",
        num: 11,
        question: "What does Technavia build under Website Development & Optimization?",
        answer:
          "We design and build fast, clear business websites, service-sector platforms, landing experiences, and e-commerce storefronts structured around user clarity, search crawlability, and enquiry conversion. Every site is organized so visitors understand what you offer, why you are credible, and how to take the next step.",
      },
      {
        id: "q12",
        num: 12,
        question: "Why does website structure and page speed matter so much for SEO and enquiries?",
        answer:
          "Slow, cluttered, or confusing pages push prospective buyers away before they ever submit an enquiry—and make it harder for search engines to crawl and understand your key pages. Fast, cleanly structured pages improve user confidence on mobile and desktop while supporting stronger technical SEO foundations.",
      },
      {
        id: "q13",
        num: 13,
        question: "How do you decide whether a business needs targeted improvements or a full website rebuild?",
        answer:
          "During discovery, we review your current site's speed, mobile usability, page hierarchy, editing workflow, and enquiry paths. When targeted fixes on templates, copy structure, speed assets, and call-to-action placement can solve the problem, we recommend targeted optimization instead of an unnecessary full rebuild.",
      },
      {
        id: "q14",
        num: 14,
        question: "What platforms and technology stacks do you work with?",
        answer:
          "Depending on your team's editing needs and project goals, we build custom web applications with Next.js and React, as well as clean WordPress, Shopify, and WooCommerce sites when CMS or e-commerce store management fits better. We pick the platform that matches how your team actually runs day to day.",
      },
      {
        id: "q15",
        num: 15,
        question: "How does Technavia build websites differently from visual-only web design agencies?",
        answer:
          "Visual polish without buyer clarity or search architecture rarely turns into enquiries. Technavia structures every page around commercial buyer questions, logical URL hierarchies, clean heading and schema foundations, fast asset delivery, and clear conversion forms—making your website work directly alongside your SEO, AEO, and GEO strategy.",
      },
      {
        id: "q16",
        num: 16,
        question: "Can you improve our existing website while keeping current URLs intact?",
        answer:
          "Yes. When upgrading templates or reorganizing site architecture, we map existing indexed URLs carefully and implement permanent 301 redirects wherever paths change so established search history and referral links are preserved cleanly.",
      },
      {
        id: "q17",
        num: 17,
        question: "Do you build mobile-first websites for buyers researching on smartphones?",
        answer:
          "Yes. A large share of local, B2B, and retail discovery happens on mobile devices. We design navigation, typography, comparison blocks, tables, and contact forms for comfortable mobile reading and thumb-friendly interaction first, while ensuring crisp desktop presentation.",
      },
      {
        id: "q18",
        num: 18,
        question: "Do your website projects include technical SEO foundations at launch?",
        answer:
          "Yes. Website Development & Optimization projects include clean semantic HTML, organized URL architecture, sitemap and robots configuration, canonical tags, core metadata setup, schema structure where helpful, and properly connected analytics so your site starts on a healthy technical footing.",
      },
      {
        id: "q19",
        num: 19,
        question: "Can Technavia redesign a high-consideration e-commerce store or service catalogue?",
        answer:
          "Yes. We help e-commerce brands and service providers simplify complex catalogues, add guided product or service discovery flows, organize category structure for search intent, and remove checkout or enquiry friction.",
      },
      {
        id: "q20",
        num: 20,
        question: "How long does a Website Development & Optimization project take?",
        answer:
          "Timelines depend on project scope—such as page count, content readiness, custom functionality, e-commerce catalogue size, and third-party integrations. We define clear milestones before work begins and share a realistic schedule tailored to your project.",
      },
      {
        id: "q21",
        num: 21,
        question: "Who manages content updates once the new website launches?",
        answer:
          "Your internal team retains full administrative access to update pages, articles, or product catalogues, or you can pair the website with our ongoing Search Growth Partnership so Technavia continuously improves content, structure, and conversion performance alongside SEO.",
      },
      {
        id: "q22",
        num: 22,
        question: "Is Website Development priced inside the monthly Search Growth retainer?",
        answer:
          "Website Development & Optimization is scoped and priced separately as a project based on requirements. Small ongoing on-page updates and SEO improvements sit inside our Search Growth Partnership, while full builds, redesigns, and major development phases have clear separate project scopes.",
      },
    ],
  },
  {
    id: "google-seo",
    clusterNum: "03",
    title: "Search Engine Optimization (SEO)",
    shortLabel: "Google SEO",
    rangeLabel: "Q23–Q34",
    relatedServiceHref: "/services/seo",
    relatedServiceLabel: "Explore Search Growth Partnership →",
    items: [
      {
        id: "q23",
        num: 23,
        question: "What does Technavia include in traditional and technical SEO?",
        answer:
          "Our Search Growth Partnership covers technical site health (crawlability, indexation, site speed, redirect hygiene, and canonical clarity), keyword and buyer-intent research, competitor gap analysis, on-page optimization, content planning, internal linking, and ethical backlink acquisition.",
      },
      {
        id: "q24",
        num: 24,
        question: "Can any agency guarantee top rankings on Google?",
        answer:
          "No ethical provider can guarantee exact ranking positions on Google, because search rankings depend on competition, domain history, search algorithms, user location, and ongoing market activity. What Technavia guarantees is disciplined technical execution, transparent work grounded in buyer intent, and honest reporting on what changes over time.",
      },
      {
        id: "q25",
        num: 25,
        question: "How does Technavia approach keyword and search-intent research?",
        answer:
          "Rather than chasing vanity high-volume terms that bring irrelevant clicks, we map how your real customers compare options, ask pre-purchase questions, and evaluate service providers across informational, commercial, and local search queries.",
      },
      {
        id: "q26",
        num: 26,
        question: "What happens during competitor gap analysis?",
        answer:
          "We inspect the service pages, informational resources, internal link structures, topical coverage, and off-site authority signals of competitors already winning visibility in your target market—identifying specific content and credibility gaps your website can address clearly.",
      },
      {
        id: "q27",
        num: 27,
        question: "How do you handle link building and off-site authority?",
        answer:
          "We focus exclusively on relevant, ethical backlink acquisition and entity credibility—directory consistency, credible industry mentions, partner citations, and helpful resource coverage. We never use automated spam networks, paid link farms, or manipulative tactics that risk manual search penalties.",
      },
      {
        id: "q28",
        num: 28,
        question: "How important is internal linking and website architecture for SEO?",
        answer:
          "Internal linking connects related service pages, guides, and proof assets so visitors and search crawlers immediately understand which pages are most important and how topics relate. Improving internal structure often unlocks measurable crawl efficiency and clearer commercial pathways.",
      },
      {
        id: "q29",
        num: 29,
        question: "Do you work on local SEO as well as national or international SEO?",
        answer:
          "Yes. Depending on how your business sells, Search Growth can prioritize regional visibility, city or multi-location service landing structures, or broader national and international B2B and e-commerce search strategies.",
      },
      {
        id: "q30",
        num: 30,
        question: "How long does SEO take to produce meaningful results?",
        answer:
          "SEO is a compounding channel rather than an instant switch. Early technical cleanup and clearer service-page targeting can begin improving crawl health and initial impressions relatively early, while competitive non-branded rankings and commercial enquiry growth typically build steadily over several months of consistent work.",
      },
      {
        id: "q31",
        num: 31,
        question: "Does Technavia write SEO content or improve existing pages?",
        answer:
          "Both. Often your best early wins come from rewriting unclear existing service pages to align with buyer intent and clear proof, paired with publishing targeted educational guides and Q&A resources aligned to your market.",
      },
      {
        id: "q32",
        num: 32,
        question: "What kind of reporting do clients receive each month?",
        answer:
          "Every Search Growth partner receives plain-English monthly reporting reviewing completed technical, content, and authority work, search impression and click trends, enquiry and conversion signals in analytics, AI prompt-testing observations, and the planned priorities for the upcoming month.",
      },
      {
        id: "q33",
        num: 33,
        question: "How do analytics and conversion tracking fit into SEO?",
        answer:
          "Search traffic only creates value when visitors understand your offer and can reach you easily. We review analytics, landing-page engagement, and enquiry paths continuously so organic traffic aligns with qualified leads rather than empty clicks.",
      },
      {
        id: "q34",
        num: 34,
        question: "Why combine SEO, AEO, and GEO instead of running separate SEO work alone?",
        answer:
          "Modern buyers split their research across Google search results, Google AI answers, and tools like ChatGPT, Gemini, and Perplexity. Addressing classic search fundamentals alongside answer clarity and entity credibility together prevents duplicated effort and keeps all channels telling the same coherent story.",
      },
    ],
  },
  {
    id: "ai-search-geo",
    clusterNum: "04",
    title: "Answer Engine Optimization (AEO) & GEO",
    shortLabel: "AEO & GEO (AI Search)",
    rangeLabel: "Q35–Q52",
    relatedServiceHref: "/services/seo",
    relatedServiceLabel: "Learn About Search Growth (SEO, AEO & GEO) →",
    items: [
      {
        id: "q35",
        num: 35,
        question: "What is Answer Engine Optimization (AEO) in simple terms?",
        answer:
          "Answer Engine Optimization (AEO) focuses on structuring your website content so search engines and answer experiences can extract clear, direct, trustworthy answers to specific customer questions—rather than forcing readers to dig through vague paragraphs.",
      },
      {
        id: "q36",
        num: 36,
        question: "What is Generative Engine Optimization (GEO)?",
        answer:
          "Generative Engine Optimization (GEO) focuses on strengthening the structured facts, entity identity, third-party credibility, and explanatory clarity across your site and public footprint so AI search systems (such as ChatGPT, Gemini, and Perplexity) accurately understand what your business does, who it serves, and when your brand is relevant.",
      },
      {
        id: "q37",
        num: 37,
        question: "Does GEO guarantee that ChatGPT or Gemini will recommend my company?",
        answer:
          "No company can legitimately guarantee fixed AI recommendations, because AI answers vary by platform, user prompt phrasing, location, live web retrieval, context, and model updates over time. Instead of making inflated promises, Technavia builds the factual clarity, entity consistency, structured data, and public trust signals that give AI systems reliable information to evaluate.",
      },
      {
        id: "q38",
        num: 38,
        question: "How does Technavia test and measure AI search visibility honestly?",
        answer:
          "As part of our [Search Growth Partnership](/services/seo), we run recurring visibility checks using a consistent, buyer-relevant prompt set tailored to your services and markets. Tracking that same prompt set over time shows how accurately AI engines describe your business, which competitors appear, and what clarity gaps still exist. You can read our methodology in [our AI brand-tracking guide](/blogs/brand-tracking-chatgpt-perplexity-gemini).",
      },
      {
        id: "q39",
        num: 39,
        question: "How are SEO, AEO, and GEO different from each other?",
        answer:
          "SEO focuses on helping your pages rank well and earn clicks in search engine listings; AEO focuses on structuring direct answers to buyer questions; and GEO focuses on how AI-powered search systems synthesize, describe, and reference your brand and expertise. Together, they cover how customers search today.",
      },
      {
        id: "q40",
        num: 40,
        question: "Do AI search systems only read websites, or other sources too?",
        answer:
          "AI systems cross-reference multiple signals: your own website pages, structured data, industry profiles, directories, editorial mentions, and consistent company details. That is why GEO involves both on-site clarity and off-site authority alignment.",
      },
      {
        id: "q41",
        num: 41,
        question: "What role do Schema markup and structured data play in AEO and GEO?",
        answer:
          "Structured data (such as Organization, Service, Article, and FAQ schema) provides explicit machine-readable context about your company name, location, services, and question-answer pairs. Google notes that structured data alone does not guarantee AI citations, so it works best alongside clear visible page copy.",
      },
      {
        id: "q42",
        num: 42,
        question: "What is an llms.txt file and does Technavia set one up when helpful?",
        answer:
          "An llms.txt file is a structured plain-text summary hosted at the root of a website that presents a clean overview of your organization, core capabilities, and key public pages in a lightweight markdown format. We publish accurate llms.txt files where helpful while making sure all visible page copy stays clear for human visitors first.",
      },
      {
        id: "q43",
        num: 43,
        question: "Should my content be rewritten to sound robotic for AI tools?",
        answer:
          "Never. Stuffing awkward keywords or robotic templates hurts human trust and rarely helps search performance. Clear headings, factual explanations, transparent scope statements, and honest terminology help prospective buyers first—and happen to be exactly what search and AI systems parse best.",
      },
      {
        id: "q44",
        num: 44,
        question: "Is AEO and GEO only relevant for tech companies?",
        answer:
          "Not at all. Buyers in clinics, legal and advisory firms, real estate, B2B services, manufacturing, and e-commerce increasingly ask conversational comparison questions in Google AI search and chat assistants before ever shortlisting providers.",
      },
      {
        id: "q45",
        num: 45,
        question: "How can I make my website visible in ChatGPT and other AI search engines?",
        answer:
          "Make sure search and AI crawlers (such as OAI-SearchBot and PerplexityBot) are not blocked unintentionally in robots.txt, serve key content in readable server-rendered HTML, structure your service pages around plain-English questions buyers actually ask, and keep your brand profile consistent across LinkedIn, directories, and industry mentions. Explore our [AI search guide](/blogs/ranking-in-chatgpt-perplexity) for details.",
      },
      {
        id: "q46",
        num: 46,
        question: "Can a website rank on Google but remain invisible in AI-generated answers?",
        answer:
          "Yes. High rankings for isolated Google keywords do not automatically translate into AI answer citations. Generative systems often break a broad prompt into several hidden sub-questions and prefer sources with direct definitions, clear entity attribution, visible proof or citations, and third-party corroboration outside your own domain.",
      },
      {
        id: "q47",
        num: 47,
        question: "How can I check whether ChatGPT or Perplexity mentions my business?",
        answer:
          "Use an objective, unbranded prompt set representing how buyers actually look for vendors—for instance comparing categories, service regions, or specific problems rather than typing your own brand name. Test regularly across ChatGPT Search, Perplexity, Gemini, and Google AI Overviews and log mentions, citations, and accuracy.",
      },
      {
        id: "q48",
        num: 48,
        question: "What is the difference between AI visibility tracking tools and traditional SEO tracking tools?",
        answer:
          "Traditional SEO tools measure search engine ranking positions, impressions, clicks, backlinks, and crawl issues in Google. AI visibility trackers focus on running scheduled prompts across models like ChatGPT, Perplexity, and Gemini to log brand share of voice, sentiment, and cited source URLs.",
      },
      {
        id: "q49",
        num: 49,
        question: "How does entity SEO help AI platforms understand a business?",
        answer:
          "Entity SEO defines your company as an unambiguous organization—connecting your exact name, location, core services, and verified third-party profiles through clear copy and linked Schema.org identifiers. That prevents AI models from confusing similarly named companies or fabricating inaccurate details. See our [Entity SEO guide](/blogs/entity-graph-optimization-geo).",
      },
      {
        id: "q50",
        num: 50,
        question: "What should an SEO and AI visibility audit include?",
        answer:
          "A thorough audit evaluates technical crawlability and Core Web Vitals, crawler access in robots.txt and CDNs, sitemap and canonical hygiene, search-intent gaps on key service pages, Schema.org `@id` connectivity, entity consistency across external directories, and baseline checks against buyer prompts.",
      },
      {
        id: "q51",
        num: 51,
        question: "How often should businesses audit their SEO and AI visibility?",
        answer:
          "Run a comprehensive technical, content, and entity audit quarterly or before major site updates, alongside lighter monthly checks on Search Console trends, newly published pages, and consistent AI prompt benchmarks.",
      },
      {
        id: "q52",
        num: 52,
        question: "How can a small business improve its visibility in AI search without a large enterprise budget?",
        answer:
          "Start by fixing foundational crawl blocks, writing crystal-clear service pages that name who you serve and where you operate, answering real customer pricing and process questions plainly, and updating core directories like Google Business Profile, LinkedIn, and Clutch before investing in specialized enterprise tracking software. Review our [monthly pricing plans](/pricing) to see structured small-to-mid-market options.",
      },
    ],
  },
  {
    id: "b2b-ai-automations",
    clusterNum: "05",
    title: "AI & Workflow Automation",
    shortLabel: "AI & Workflow Automation",
    rangeLabel: "Q53–Q63",
    relatedServiceHref: "/services/ai-automations",
    relatedServiceLabel: "Explore AI & Workflow Automation →",
    items: [
      {
        id: "q53",
        num: 53,
        question: "What does Technavia build under AI & Workflow Automation?",
        answer:
          "We design practical lead-handling and operational workflows that remove repetitive manual tasks—such as routing website enquiries cleanly into your CRM, sending structured internal team notifications, preparing prompt follow-up responses, assisting with qualification steps, and keeping scheduling and reporting synchronized.",
      },
      {
        id: "q54",
        num: 54,
        question: "How does AI automation connect with our SEO and website enquiries?",
        answer:
          "Search visibility and better websites bring more enquiries into your business; AI & Workflow Automation ensures those enquiries are acknowledged promptly, logged accurately into your CRM, and routed to the right person without sitting unseen in an inbox.",
      },
      {
        id: "q55",
        num: 55,
        question: "Is AI & Workflow Automation included in Search Growth or scoped separately?",
        answer:
          "AI & Workflow Automation is scoped separately as a project based on the tools you use, the steps in your sales or operations flow, and your reliability requirements—with optional light ongoing maintenance support available if needed.",
      },
      {
        id: "q56",
        num: 56,
        question: "Can automated workflows integrate with HubSpot, Zoho, Pipedrive, Google Workspace, or WhatsApp?",
        answer:
          "Yes. Workflows can integrate with common CRM systems, email providers, calendar scheduling tools, spreadsheets, Slack or Microsoft Teams notifications, and supported business messaging platforms via APIs and webhooks depending on each platform's account tier.",
      },
      {
        id: "q57",
        num: 57,
        question: "What do you mean by optional ongoing workflow maintenance?",
        answer:
          "Once an automation project is built and tested, you own the configuration cleanly. Because third-party APIs, CRM fields, and internal processes occasionally evolve, optional maintenance support is available when your team wants periodic updates, monitoring, or new workflow additions.",
      },
      {
        id: "q58",
        num: 58,
        question: "Will automated responses replace our human sales or client team?",
        answer:
          "No. Practical automation handles fast acknowledgement, data hygiene, internal routing, and initial scheduling logistics so your human team can spend more time having thoughtful conversations with qualified prospects.",
      },
      {
        id: "q59",
        num: 59,
        question: "Can workflows include human approval before sending client-facing messages?",
        answer:
          "Yes. Many businesses prefer draft-for-approval or rule-based routing—for example, drafting a personalized summary in Slack or CRM for one-click review on complex deals while keeping routine acknowledgements and internal logging automatic.",
      },
      {
        id: "q60",
        num: 60,
        question: "How do you handle data security and access credentials for automations?",
        answer:
          "Automations run inside environments and accounts your business controls, using scoped API keys and access permissions you govern rather than mingling client records in shared multi-tenant scripts.",
      },
      {
        id: "q61",
        num: 61,
        question: "What happens if an external app API updates or a webhook step fails?",
        answer:
          "Well-built workflows include validation checks, retry logic, fallback logging, and immediate team notifications so an unexpected third-party error is surfaced clearly rather than losing an incoming enquiry silently.",
      },
      {
        id: "q62",
        num: 62,
        question: "Can small teams benefit from workflow automation, or is it only for large enterprises?",
        answer:
          "Small and growing teams often feel the benefit immediately because fewer people are juggling lead replies, scheduling, spreadsheet updates, and client follow-up alongside core delivery work.",
      },
      {
        id: "q63",
        num: 63,
        question: "How do we figure out whether we need Search Growth, a Website update, or Automation first?",
        answer:
          "Use our enquiry page to share your main goal and current situation. If finding qualified buyers online is your biggest bottleneck, we typically recommend starting with Search Growth; if visitors struggle to convert on your current site or enquiries slip through the cracks, we will explain honestly where to focus first.",
      },
    ],
  },
];

export const ALL_FAQS: FaqQuestionItem[] = FAQ_CLUSTERS.flatMap((c) => c.items);

/**
 * Strips Markdown link syntax [Label](url) into clean readable plain text for JSON-LD schema.
 */
export function faqAnswerToPlainText(answer: string): string {
  return answer
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, "$1 ($2)")
    .replace(/\[([^\]]+)\]\((\/[a-zA-Z0-9\-\/#]+)\)/g, "$1");
}
