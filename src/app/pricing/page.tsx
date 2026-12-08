import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "SEO, AI Visibility & Website Optimization Pricing | Technavia",
  },
  description:
    "Explore Technavia's SEO and AI visibility plans starting at ₹25,000/month, growth and conversion optimization at ₹35,000/month, and custom AI automation solutions.",
  alternates: {
    canonical: "https://technaviatechnology.com/pricing",
  },
  openGraph: {
    title: "Technavia Pricing | SEO, AI Visibility & Growth Solutions",
    description:
      "Explore Technavia's monthly search visibility plans, website optimization services and custom AI-powered growth systems.",
    url: "https://technaviatechnology.com/pricing",
    siteName: "Technavia Technology",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Pricing | SEO, AI Visibility & Growth Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technavia Pricing | SEO, AI Visibility & Growth Solutions",
    description:
      "Explore Technavia's monthly search visibility plans, website optimization services and custom AI-powered growth systems.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

const COMPARISON_ROWS: Array<{
  feature: string;
  searchVisibility: string;
  growthConversion: string;
  customGrowth: string;
}> = [
  { feature: "Monthly SEO strategy", searchVisibility: "Included", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "Technical SEO", searchVisibility: "Included", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "Keyword research", searchVisibility: "Included", growthConversion: "Advanced scope", customGrowth: "Custom" },
  { feature: "Competitor analysis", searchVisibility: "Included", growthConversion: "Advanced scope", customGrowth: "Custom" },
  { feature: "On-page SEO", searchVisibility: "Included", growthConversion: "Advanced scope", customGrowth: "Custom" },
  { feature: "Content optimization", searchVisibility: "Included", growthConversion: "Greater capacity", customGrowth: "Custom" },
  { feature: "Backlink strategy", searchVisibility: "Included", growthConversion: "Advanced scope", customGrowth: "Custom" },
  { feature: "AEO", searchVisibility: "Included", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "GEO", searchVisibility: "Included", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "AI visibility checks", searchVisibility: "Included", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "Website UX review", searchVisibility: "Recommendations", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "Conversion optimization", searchVisibility: "—", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "Landing-page optimization", searchVisibility: "—", growthConversion: "Included", customGrowth: "Custom" },
  { feature: "Website development", searchVisibility: "Separate quote", growthConversion: "Separate quote", customGrowth: "Available" },
  { feature: "AI automation", searchVisibility: "Separate quote", growthConversion: "Separate quote", customGrowth: "Available" },
  { feature: "Monthly reporting", searchVisibility: "Included", growthConversion: "Included", customGrowth: "Custom" },
];

const PRICING_FAQS = [
  {
    question: "What is included in the ₹25,000 Search Visibility package?",
    answer:
      "Search Visibility is a monthly engagement covering foundational and ongoing SEO (baseline website SEO audit, keyword and search-intent research, competitor analysis, technical SEO prioritisation, on-page SEO improvements, content optimization, internal linking improvements, backlink and authority strategy, and performance monitoring), AEO (customer question research, direct-answer structure, FAQs, and appropriate structured data), GEO (brand and entity consistency, factual clarity, AI visibility checks using a defined prompt set, and observable brand mention monitoring), plus monthly reporting and next-month priorities.",
  },
  {
    question: "What additional value does the ₹35,000 Growth & Conversion package offer?",
    answer:
      "Growth & Conversion includes everything in Search Visibility, plus greater monthly SEO and content execution capacity based on agreed scope, deeper commercial keyword and competitor work, and ongoing Website Optimization and Conversion Improvement—including conversion-focused website reviews, landing-page and service-page optimization, CTA placement and messaging improvements, enquiry-form usability updates, mobile UX review, analytics and conversion tracking review, and implementation of agreed minor website changes.",
  },
  {
    question: "What is the difference between SEO, AEO and GEO?",
    answer:
      "Search Engine Optimization (SEO) focuses on technical health, content, internal links, and authority so search engines can crawl and rank your pages for relevant queries. Answer Engine Optimization (AEO) structures customer questions and direct answers cleanly for featured answers and Q&A experiences. Generative Engine Optimization (GEO) strengthens entity consistency, factual clarity, and observable brand signals evaluated by AI search platforms such as ChatGPT, Gemini, and Perplexity.",
  },
  {
    question: "Is website development included in the monthly packages?",
    answer:
      "Full website builds, major redesigns, new websites from scratch, and extensive custom development are not included in the ₹25,000 or ₹35,000 monthly plans and are quoted separately as dedicated projects. Growth & Conversion includes ongoing conversion optimization and agreed minor website updates based on scope—not unlimited web development.",
  },
  {
    question: "Is AI automation included in the first two packages?",
    answer:
      "No. AI agents, lead qualification automation, CRM and webhook integrations, email/WhatsApp workflow automation, custom dashboards, and internal process automation are scoped separately under Custom Growth Systems or standalone workflow projects.",
  },
  {
    question: "Can I choose only website development?",
    answer:
      "Yes. If you primarily need a new website, storefront, or technical rebuild without an ongoing monthly search retainer right away, we can scope Website Development & Optimization independently through Custom Growth Systems or our Website Development service.",
  },
  {
    question: "Can I request a custom combination of services?",
    answer:
      "Yes. Custom Growth Systems is designed specifically for businesses that want to combine multiple capabilities—such as SEO and AI visibility alongside a website rebuild, CRM automation, or ongoing workflow support—under one coordinated plan tailored to their objectives and requirements.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO is a compounding medium-to-long-term channel rather than an instant switch. Exact timelines vary significantly based on domain history, industry competition, technical website condition, market geography, and execution scope. Early technical and clarity fixes typically establish a cleaner foundation first, while broader non-branded visibility builds progressively over sustained monthly cycles.",
  },
  {
    question: "Do you guarantee first-page Google rankings?",
    answer:
      "No. No ethical SEO partner can guarantee first-page or #1 Google rankings, because search results depend on live algorithm changes, competitor activity, domain authority, and user context. Technavia commits to disciplined technical work, transparent monthly deliverables, and clear reporting on observable progress.",
  },
  {
    question: "Can Technavia guarantee that my business will be recommended by ChatGPT or Gemini?",
    answer:
      "No. AI-generated answers vary by platform, prompt wording, user location, context, and model updates over time, so no provider can guarantee fixed AI citations or recommendations. Our GEO work focuses on clear factual content, structured data, consistent brand profiles, and repeatable prompt-set testing so your business presents clear information across AI discovery channels.",
  },
  {
    question: "How is the monthly scope determined?",
    answer:
      "Before starting, we review your website's technical state, target market, priority services or products, and competitive landscape. Monthly priorities and execution capacity are then aligned to that agreed scope so effort concentrates on the changes most relevant to your business rather than arbitrary checklist counts.",
  },
  {
    question: "Can I change my package later?",
    answer:
      "Yes. Businesses often start with Search Visibility and move into Growth & Conversion once website conversion becomes a higher priority, or add project work when launching new pages, redesigns, or automations. We align any scope transition with you clearly in advance.",
  },
  {
    question: "Are third-party software and API costs included?",
    answer:
      "Third-party tools, hosting platforms, domains, commercial SaaS subscriptions, WhatsApp/API usage fees, and external AI model API costs are billed directly by those third-party providers (or quoted separately where applicable) and are not hidden inside our ₹25,000 or ₹35,000 monthly optimization fees.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. Technavia Technology is based in Surat, Gujarat, India, and works with businesses across India as well as international markets, structuring search strategy and website communication around each client's target geographies and audience.",
  },
];

const HOW_WE_WORK_STEPS = [
  {
    num: "01",
    title: "Understand your business and objectives.",
    desc: "We learn what you sell, which services or products drive margin, and where enquiries currently come from.",
  },
  {
    num: "02",
    title: "Review your website and current digital presence.",
    desc: "We inspect crawl health, content clarity, conversion paths, competitor visibility, and baseline AI search answers.",
  },
  {
    num: "03",
    title: "Identify priorities and define the engagement scope.",
    desc: "We agree clearly on monthly capacity or dedicated project deliverables around what will create practical momentum.",
  },
  {
    num: "04",
    title: "Begin implementation and optimization.",
    desc: "We execute technical, on-page, AEO, GEO, website UX, or workflow tasks systematically on your assets.",
  },
  {
    num: "05",
    title: "Measure progress and refine the strategy.",
    desc: "Monthly reports review search visibility, conversion observations, completed work, and next-month priorities.",
  },
];

export default function PricingPage() {
  const pricingJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://technaviatechnology.com/pricing#webpage",
        "url": "https://technaviatechnology.com/pricing",
        "name": "SEO, AI Visibility & Website Optimization Pricing | Technavia",
        "description":
          "Explore Technavia's SEO and AI visibility plans starting at ₹25,000/month, growth and conversion optimization at ₹35,000/month, and custom AI automation solutions.",
        "inLanguage": "en",
        "isPartOf": {
          "@id": "https://technaviatechnology.com/#website",
        },
        "about": {
          "@id": "https://technaviatechnology.com/#organization",
        },
      },
      {
        "@type": "OfferCatalog",
        "@id": "https://technaviatechnology.com/pricing#catalog",
        "name": "Technavia Growth Packages & Pricing",
        "itemListElement": [
          {
            "@type": "Offer",
            "@id": "https://technaviatechnology.com/pricing#offer-search-visibility",
            "name": "Search Visibility",
            "url": "https://technaviatechnology.com/pricing#search-visibility",
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": 25000,
              "priceCurrency": "INR",
              "unitCode": "MON",
              "unitText": "month",
            },
            "seller": {
              "@id": "https://technaviatechnology.com/#organization",
            },
            "itemOffered": {
              "@type": "Service",
              "@id": "https://technaviatechnology.com/pricing#search-visibility",
              "name": "Search Visibility (SEO + AI Search Visibility)",
              "description":
                "Monthly SEO, Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), prompt-set visibility checks, and monthly performance reporting.",
              "provider": {
                "@id": "https://technaviatechnology.com/#organization",
              },
            },
          },
          {
            "@type": "Offer",
            "@id": "https://technaviatechnology.com/pricing#offer-growth-conversion",
            "name": "Growth & Conversion",
            "url": "https://technaviatechnology.com/pricing#growth-conversion",
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": 35000,
              "priceCurrency": "INR",
              "unitCode": "MON",
              "unitText": "month",
            },
            "seller": {
              "@id": "https://technaviatechnology.com/#organization",
            },
            "itemOffered": {
              "@type": "Service",
              "@id": "https://technaviatechnology.com/pricing#growth-conversion",
              "name": "Growth & Conversion (Advanced SEO + AI Visibility + Website Optimization)",
              "description":
                "Advanced monthly SEO, AEO, GEO, greater execution capacity, conversion-focused website optimization, and agreed minor site improvements.",
              "provider": {
                "@id": "https://technaviatechnology.com/#organization",
              },
            },
          },
          {
            "@type": "Offer",
            "@id": "https://technaviatechnology.com/pricing#offer-custom-growth-systems",
            "name": "Custom Growth Systems",
            "url": "https://technaviatechnology.com/pricing#custom-growth-systems",
            "seller": {
              "@id": "https://technaviatechnology.com/#organization",
            },
            "itemOffered": {
              "@type": "Service",
              "@id": "https://technaviatechnology.com/pricing#custom-growth-systems",
              "name": "Custom Growth Systems (SEO + AI Visibility + Website + AI Automation)",
              "description":
                "Custom-scoped solutions combining SEO, AEO, GEO, website development, AI agents, lead qualification, CRM/API integrations, and workflow automation.",
              "url": "https://technaviatechnology.com/pricing#custom-growth-systems",
              "provider": {
                "@id": "https://technaviatechnology.com/#organization",
              },
              "areaServed": "Worldwide",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F8F8F5] selection:bg-[#D4F542] selection:text-[#0B0D10]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Pricing", item: "/pricing" },
        ]}
      />
      <FaqJsonLd
        pageUrl="https://technaviatechnology.com/pricing"
        faqs={PRICING_FAQS}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd) }}
      />

      {/* ================================================================
          SECTION 1: HERO
          ================================================================ */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-[#D4F542]/[0.05] rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto flex flex-col gap-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-mono text-[#A8B0BC] uppercase tracking-wider"
          >
            <Link href="/" className="hover:text-[#F8F8F5] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#D4F542]">Pricing</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] w-fit">
            <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] shrink-0" />
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#F8F8F5]/90">
              CLEAR COMMERCIAL STRUCTURE · INDIA &amp; INTERNATIONAL
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.06] max-w-4xl">
            The Right Growth Strategy Starts With the{" "}
            <span className="text-[#D4F542]">Right Plan</span>.
          </h1>

          <p className="text-base sm:text-lg text-[#F2F3EE]/80 font-sans leading-relaxed max-w-2xl">
            Whether you need stronger search visibility, a website that converts more effectively or custom AI-powered business systems, Technavia offers flexible solutions built around your goals.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <a
              href="#plans"
              className="min-h-[48px] px-7 py-3.5 rounded-full bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-mono font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors shadow-[0_0_24px_rgba(212,245,66,0.28)]"
            >
              <span>Explore Our Plans</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="min-h-[48px] px-7 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.14] text-[#F8F8F5] font-mono font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Talk to Our Team</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: THREE PRICING CARDS
          ================================================================ */}
      <section
        id="plans"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10] scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              PRICING PACKAGES
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5]">
              Structured monthly plans and tailored growth systems.
            </h2>
            <p className="text-sm sm:text-base text-[#A8B0BC] font-sans leading-relaxed">
              Choose a monthly Search Visibility or Growth &amp; Conversion plan, or discuss a custom system combining web development, CRM integrations, and AI automation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
            {/* PACKAGE 1: SEARCH VISIBILITY */}
            <article
              id="search-visibility"
              className="rounded-3xl bg-[#14161A]/90 border border-white/[0.12] hover:border-white/[0.25] transition-colors p-7 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 pb-5 border-b border-white/[0.08]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A8B0BC] font-semibold">
                    PACKAGE 01
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
                    Search Visibility
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#D4F542]">
                    SEO + AI Search Visibility
                  </p>
                  <div className="pt-3 flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl font-tight font-bold text-[#F8F8F5]">
                      ₹25,000
                    </span>
                    <span className="text-sm font-mono text-[#A8B0BC]">/ month</span>
                  </div>
                  <p className="pt-2 text-sm text-[#F2F3EE]/80 font-sans leading-relaxed">
                    For businesses that want to strengthen their organic search presence and improve how their brand and content are understood across AI-powered search experiences.
                  </p>
                </div>

                {/* Inclusions */}
                <div className="flex flex-col gap-5 text-xs sm:text-sm font-sans">
                  <div className="flex flex-col gap-2.5">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      SEO
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/85">
                      {[
                        "Website SEO audit and baseline review",
                        "Keyword and search-intent research",
                        "Competitor analysis",
                        "Technical SEO review and prioritisation",
                        "On-page SEO improvements",
                        "Content optimization",
                        "Internal linking improvements",
                        "Backlink and authority development strategy",
                        "Organic search performance monitoring",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-3 border-t border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      AEO — Answer Engine Optimization
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/85">
                      {[
                        "Research relevant customer questions",
                        "Improve content structure for direct answers",
                        "Optimize relevant FAQs and question-led content",
                        "Implement appropriate structured data where relevant",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-3 border-t border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      GEO — Generative Engine Optimization
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/85">
                      {[
                        "Improve brand and entity information consistency",
                        "Improve content clarity and factual structure",
                        "Identify relevant AI-search visibility opportunities",
                        "Perform repeatable AI visibility checks using a defined prompt set",
                        "Monitor observable brand mentions and citations where available",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-3 border-t border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      Reporting
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/85">
                      {[
                        "Monthly performance report",
                        "Work completed and important changes",
                        "Search visibility observations",
                        "Prioritised recommendations for the next month",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <Link
                href="/contact?service=seo&plan=search-visibility"
                className="w-full min-h-[48px] px-5 py-3.5 rounded-xl bg-white/[0.07] hover:bg-[#D4F542] text-[#F8F8F5] hover:text-[#0B0D10] border border-white/[0.15] hover:border-[#D4F542] font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>

            {/* PACKAGE 2: GROWTH & CONVERSION (HIGHLIGHTED RECOMMENDED) */}
            <article
              id="growth-conversion"
              className="rounded-3xl bg-[#14161A] border-2 border-[#D4F542] shadow-[0_0_45px_rgba(212,245,66,0.16)] p-7 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 pb-5 border-b border-white/[0.1]">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#D4F542] font-semibold">
                      PACKAGE 02
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#D4F542] text-[#0B0D10] font-mono text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      <span>Recommended</span>
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
                    Growth &amp; Conversion
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#D4F542]">
                    Advanced SEO + AI Visibility + Website Optimization
                  </p>
                  <div className="pt-3 flex items-baseline gap-2 flex-wrap">
                    <span className="text-3xl sm:text-4xl font-tight font-bold text-[#F8F8F5]">
                      ₹35,000
                    </span>
                    <span className="text-sm font-mono text-[#A8B0BC]">/ month</span>
                  </div>
                  <p className="pt-2 text-sm text-[#F2F3EE]/85 font-sans leading-relaxed">
                    For businesses that want to improve search visibility while also making their website more effective at turning visitors into enquiries.
                  </p>
                </div>

                {/* Inclusions */}
                <div className="flex flex-col gap-5 text-xs sm:text-sm font-sans">
                  <div className="p-3 rounded-xl bg-[#0B0D10]/85 border border-[#D4F542]/25 text-xs font-mono text-[#D4F542]">
                    Everything in Search Visibility, PLUS:
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      Advanced SEO and Content Optimization
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/90">
                      {[
                        "Greater monthly execution capacity based on agreed scope",
                        "Deeper commercial keyword and competitor analysis",
                        "Priority landing-page and service-page optimization",
                        "Content strategy and topical coverage improvements",
                        "Advanced technical SEO prioritisation",
                        "Ongoing website search-performance review",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-3 border-t border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      Website Optimization and Conversion Improvement
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/90">
                      {[
                        "Conversion-focused website review",
                        "Landing-page optimization",
                        "Service-page improvement",
                        "CTA placement and messaging improvements",
                        "Enquiry-form usability improvements",
                        "Mobile user-experience review",
                        "Navigation and conversion-path improvements",
                        "Analytics and conversion tracking review",
                        "Monthly CRO recommendations",
                        "Implementation of agreed minor website changes",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-3 border-t border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      AEO and GEO
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/90">
                      {[
                        "Everything in Search Visibility",
                        "Deeper question and answer content optimization",
                        "Entity and brand information improvements",
                        "AI visibility testing and review",
                        "Structured data improvements where appropriate",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-3 border-t border-white/[0.06]">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      Reporting
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/90">
                      {[
                        "Monthly search visibility report",
                        "Conversion-path observations",
                        "Website improvement log",
                        "Priority recommendations and next-month action plan",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B0D10]/90 border border-white/[0.1] text-xs text-[#A8B0BC] leading-relaxed">
                    <strong className="text-[#F8F8F5] font-semibold">Scope clarity: </strong>
                    Covers ongoing optimization and agreed minor updates based on agreed capacity—not unlimited website development. Major redesigns, new website builds, extensive custom development, large-scale content production, and advanced integrations are scoped and quoted separately.
                  </div>
                </div>
              </div>

              <Link
                href="/contact?service=seo&plan=growth-conversion"
                className="w-full min-h-[48px] px-5 py-3.5 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-[0_0_24px_rgba(212,245,66,0.28)]"
              >
                <span>Choose Growth &amp; Conversion</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>

            {/* PACKAGE 3: CUSTOM GROWTH SYSTEMS */}
            <article
              id="custom-growth-systems"
              className="rounded-3xl bg-[#14161A]/90 border border-white/[0.12] hover:border-white/[0.25] transition-colors p-7 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 pb-5 border-b border-white/[0.08]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A8B0BC] font-semibold">
                    PACKAGE 03
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
                    Custom Growth Systems
                  </h3>
                  <p className="text-xs font-mono uppercase tracking-wider text-[#D4F542]">
                    SEO + AI Visibility + Website + AI Automation
                  </p>
                  <div className="pt-3">
                    <span className="text-xl sm:text-2xl font-tight font-bold text-[#F8F8F5] leading-snug block">
                      Custom Budget — Let&apos;s Discuss Your Requirements
                    </span>
                  </div>
                  <p className="pt-2 text-sm text-[#F2F3EE]/80 font-sans leading-relaxed">
                    Every business has different requirements. Tell us what you&apos;re trying to build, improve or automate, and we&apos;ll create a solution around your objectives, systems and budget.
                  </p>
                </div>

                {/* Potential Services */}
                <div className="flex flex-col gap-5 text-xs sm:text-sm font-sans">
                  <div className="flex flex-col gap-2.5">
                    <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      Potential Capabilities &amp; Combinations
                    </h4>
                    <ul className="flex flex-col gap-2 text-[#F8F8F5]/85">
                      {[
                        "Everything from the Search Visibility package",
                        "Everything from the Growth & Conversion package",
                        "Custom website development",
                        "Advanced website optimization",
                        "AI agent development",
                        "AI-powered lead qualification",
                        "Automated lead capture and routing",
                        "CRM integrations",
                        "Email workflow automation",
                        "WhatsApp integrations where permitted",
                        "API and webhook integrations",
                        "Internal business process automation",
                        "Custom dashboards and reporting",
                        "Ongoing automation maintenance and support",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0B0D10]/90 border border-white/[0.1] text-xs text-[#A8B0BC] leading-relaxed">
                    <strong className="text-[#F8F8F5] font-semibold">Flexible scoping: </strong>
                    Include one or multiple service categories based on what your business needs. Pricing reflects project requirements, complexity, implementation effort, external service costs, and optional ongoing support.
                  </div>
                </div>
              </div>

              <Link
                href="/contact?service=custom&plan=custom-growth"
                className="w-full min-h-[48px] px-5 py-3.5 rounded-xl bg-white/[0.07] hover:bg-[#D4F542] text-[#F8F8F5] hover:text-[#0B0D10] border border-white/[0.15] hover:border-[#D4F542] font-mono font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
              >
                <span>Let&apos;s Discuss Your Requirements</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: PACKAGE COMPARISON TABLE
          ================================================================ */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              SIDE-BY-SIDE COMPARISON
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5]">
              Compare what is included across plans.
            </h2>
            <p className="text-sm text-[#A8B0BC] font-sans leading-relaxed">
              Work inside each monthly plan follows agreed scope and priority capacity rather than unlimited implementation. Full website builds and AI automations are scoped separately or combined inside Custom Growth Systems.
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.12] bg-[#14161A] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-white/[0.12] bg-[#0B0D10]/80">
                    <th scope="col" className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#A8B0BC] font-semibold">
                      Feature
                    </th>
                    <th scope="col" className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#F8F8F5] font-semibold">
                      Search Visibility <span className="block text-[11px] text-[#A8B0BC] font-normal mt-0.5">₹25,000 / month</span>
                    </th>
                    <th scope="col" className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#D4F542] font-semibold bg-[#D4F542]/[0.06]">
                      Growth &amp; Conversion <span className="block text-[11px] text-[#F8F8F5]/80 font-normal mt-0.5">₹35,000 / month</span>
                    </th>
                    <th scope="col" className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#F8F8F5] font-semibold">
                      Custom Growth Systems <span className="block text-[11px] text-[#A8B0BC] font-normal mt-0.5">Custom scope</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm font-sans">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                      <th scope="row" className="py-3.5 px-5 font-medium text-[#F8F8F5]">
                        {row.feature}
                      </th>
                      <td className="py-3.5 px-5 text-[#A8B0BC]">{row.searchVisibility}</td>
                      <td className="py-3.5 px-5 text-[#F8F8F5] font-medium bg-[#D4F542]/[0.03]">
                        {row.growthConversion}
                      </td>
                      <td className="py-3.5 px-5 text-[#A8B0BC]">{row.customGrowth}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: WHICH PACKAGE IS RIGHT FOR YOU?
          ================================================================ */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              CHOOSING THE RIGHT FIT
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5]">
              Which Package Is Right for You?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-[#14161A] border border-white/[0.1] p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                  ₹25,000 / MONTH
                </span>
                <h3 className="text-xl font-tight font-semibold text-[#F8F8F5]">
                  Choose Search Visibility if:
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm text-[#A8B0BC] font-sans">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Your website is already functional.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You want ongoing SEO improvements.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You want to improve your visibility across search engines and AI-powered discovery.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You need a structured monthly search strategy.</span>
                  </li>
                </ul>
              </div>
              <Link href="/services/seo" className="text-xs font-mono text-[#D4F542] hover:underline">
                Explore Search Growth Services →
              </Link>
            </div>

            <div className="rounded-3xl bg-[#14161A] border border-[#D4F542]/45 p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                  ₹35,000 / MONTH
                </span>
                <h3 className="text-xl font-tight font-semibold text-[#F8F8F5]">
                  Choose Growth &amp; Conversion if:
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm text-[#F8F8F5]/85 font-sans">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You want SEO and AI visibility improvements.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Your website needs continuous optimization.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You want to improve landing pages and enquiry journeys.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Your website is a significant source of business leads.</span>
                  </li>
                </ul>
              </div>
              <Link href="/case-studies" className="text-xs font-mono text-[#D4F542] hover:underline">
                Inspect Real Case Studies →
              </Link>
            </div>

            <div className="rounded-3xl bg-[#14161A] border border-white/[0.1] p-7 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                  CUSTOM SCOPED
                </span>
                <h3 className="text-xl font-tight font-semibold text-[#F8F8F5]">
                  Choose Custom Growth Systems if:
                </h3>
                <ul className="flex flex-col gap-2.5 text-sm text-[#A8B0BC] font-sans">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You need website development.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You want custom AI automation.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You need CRM or API integrations.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You have more complex business requirements.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>You need multiple services delivered together.</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                <Link href="/services/web-development" className="text-[#D4F542] hover:underline">
                  Website Development →
                </Link>
                <Link href="/services/ai-automations" className="text-[#F8F8F5]/80 hover:text-[#D4F542]">
                  AI Automation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: HOW WORKING WITH TECHNAVIA WORKS
          ================================================================ */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
                ENGAGEMENT PROCESS
              </span>
              <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5]">
                How Working With Technavia Works
              </h2>
              <p className="text-sm sm:text-base text-[#A8B0BC] font-sans leading-relaxed">
                Monthly Search Visibility and Growth &amp; Conversion engagements follow a structured continuous rhythm, while website builds and custom automation projects follow dedicated project timelines and milestone plans.
              </p>
            </div>
            <Link
              href="/process"
              className="text-xs font-mono text-[#D4F542] hover:underline uppercase tracking-wider shrink-0"
            >
              Read Full Process →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOW_WE_WORK_STEPS.map((st) => (
              <div
                key={st.num}
                className="rounded-2xl bg-[#14161A] border border-white/[0.08] p-6 flex flex-col gap-3"
              >
                <span className="font-mono text-xl font-bold text-[#D4F542]">{st.num}</span>
                <h3 className="text-base font-tight font-semibold text-[#F8F8F5] leading-snug">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A8B0BC] font-sans leading-relaxed">
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: FREQUENTLY ASKED QUESTIONS (14 FAQs)
          ================================================================ */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]">
        <div className="max-w-[960px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3 text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              PRICING &amp; SCOPE FAQS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#A8B0BC] font-sans">
              Clear answers on inclusions, project boundaries, expectations, and monthly scope.
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            {PRICING_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0 ? true : undefined}
                className="group rounded-2xl bg-[#14161A] border border-white/[0.08] px-6 py-5"
              >
                <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 cursor-pointer select-none">
                  <h3 className="text-base sm:text-lg font-tight font-medium text-[#F8F8F5] group-hover:text-[#D4F542] transition-colors">
                    {faq.question}
                  </h3>
                  <span className="w-7 h-7 rounded-full border border-white/[0.14] flex items-center justify-center shrink-0 text-[#A8B0BC] group-open:bg-[#D4F542] group-open:text-[#0B0D10] group-open:rotate-45 transition-all">
                    +
                  </span>
                </summary>
                <p className="pt-4 text-sm text-[#A8B0BC] leading-relaxed font-sans">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: FINAL CTA
          ================================================================ */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 bg-[#0E1014]">
        <div className="max-w-[1100px] mx-auto rounded-3xl bg-[#14161A] border-2 border-[#D4F542]/45 shadow-[0_0_50px_rgba(212,245,66,0.12)] p-8 sm:p-12 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>HONEST SCOPING &amp; NEXT STEPS</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
                Not Sure Which Plan Fits Your Business?
              </h2>
              <p className="text-sm sm:text-base text-[#A8B0BC] font-sans leading-relaxed">
                Tell us about your business, your website and what you want to improve. We&apos;ll help you identify the right combination of search, website and automation services.
              </p>
            </div>

            <Link
              href="/contact"
              className="min-h-[52px] px-8 py-4 rounded-full bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-mono font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shrink-0 transition-colors shadow-[0_0_24px_rgba(212,245,66,0.28)]"
            >
              <span>Talk to Technavia</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#A8B0BC]">
            <span className="text-white/50 uppercase">Explore further:</span>
            <Link href="/services/seo" className="hover:text-[#D4F542] transition-colors">
              SEO &amp; AI Search →
            </Link>
            <Link href="/services/web-development" className="hover:text-[#D4F542] transition-colors">
              Website Development →
            </Link>
            <Link href="/services/ai-automations" className="hover:text-[#D4F542] transition-colors">
              AI Automation →
            </Link>
            <Link href="/case-studies" className="hover:text-[#D4F542] transition-colors">
              Case Studies →
            </Link>
            <Link href="/about" className="hover:text-[#D4F542] transition-colors">
              About Technavia →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
