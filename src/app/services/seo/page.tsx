import React, { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle, ShieldCheck, Search, Sparkles, TrendingUp } from "lucide-react";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { TopAuditMicroForm } from "@/components/forms/TopAuditMicroForm";
import { SeoPackagesAndForm } from "@/components/sections/SeoPackagesAndForm";
import { SeoBeforeAfterProof } from "@/components/sections/SeoBeforeAfterProof";
import { ServiceRelatedStrip } from "@/components/sections/ServiceRelatedStrip";
import { AdHeaderBar } from "@/components/ui/AdHeaderBar";

export const metadata: Metadata = {
  title: {
    absolute: "Professional SEO & AI Visibility Services | Technavia",
  },
  description:
    "Professional SEO, AEO & GEO agency services helping websites rank on Google, clarify entities, and improve AI search visibility.",
  alternates: {
    canonical: "https://technaviatechnology.com/services/seo",
  },
  openGraph: {
    title: "Search Growth Partnership — Monthly SEO, AEO & GEO | Technavia Technology",
    description:
      "Recurring monthly SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) scoped cleanly around your business and competition.",
    url: "https://technaviatechnology.com/services/seo",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Monthly Search Growth Partnership",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Search Growth Partnership — Monthly SEO, AEO & GEO | Technavia Technology",
    description:
      "Monthly SEO, AEO & GEO partnership designed to earn search visibility, build AI answer clarity, and drive qualified enquiries.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

const COMPARISON_ROWS = [
  {
    before: "Strong capabilities hidden deep in Google search while active buyers choose visible alternatives.",
    after: "Structured technical & on-page SEO aligning key service or category pages with real commercial intent.",
  },
  {
    before: "ChatGPT, Gemini, and Perplexity lack clear facts about your business or cite clearer competitors.",
    after: "Answer-first AEO content, structured data, and consistent brand profiles helping AI assistants understand your offer accurately.",
  },
  {
    before: "Rigid cookie-cutter retainers and vague reports full of vanity numbers.",
    after: "Custom monthly strategy shaped around your market, supported by analytics, enquiry review, and consistent AI prompt benchmarking.",
  },
  {
    before: "Technical crawl errors, weak internal links, or thin pages limiting organic growth.",
    after: "Clean site hierarchy, helpful content improvements, ethical backlinks, and sustained search equity.",
  },
];

const ENGINE_STEPS = [
  {
    num: "01",
    window: "FOUNDATION · DISCOVERY & GAPS",
    title: "Technical, Intent & Competitor Audit",
    desc: "We inspect your website crawlability, keyword & search intent, competitor gaps, and run a baseline check across a consistent set of AI prompts.",
  },
  {
    num: "02",
    window: "EXECUTION · SEO, AEO & GEO",
    title: "Improve Structure, Content & Clarity",
    desc: "We execute technical SEO fixes, sharpen on-page content, strengthen internal linking, structure AEO FAQs, align GEO entity signals, and apply appropriate schema.",
  },
  {
    num: "03",
    window: "MONTHLY · AUTHORITY & REVIEW",
    title: "Build Ethical Authority & Refine",
    desc: "Each month we pursue relevant ethical backlinks, monitor search performance, conversion analytics, and consistent AI prompt visibility, and refine priorities with you.",
  },
];

const SEO_FAQS = [
  {
    question: "What is included in Technavia's Search Growth Partnership?",
    answer:
      "It combines traditional SEO, technical SEO, keyword and search-intent research, competitor gap analysis, on-page optimization, content strategy and improvements, internal linking, ethical backlink acquisition, AEO question optimization, GEO entity work, appropriate structured data, consistent AI prompt-set testing, conversion analytics review, and monthly reporting.",
  },
  {
    question: "How is scope and pricing decided without fixed tiers?",
    answer:
      "Monthly scope depends on your business model, market competition, current website condition, target geographies, and priorities. Rather than forcing every company into a fixed checklist, we evaluate your actual starting point before proposing a realistic monthly engagement.",
  },
  {
    question: "Can you guarantee top Google rankings or ChatGPT recommendations?",
    answer:
      "No reputable SEO or GEO partner can truthfully guarantee specific positions or permanent AI recommendations—search rankings depend on competition and evolving algorithms, and AI responses vary by platform, user, location, context, and time. We focus on technical clarity, useful authority, and honest measurement.",
  },
  {
    question: "What is the difference between SEO, AEO, and GEO?",
    answer:
      "SEO focuses on helping Google crawl and rank your pages for relevant searches. AEO focuses on structuring direct, clear answers to customer questions. GEO focuses on entity consistency, trustworthy citations, and checking how AI assistants describe or reference your business over time.",
  },
  {
    question: "Do I have to rebuild my entire website to start Search Growth?",
    answer:
      "Usually no. In most cases we work directly on improving your existing website. If serious technical, UX, or structural limits hold your site back, we can scope Website Development separately as a dedicated project rather than bundling unwanted rebuilds.",
  },
  {
    question: "Do we keep ownership of content and technical improvements made on our site?",
    answer:
      "Yes. All content updates, page structures, schema markup, and improvements published on your domain belong to your business.",
  },
  {
    question: "What does Technavia's SEO and AI visibility audit cover?",
    answer:
      "Our baseline audit inspects indexation hygiene, robots.txt and AI crawler permissions, heading and metadata pixel limits, Schema.org entity graphs, search-intent gaps on core service pages, off-site entity consistency, and a repeatable benchmark across buyer prompts in ChatGPT, Gemini, and Perplexity.",
  },
  {
    question: "Why work with an integrated SEO and AI visibility agency instead of separate vendors?",
    answer:
      "Google AI Overviews and standalone AI search engines rely heavily on crawlable site architecture, topical depth, and entity consistency that overlap directly with traditional technical SEO. Running them inside one monthly Search Growth Partnership prevents duplicated content work and conflicting site changes.",
  },
];

export default function SeoServicePage() {
  const seoOfferCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://technaviatechnology.com/services/seo#service",
    "name": "Search Growth Partnership (SEO, AEO & GEO)",
    "description":
      "Flagship recurring monthly Search Growth Partnership combining traditional SEO, technical SEO, AEO, GEO, ethical authority building, and search reporting tailored to each client.",
    "url": "https://technaviatechnology.com/services/seo",
    "serviceType": "Search Engine Optimization, Answer Engine Optimization & Generative Engine Optimization",
    "provider": {
      "@id": "https://technaviatechnology.com/#organization",
    },
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Search Growth Partnership Capabilities",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Traditional & Technical SEO",
            "description":
              "Technical SEO health, keyword & search-intent research, competitor gap analysis, on-page optimization, internal linking, and ethical backlink acquisition.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Answer Engine Optimization (AEO)",
            "description":
              "Question-focused service content, plain-English answer blocks, and structured headings aligned with real customer research queries.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Generative Engine Optimization (GEO)",
            "description":
              "Brand & entity consistency, appropriate Schema.org structured data, off-site clarity, and periodic AI visibility benchmarking using a consistent prompt set.",
          },
        },
      ],
    },
  };

  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F8F8F5] selection:bg-[#D4F542] selection:text-black">
      <Suspense fallback={null}>
        <AdHeaderBar offerText="Flagship Offer: Recurring Monthly Search Growth Partnership (SEO, AEO & GEO)" />
      </Suspense>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seoOfferCatalogSchema) }}
      />
      <FaqJsonLd faqs={SEO_FAQS} pageUrl="https://technaviatechnology.com/services/seo" />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
          { name: "Search Growth Partnership", item: "/services/seo" },
        ]}
      />

      {/* SECTION 1: HERO + TOP ENQUIRY MICRO-FORM */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[350px] bg-[#D4F542]/[0.04] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Positioning & Callout */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] w-fit max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] shrink-0" />
              <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#F8F8F5]/90 leading-snug">
                FLAGSHIP MONTHLY PARTNERSHIP · SEO, AEO &amp; GEO
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.06]">
              Get found in search. Earn trust in{" "}
              <span className="text-[#D4F542]">AI answers</span>—built on fundamentals that last.
            </h1>

            <p className="text-sm sm:text-lg text-[#F2F3EE]/80 leading-relaxed font-sans max-w-2xl">
              As a focused SEO and AI visibility agency, Technavia delivers professional SEO &amp; AI visibility services that strengthen Google organic performance and SEO and AI engine visibility for websites across ChatGPT, Gemini, and Perplexity. Compare{" "}
              <Link href="/pricing" className="text-[#D4F542] underline decoration-[#D4F542]/45 underline-offset-4 hover:text-white transition-colors">
                monthly plans starting at ₹25,000/month
              </Link>{" "}
              or explore our{" "}
              <Link href="/tools" className="text-[#D4F542] underline decoration-[#D4F542]/45 underline-offset-4 hover:text-white transition-colors">
                audit &amp; telemetry stack
              </Link>
              .
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#seo-packages"
                className="h-12 sm:h-14 px-8 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_0_24px_rgba(212,245,66,0.35)] cursor-pointer"
              >
                <span>See What Monthly Search Growth Includes</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="h-12 sm:h-14 px-6 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F8F8F5] font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>How Our Partnership Works ↓</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-2 text-[11px] font-mono text-[#A8B0BC]">
              <div className="flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>GOOGLE SEO &amp; TECHNICAL HEALTH</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>AEO &amp; GEO ANSWER CLARITY</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>CUSTOM MONTHLY SCOPE</span>
              </div>
            </div>
          </div>

          {/* Right Column: Top Enquiry Micro-Form */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <TopAuditMicroForm
              headline="Discuss Your Search Growth Priorities"
              subhead="Share your business details and optional website URL. We'll review your search presence and respond directly."
              serviceName="Search Growth Partnership (SEO, AEO & GEO)"
              sourcePage="/services/seo"
              submitLabel="Discuss Your Growth Goals →"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: SEARCH GROWTH SCOPE PILLARS + CONNECTED BRIEF FORM */}
      <SeoPackagesAndForm />

      {/* SECTION 3: VISUAL & PLAIN BEFORE-VS-AFTER */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#14161A] shadow-2xl">
              <Image
                src="/images/office/seo-studio.webp"
                alt="Search growth strategist reviewing search visibility and entity clarity inside Technavia studio"
                width={1280}
                height={714}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              WHY SEARCH VISIBILITY STALLS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-tight">
              Great products and services still need search clarity to win online trust.
            </h2>

            <div className="grid grid-cols-1 gap-4 pt-2">
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#14161A]/85 border border-white/[0.08]"
                >
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#A8B0BC]">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.before}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F8F5]">
                    <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3.5: VERIFIED BEFORE/AFTER SEO PROOF (JUNE – OCT 2026) */}
      <SeoBeforeAfterProof bgClass="bg-[#0B0D10]" />

      {/* SECTION 4: HOW THE PARTNERSHIP WORKS */}
      <section
        id="how-it-works"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              HOW OUR SEARCH GROWTH PARTNERSHIP WORKS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              Structured monthly execution. Honest reporting. Built around your business.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGINE_STEPS.map((st) => (
              <div
                key={st.num}
                className="rounded-3xl bg-[#14161A] border border-white/[0.1] p-7 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <span className="font-mono text-2xl font-bold text-[#D4F542]">{st.num}</span>
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#A8B0BC]">
                    {st.window}
                  </span>
                </div>
                <h3 className="text-xl font-tight font-semibold text-[#F8F8F5] leading-snug">
                  {st.title}
                </h3>
                <p className="text-sm text-[#A8B0BC] font-sans leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* Clarity & Realism Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-[#D4F542]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#D4F542]/10 border border-[#D4F542]/40 flex items-center justify-center text-[#D4F542] shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D4F542] font-semibold">
                  REALISTIC EXPECTATIONS &amp; CLEAR OWNERSHIP
                </span>
                <p className="text-sm sm:text-base text-[#F8F8F5]/90 leading-relaxed">
                  No reputable agency controls Google algorithms or AI model outputs—answers vary by platform, user, location, context, and time. We focus on technical clarity, ethical authority, consistent prompt-set testing, and transparent reporting across every change we deliver.
                </p>
              </div>
            </div>
            <Link
              href="/case-studies"
              className="px-6 py-3 rounded-xl bg-white/[0.07] hover:bg-[#D4F542] text-[#F8F8F5] hover:text-[#0B0D10] border border-white/[0.14] font-mono text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              View Our Work →
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs font-mono text-[#A8B0BC]">
            <span>Looking for plain-English methodology or pricing?</span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/pricing" className="text-[#D4F542] hover:underline">
                Compare Monthly Pricing →
              </Link>
              <Link href="/blogs/how-to-do-seo" className="hover:text-[#D4F542] transition-colors">
                How to Do SEO Guide →
              </Link>
              <Link href="/blogs/how-to-increase-website-traffic" className="hover:text-[#D4F542] transition-colors">
                Increase Website Traffic →
              </Link>
              <Link href="/blogs/how-to-do-off-page-seo" className="hover:text-[#D4F542] transition-colors">
                Off-Page SEO Playbook →
              </Link>
              <Link href="/blogs/google-business-profile-seo-guide" className="hover:text-[#D4F542] transition-colors">
                Google Business Profile SEO →
              </Link>
              <Link href="/blogs/brand-tracking-chatgpt-perplexity-gemini" className="hover:text-[#D4F542] transition-colors">
                AI Brand Tracking Guide →
              </Link>
              <Link href="/faq" className="hover:text-[#D4F542] transition-colors">
                Browse 63 FAQs →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: PLAIN-ENGLISH FAQS */}
      <section className="py-20 md:py-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[960px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              STRAIGHT ANSWERS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              Questions business owners ask before starting SEO, AEO &amp; GEO
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {SEO_FAQS.map((faq, idx) => (
              <details
                key={idx}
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

      <ServiceRelatedStrip serviceType="seo" />
    </div>
  );
}
