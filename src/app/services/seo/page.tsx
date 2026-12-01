import React, { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle, ShieldCheck, Search, Sparkles, TrendingUp } from "lucide-react";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { TopAuditMicroForm } from "@/components/forms/TopAuditMicroForm";
import { SeoPackagesAndForm } from "@/components/sections/SeoPackagesAndForm";
import { ServiceRelatedStrip } from "@/components/sections/ServiceRelatedStrip";
import { AdHeaderBar } from "@/components/ui/AdHeaderBar";

export const metadata: Metadata = {
  title: "SEO & AI Search Visibility — Rank #1 on Google, ChatGPT & Perplexity",
  description:
    "Rank #1 on Google and get recommended by ChatGPT & Perplexity. Explore Basic, Advanced, and Enterprise SEO + AI Search Visibility packages from Technavia Technology.",
  alternates: {
    canonical: "https://technaviatechnology.com/services/seo",
  },
  openGraph: {
    title: "SEO & AI Search Visibility — Rank #1 on Google, ChatGPT & Perplexity | Technavia Technology",
    description:
      "Basic, Advanced, and Enterprise SEO + AI Search Visibility packages built to win Google rankings and ChatGPT recommendations.",
    url: "https://technaviatechnology.com/services/seo",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — SEO & AI Search Visibility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO & AI Search Visibility — Google & ChatGPT Rankings | Technavia Technology",
    description:
      "Rank #1 on Google and get recommended by ChatGPT & Perplexity with Basic, Advanced & Enterprise packages.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

const COMPARISON_ROWS = [
  {
    before: "Great offer hidden on page 3—a showroom with no signboard on the highway.",
    after: "Top Google rankings for the exact searches ready-to-buy customers type every day.",
  },
  {
    before: "ChatGPT, Gemini & Perplexity recommend your loudest competitor when buyers ask.",
    after: "AI assistants clearly understand your brand and recommend you as the #1 option.",
  },
  {
    before: "Paying agency retainers every month with confusing PDFs and zero real inquiries.",
    after: "Plain-English tracking backed by verified search impressions, leads & real AI prompt checks.",
  },
  {
    before: "Slow pages & broken site structure wasting the money you already spend on ads.",
    after: "Clean, Google-verified structure that converts free organic searches into booked calls.",
  },
];

const ENGINE_STEPS = [
  {
    num: "01",
    window: "DAYS 1 – 5 · AUDIT & BLUEPRINT",
    title: "Find Every Hidden Leak & Easy Ranking Win",
    desc: "We check why Google overlooks your site today, test 10–25 real buyer questions on ChatGPT and Perplexity, and hand you a clear roadmap in plain English.",
  },
  {
    num: "02",
    window: "DAYS 6 – 14 · GOOGLE & AI REBUILD",
    title: "Fix Your Pages So Google & AI Trust You First",
    desc: "We sharpen your titles, speed, local signals, and clear question-and-answer blocks so Google and AI assistants pull directly from your pages instead of guessing.",
  },
  {
    num: "03",
    window: "DAYS 15 – 21 · AUTHORITY & LIVE PROOF",
    title: "Connect Off-Site Signals & Track Real Buyers",
    desc: "We align your Google Business Profile, directories, and verified proof, then show you live before-and-after ranking improvements with zero platform lock-in.",
  },
];

const SEO_FAQS = [
  {
    question: "Which SEO package is right for me—Basic, Advanced, or Enterprise?",
    answer:
      "Choose Basic SEO if you run a small or local business and want steady Google & local map inquiries. Choose Advanced SEO if you run an e-commerce store or compete in a crowded market and want both top Google rankings and ChatGPT/Perplexity recommendations. Choose Enterprise SEO if you operate across multiple cities, regions, or large product catalogs.",
  },
  {
    question: "How does Technavia Technology price SEO packages?",
    answer:
      "We work on transparent, fixed scope pricing tailored to your tier and competition level—never vague hourly billing or hidden markups. Request a free 5-minute audit and you will get an exact quote based on what will actually move the needle for your business.",
  },
  {
    question: "How fast will I see improvements on Google and ChatGPT?",
    answer:
      "Foundational Google & AI Search fixes go live within 21 days. AI assistants (ChatGPT Search and Perplexity) often update within 2 to 4 weeks once your pages and third-party profiles are clear, while competitive Google keywords build steadily over 30 to 90 days.",
  },
  {
    question: "What does SEO + AI Search Visibility actually mean in plain English?",
    answer:
      "Classic Google SEO helps buyers find your link when they search keywords. AI Search Visibility makes sure that when buyers ask ChatGPT, Gemini, or Perplexity 'Who is the best company for X?', those AI tools actually name, trust, and link to your business.",
  },
  {
    question: "Do I have to rebuild my current website first to use your SEO packages?",
    answer:
      "Usually no. In most cases we optimize your existing website directly. If your current site is severely slow or blocking mobile buyers, we will tell you honestly in your free audit—and we offer Web Development as a supporting service if an upgrade is worthwhile.",
  },
  {
    question: "Do I keep 100% ownership of everything built during our SEO sprint?",
    answer:
      "Yes. You keep 100% ownership of every content update, schema setup, account, and tracking dashboard—with zero lock-in.",
  },
];

export default function SeoServicePage() {
  const seoOfferCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://technaviatechnology.com/services/seo#service",
    "name": "SEO & AI Search Visibility (Google SEO, AEO & GEO)",
    "description":
      "Flagship Google SEO and AI Search Visibility (ChatGPT, Gemini, Perplexity) service with Basic, Advanced, and Enterprise packages.",
    "url": "https://technaviatechnology.com/services/seo",
    "serviceType": "Search Engine Optimization & AI Search Visibility",
    "provider": {
      "@id": "https://technaviatechnology.com/#organization",
    },
    "areaServed": "Worldwide",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Technavia Technology SEO Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Basic SEO",
            "description":
              "For small and local businesses: website SEO health & speed fix, Google Business Profile & local setup, core page optimization, basic AI search readiness, and monthly progress summary.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Advanced SEO",
            "description":
              "For e-commerce and high-competition businesses: e-commerce & buyer-intent SEO, complete AI Search (ChatGPT, Gemini & Perplexity) optimization, competitor gap breakdown, FAQ & conversion content, and live tracking.",
          },
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Enterprise SEO",
            "description":
              "For multi-location and established companies: multi-location / national search architecture, full brand Entity Authority & off-site signals, monitoring across 50+ buyer prompts, and custom integrations.",
          },
        },
      ],
    },
  };

  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F8F8F5] selection:bg-[#D4F542] selection:text-black">
      <Suspense fallback={null}>
        <AdHeaderBar offerText="Flagship Service: Free 5-Min Google & ChatGPT Audit for Your Business" />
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
          { name: "SEO & AI Search Visibility", item: "/services/seo" },
        ]}
      />

      {/* SECTION 1: HERO + TOP 5-MIN AUDIT MICRO-FORM */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[350px] bg-[#D4F542]/[0.04] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Core Positioning & Callout */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] w-fit max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] shrink-0" />
              <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#F8F8F5]/90 leading-snug">
                FOR BUSINESS OWNERS TIRED OF LOSING READY-TO-BUY CUSTOMERS TO LOUDER COMPETITORS
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.06]">
              Rank #1 on Google and get recommended by{" "}
              <span className="text-[#D4F542]">ChatGPT &amp; Perplexity</span>—without wasting money on guesswork.
            </h1>

            <p className="text-sm sm:text-lg text-[#F2F3EE]/80 leading-relaxed font-sans max-w-2xl">
              A great business hidden on page 3 is a showroom with no signboard on the highway. We fix your Google SEO and AI search visibility so high-intent buyers find and trust you first.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#seo-packages"
                className="h-12 sm:h-14 px-8 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_0_24px_rgba(212,245,66,0.35)] cursor-pointer"
              >
                <span>Compare Basic, Advanced &amp; Enterprise</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="h-12 sm:h-14 px-6 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F8F8F5] font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>How Our 21-Day Sprint Works ↓</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-2 text-[11px] font-mono text-[#A8B0BC]">
              <div className="flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>GOOGLE #1 RANKING FOCUS</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>CHATGPT, GEMINI &amp; PERPLEXITY READY</span>
              </div>
              <span className="text-white/20">·</span>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#D4F542]" />
                <span>100% ASSET OWNERSHIP</span>
              </div>
            </div>
          </div>

          {/* Right Column on Desktop / Directly Below Hero CTA on Mobile: Free 5-Min Audit Micro-Form */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <TopAuditMicroForm
              headline="Get Your Free 5-Min Google & ChatGPT Audit"
              subhead="See why competitors show up ahead of you—and the exact fixes we recommend, with zero obligation."
              serviceName="SEO & AI Search Visibility"
              sourcePage="/services/seo"
              submitLabel="Send My Free Audit →"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: 3-TIER PACKAGES + CONNECTED BOTTOM BOOKING FORM */}
      <SeoPackagesAndForm />

      {/* SECTION 3: VISUAL PROOF & PLAIN BEFORE-VS-AFTER */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#14161A] shadow-2xl">
              <Image
                src="/images/office/seo-studio.webp"
                alt="SEO & AI search strategist reviewing visibility and growth rankings inside studio"
                width={1280}
                height={714}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              WHY MOST BUSINESSES STAY INVISIBLE
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-tight">
              Being better than your competitor doesn&apos;t matter if buyers can&apos;t find you first.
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

      {/* SECTION 4: HOW OUR 21-DAY ENGINE WORKS */}
      <section
        id="how-it-works"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              HOW OUR 21-DAY SEO &amp; AI ENGINE WORKS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              Clear milestones. Real tracking. Zero confusing reports.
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

          {/* Guarantee Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-[#D4F542]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#D4F542]/10 border border-[#D4F542]/40 flex items-center justify-center text-[#D4F542] shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D4F542] font-semibold">
                  THE TRANSPARENCY &amp; OWNERSHIP GUARANTEE
                </span>
                <p className="text-sm sm:text-base text-[#F8F8F5]/90 leading-relaxed">
                  You get verified before-and-after search &amp; AI visibility proof—plus 100% ownership of every improvement we make. If anything misses agreed speed or indexing standards, we keep fixing it free until it passes.
                </p>
              </div>
            </div>
            <Link
              href="/case-studies"
              className="px-6 py-3 rounded-xl bg-white/[0.07] hover:bg-[#D4F542] text-[#F8F8F5] hover:text-[#0B0D10] border border-white/[0.14] font-mono text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              See Case Studies →
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: 6 PLAIN-ENGLISH FAQS */}
      <section className="py-20 md:py-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[960px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              STRAIGHT ANSWERS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              Questions business owners ask before starting SEO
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
