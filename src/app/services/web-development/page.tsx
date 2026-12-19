import React, { Suspense } from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, XCircle, ShieldCheck, ExternalLink, Sparkles } from "lucide-react";
import { ServiceJsonLd, FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { TopAuditMicroForm } from "@/components/forms/TopAuditMicroForm";
import { ServiceBookingForm } from "@/components/forms/ServiceBookingForm";
import { ServiceRelatedStrip } from "@/components/sections/ServiceRelatedStrip";
import { AdHeaderBar } from "@/components/ui/AdHeaderBar";

export const metadata: Metadata = {
  title: {
    absolute: "Website Development & UX Optimization | Technavia",
  },
  description:
    "Fast, mobile-usable websites and storefronts built by Technavia to clarify your value, support technical SEO, and drive qualified enquiries.",
  alternates: {
    canonical: "https://technaviatechnology.com/services/web-development",
  },
  openGraph: {
    title: "Website Development & Optimization | Technavia Technology",
    description:
      "Separately scoped business websites and online stores engineered for clarity, mobile speed, technical SEO health, and higher visitor enquiries.",
    url: "https://technaviatechnology.com/services/web-development",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Website Development & Optimization",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development & Optimization | Technavia Technology",
    description:
      "Separately scoped business websites and online stores built for usability, speed, search readiness, and enquiries.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

const BEFORE_AFTER = [
  {
    before: "Slow pages and heavy plugins create friction—making mobile visitors leave before reading what you offer.",
    after: "Clean, lightweight code tuned for desktop and mobile responsiveness so more traffic engages with your pages.",
  },
  {
    before: "Vague headlines and cluttered navigation leave visitors unsure why they should trust or contact you.",
    after: "Structured, buyer-focused layouts and plain-English copy that guide prospects smoothly toward an enquiry.",
  },
  {
    before: "Hard-to-manage templates and rigid vendor lock-in slow down future SEO and content improvements.",
    after: "Search-friendly technical structure and full ownership of your website domain, code, and content.",
  },
];

const WHO_FOR = [
  {
    tag: "SERVICE & B2B COMPANIES",
    title: "Businesses Outgrowing Outdated Sites",
    desc: "Your company delivers strong work offline, but an unclear or dated website hurts credibility when prospects look you up.",
  },
  {
    tag: "E-COMMERCE & D2C BRANDS",
    title: "Stores Losing Mobile Shoppers to Friction",
    desc: "When paid campaigns or organic search send visitors to slow product pages, fixing UX and speed directly supports conversion.",
  },
  {
    tag: "SUPPORTING SEARCH GROWTH",
    title: "Teams Preparing for Long-Term SEO",
    desc: "Scoping a clean website build or technical rebuild separately gives ongoing SEO, AEO, and GEO efforts a stronger foundation.",
  },
];

const LIVE_BUILDS: {
  id: string;
  slug?: string;
  client: string;
  category: string;
  metric: string;
  summary: string;
  previewImg: string;
  liveUrl: string;
}[] = [
  {
    id: "seravolve",
    slug: "seravolve",
    client: "Seravolve",
    category: "D2C SKINCARE · SHOPIFY BUILD",
    metric: "184 ms TTFB · 1.96 s FCP · 3-Step Quiz",
    summary: "Built from zero into a live D2C skincare store with interactive 3-step skin chemistry matching and guided routines.",
    previewImg: "/images/results/seravolve.webp",
    liveUrl: "https://seravolve.com/",
  },
  {
    id: "tg-media",
    slug: "tg-media",
    client: "TGmedia",
    category: "MARKETING AGENCY · NEXT.JS MIRROR",
    metric: "30 ms Edge TTFB · 2.94 s Load · 0 Errors",
    summary: "Built from zero as a Next.js agency flagship with creator showcases and streamlined intake (client-authorized hosted mirror).",
    previewImg: "/images/results/tg_media.webp",
    liveUrl: "https://marketing-agency-neon.vercel.app/",
  },
  {
    id: "cosmo-solor",
    slug: "cosmo-solor",
    client: "CosmoSolar",
    category: "RENEWABLE ENERGY · NEXT.JS MIRROR",
    metric: "30 ms Edge TTFB · 2.48 s Load · 26 Requests",
    summary: "July 2026 clean-energy platform built in Next.js with structured solar solution hubs (client-authorized hosted mirror).",
    previewImg: "/images/results/cosmo_solor.webp",
    liveUrl: "https://concept-cosmoenergy.vercel.app/",
  },
  {
    id: "express-glow-car-wash",
    client: "Express Glow Car Wash",
    category: "CAR CARE (UAE) · WEBSITE BUILD",
    metric: "160 ms TTFB · 660 ms Load · 21 Requests",
    summary: "Eco-friendly car wash and valet service website in the UAE with clear service sections, before/after showcase, and contact intake.",
    previewImg: "/images/results/express_glow_car_wash.webp",
    liveUrl: "https://glow-car-wash.vercel.app/",
  },
];

const WEB_FAQS = [
  {
    question: "How does Website Development work alongside Search Growth?",
    answer:
      "Search Growth Partnerships are recurring monthly SEO, AEO, and GEO engagements, while full websites, redesigns, and store builds are scoped separately as project engagements. That keeps pricing fair and lets you add web development only when your site actually needs rebuilding.",
  },
  {
    question: "Will I lose my existing Google traffic during a redesign?",
    answer:
      "We take careful precautions to protect search equity: mapping live URLs before launch, maintaining strong on-page structure, setting up permanent 301 redirects where paths change, and keeping clean crawlable markup.",
  },
  {
    question: "Do I have to write all the copy or handle design myself?",
    answer:
      "No. After our discovery conversation, we help structure your messaging in plain language so visitors immediately understand what you offer, who you help, and how to get in touch.",
  },
  {
    question: "Can I update text, pricing, or content on my own later?",
    answer:
      "Yes. We hand over clear documentation and walkthrough guidance so your team can update core pages, articles, or listings without relying on developer help for simple changes.",
  },
  {
    question: "Do I retain full ownership of my website?",
    answer:
      "Yes. Once agreed project milestones are completed and paid, you own your domain, website codebase, and content outright—with zero proprietary agency lock-in.",
  },
];

export default function WebDevelopmentPage() {
  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F8F8F5] selection:bg-[#D4F542] selection:text-black">
      <Suspense fallback={null}>
        <AdHeaderBar offerText="Project-Scoped Service: Fast, conversion-focused websites built to support search growth." />
      </Suspense>

      <ServiceJsonLd
        name="Website Development & Optimization"
        description="Separately scoped business and e-commerce websites engineered for speed, mobile usability, search crawlability, and clear buyer conversion."
        serviceType="Website Development & Conversion Optimization"
        url="https://technaviatechnology.com/services/web-development"
      />
      <FaqJsonLd
        faqs={WEB_FAQS}
        pageUrl="https://technaviatechnology.com/services/web-development"
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
          { name: "Website Development", item: "/services/web-development" },
        ]}
      />

      {/* SECTION 1: HERO + TOP ENQUIRY FORM */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[350px] bg-[#D4F542]/[0.04] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] w-fit max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] shrink-0" />
              <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#F8F8F5]/90 leading-snug">
                PROJECT-SCOPED CAPABILITY · WEBSITES BUILT FOR CLARITY, SPEED &amp; SEARCH
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.06]">
              Fast, clear websites built to turn visits into{" "}
              <span className="text-[#D4F542]">trusted enquiries</span>.
            </h1>

            <p className="text-sm sm:text-lg text-[#F2F3EE]/80 leading-relaxed font-sans max-w-2xl">
              Your search visibility only pays off when your website earns trust and guides buyers to take action. We scope Website Development and Optimization separately from monthly SEO so your business gets the exact technical and UX improvements it needs.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#service-book"
                className="h-12 sm:h-14 px-8 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_0_24px_rgba(212,245,66,0.35)] cursor-pointer"
              >
                <span>Discuss Your Growth Goals</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#live-builds"
                className="h-12 sm:h-14 px-6 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F8F8F5] font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>View Our Work ↓</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <TopAuditMicroForm
              headline="Discuss Your Website Goals"
              subhead="Share your website URL and priorities. We'll review usability, messaging clarity, and technical readiness."
              serviceName="Website Development & Optimization"
              sourcePage="/services/web-development"
              submitLabel="Discuss Your Growth Goals →"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: BEFORE VS AFTER + VISUAL */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              WHY EXPERIENCE &amp; CLARITY MATTER
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-tight">
              Search traffic and campaigns work harder when your landing page makes sense right away.
            </h2>

            <div className="flex flex-col gap-4">
              {BEFORE_AFTER.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#14161A]/90 border border-white/[0.08]"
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

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#14161A] shadow-2xl">
              <Image
                src="/images/case-studies/insights_4.webp"
                alt="Web developer working on responsive site structure and performance optimization"
                width={1280}
                height={720}
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHO THIS IS FOR */}
      <section className="py-20 md:py-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              BUILT FOR CLARITY &amp; CONVERSION
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              When a separate website project makes the biggest difference
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHO_FOR.map((item) => (
              <div
                key={item.tag}
                className="rounded-3xl bg-[#14161A] border border-white/[0.1] p-7 flex flex-col gap-3"
              >
                <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#D4F542] font-semibold">
                  {item.tag}
                </span>
                <h3 className="text-xl font-tight font-semibold text-[#F8F8F5]">{item.title}</h3>
                <p className="text-sm text-[#A8B0BC] font-sans leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: REAL LIVE BUILDS */}
      <section
        id="live-builds"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
                REAL LIVE BUILDS
              </span>
              <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
                Inspect real websites built for speed and sales
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-xs font-mono text-[#D4F542] hover:underline uppercase tracking-wider shrink-0"
            >
              View Full Portfolio →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LIVE_BUILDS.map((site) => (
              <div
                key={site.id}
                className="rounded-3xl bg-[#14161A] border border-white/[0.1] overflow-hidden flex flex-col justify-between group hover:border-[#D4F542]/45 transition-all"
              >
                <div className="flex flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08]">
                    <Image
                      src={site.previewImg}
                      alt={`${site.client} live website preview`}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      {site.category}
                    </span>
                    <h3 className="text-2xl font-tight font-semibold text-[#F8F8F5]">{site.client}</h3>
                    <div className="text-xs font-mono text-[#F8F8F5]/90 bg-white/[0.05] px-3 py-1.5 rounded-lg w-fit border border-white/[0.08]">
                      {site.metric}
                    </div>
                    <p className="text-sm text-[#A8B0BC] font-sans leading-relaxed">{site.summary}</p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
                  {site.slug ? (
                    <Link
                      href={`/results/${site.slug}`}
                      className="text-[#D4F542] hover:underline font-semibold"
                    >
                      Read Case Study →
                    </Link>
                  ) : (
                    <span className="text-[#A8B0BC]">Website Build</span>
                  )}
                  <a
                    href={site.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F8F8F5]/80 hover:text-[#D4F542] inline-flex items-center gap-1"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Performance & Ownership Banner */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-[#D4F542]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#D4F542]/10 border border-[#D4F542]/40 flex items-center justify-center text-[#D4F542] shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D4F542] font-semibold">
                  TECHNICAL QUALITY &amp; ASSET OWNERSHIP
                </span>
                <p className="text-sm sm:text-base text-[#F8F8F5]/90 leading-relaxed">
                  Every project prioritizes clean responsive layouts, strong lab &amp; Core Web Vitals foundations, search-friendly markup, and 100% client ownership of domain, website code, and content.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: PLAIN-ENGLISH FAQS */}
      <section className="py-20 md:py-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]">
        <div className="max-w-[960px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-2 text-center">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              STRAIGHT ANSWERS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              Website questions, answered in plain English
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {WEB_FAQS.map((faq, idx) => (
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
                <p className="pt-4 text-sm text-[#A8B0BC] leading-relaxed font-sans">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: BOTTOM PERSONALIZED FORM + SEO CROSS-LINK */}
      <section
        id="service-book"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 bg-[#0B0D10] border-b border-white/[0.08]"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-8">
          <ServiceBookingForm serviceType="web-development" />

          <div className="max-w-2xl mx-auto w-full rounded-2xl bg-[#14161A]/80 border border-[#D4F542]/30 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F8F8F5]">
              <Sparkles className="w-4 h-4 text-[#D4F542] shrink-0" aria-hidden="true" />
              <span>Looking for Growth &amp; Conversion optimization (₹35,000/mo) or a custom website quote?</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs shrink-0">
              <Link href="/pricing" className="text-[#D4F542] hover:underline font-semibold">
                View Pricing →
              </Link>
              <Link href="/blogs/ecommerce-seo-guide" className="text-white/80 hover:text-[#D4F542]">
                Ecommerce SEO →
              </Link>
              <Link href="/blogs/shopify-seo-guide" className="text-white/80 hover:text-[#D4F542]">
                Shopify SEO →
              </Link>
              <Link href="/services/seo" className="text-white/80 hover:text-[#D4F542]">
                Search Growth →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceRelatedStrip serviceType="web-development" />
    </div>
  );
}
