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
  title: "Fast, Conversion-Focused Websites Built to Rank",
  description:
    "Supporting Web Development service for e-commerce and business owners: fast, mobile-first websites engineered to convert paid ad clicks and pair cleanly with SEO packages.",
  alternates: {
    canonical: "https://technaviatechnology.com/services/web-development",
  },
  openGraph: {
    title: "Fast, Conversion-Focused Websites Built to Rank | Technavia Technology",
    description:
      "A fast, modern website built to turn ad clicks and Google visitors into paying customers in 21 days—100% yours to own.",
    url: "https://technaviatechnology.com/services/web-development",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Fast Conversion Web Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fast, Conversion-Focused Websites Built to Rank | Technavia Technology",
    description:
      "Fast, conversion-focused websites and e-commerce builds delivered in 21 days with 100% ownership.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

const BEFORE_AFTER = [
  {
    before: "Slow pages waste ad spend—over half of mobile visitors leave if a site stalls past 3 seconds.",
    after: "Opens almost instantly on every phone so more paid ad clicks and Google visits turn into sales.",
  },
  {
    before: "Cluttered layouts make visitors wonder what you sell and leave without buying or inquiring.",
    after: "Clear, persuasion-led layout and copy that explains why buyers should trust you in 5 seconds.",
  },
  {
    before: "Tied to slow templates and agencies charging recurring fees just to keep your own site online.",
    after: "100% ownership of your site, domain, and content—built ready to dominate Google & ChatGPT SEO.",
  },
];

const WHO_FOR = [
  {
    tag: "E-COMMERCE & D2C BRANDS",
    title: "E-Commerce Owners Losing Cart Checkouts",
    desc: "Running Meta or Google Ads to a heavy store template that drags on mobile and leaks buyers before checkout.",
  },
  {
    tag: "SERVICE & B2B BUSINESSES",
    title: "Growing Companies Outgrowing Outdated Sites",
    desc: "Your offline reputation is strong, but your outdated website undersells your credibility to serious buyers.",
  },
  {
    tag: "PAIRING WITH SEO PACKAGES",
    title: "Founders Ready to Rank #1",
    desc: "Starting our Basic, Advanced, or Enterprise SEO package and wanting a clean, ultra-fast site built to win top rankings.",
  },
];

const LIVE_BUILDS = [
  {
    slug: "seravolve",
    client: "Seravolve",
    category: "D2C SKINCARE E-COMMERCE",
    metric: "+64% Quiz-to-Checkout Conversion",
    summary: "Interactive 3-step skincare quiz and routine builder loading in under 1 second on mobile.",
    previewImg: "/images/results/seravolve.webp",
    liveUrl: "https://seravolve.com/",
  },
  {
    slug: "tg-media",
    client: "TG media",
    category: "B2B GROWTH AGENCY",
    metric: "+310% Pipeline Engagement",
    summary: "Interactive showcase with instant lead capture connecting prospects to calendar booking in 42 seconds.",
    previewImg: "/images/results/tg_media.webp",
    liveUrl: "https://marketing-agency-neon.vercel.app/",
  },
  {
    slug: "cosmo-solor",
    client: "COSMO SOLOR",
    category: "RENEWABLE ENERGY",
    metric: "185% Commercial Inquiry Surge",
    summary: "Clean conversion platform engineered to rank on page 1 and capture commercial solar leads.",
    previewImg: "/images/results/cosmo_solor.webp",
    liveUrl: "https://concept-cosmoenergy.vercel.app/",
  },
];

const WEB_FAQS = [
  {
    question: "How long does it take to launch a new website?",
    answer:
      "Most conversion websites and business storefronts launch within 21 days from kickoff. Focused landing pages can ship in 5–7 days so your ads can run without delay.",
  },
  {
    question: "Will I lose my existing Google traffic during a redesign?",
    answer:
      "No. Before switching domains, we map every existing URL, keep winning headlines intact, and put clean permanent redirects in place so every ranked page keeps its search strength.",
  },
  {
    question: "Do I have to write all the copy or design anything myself?",
    answer:
      "No. After one quick 30-minute kickoff conversation, we write clear, buyer-friendly copy and handle the entire mobile layout, speed tuning, and launch.",
  },
  {
    question: "Can I update text, pricing, or products on my own later?",
    answer:
      "Yes. You get simple access plus a custom handover walkthrough video so your team can edit copy, swap photos, or publish new content anytime.",
  },
  {
    question: "Do I own my website 100%?",
    answer:
      "Yes. Once paid, you own 100% of your code, design, domain, and content—no hidden lock-in fees or monthly platform rent to us.",
  },
];

export default function WebDevelopmentPage() {
  return (
    <div className="relative min-h-screen bg-[#0B0D10] text-[#F8F8F5] selection:bg-[#D4F542] selection:text-black">
      <Suspense fallback={null}>
        <AdHeaderBar offerText="Supporting Service: Fast, conversion-focused websites built ready to rank on Google & ChatGPT." />
      </Suspense>

      <ServiceJsonLd
        name="Conversion-Focused Web Development"
        description="Fast, mobile-first websites and e-commerce builds engineered to convert paid ad clicks and pair seamlessly with SEO packages."
        serviceType="Web Design & Conversion Website Development"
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
          { name: "Web Development", item: "/services/web-development" },
        ]}
      />

      {/* SECTION 1: HERO + TOP MICRO-FORM */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[350px] bg-[#D4F542]/[0.04] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.12] w-fit max-w-full">
              <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] shrink-0" />
              <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#F8F8F5]/90 leading-snug">
                SUPPORTING SERVICE · FOR E-COMMERCE &amp; BUSINESS OWNERS LOSING SALES TO SLOW WEBSITES
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.06]">
              A fast, modern website built to turn ad clicks and Google visitors into{" "}
              <span className="text-[#D4F542]">paying customers</span>—in 21 days.
            </h1>

            <p className="text-sm sm:text-lg text-[#F2F3EE]/80 leading-relaxed font-sans max-w-2xl">
              Already investing in ads or SEO? Don&apos;t send buyers to a slow site that loses half your traffic on mobile. We design and launch clean, instant-loading websites built ready to pair with our SEO packages.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#service-book"
                className="h-12 sm:h-14 px-8 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-mono font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-transform active:scale-95 shadow-[0_0_24px_rgba(212,245,66,0.35)] cursor-pointer"
              >
                <span>Get My Free Website Review</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#live-builds"
                className="h-12 sm:h-14 px-6 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-[#F8F8F5] font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>Inspect Real Live Sites ↓</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none">
            <TopAuditMicroForm
              headline="Get Your Free 5-Min Speed & Sales Website Review"
              subhead="We check what's making mobile visitors bounce—and send you a quick 5-minute video fix list."
              serviceName="Web Development"
              sourcePage="/services/web-development"
              submitLabel="Send My Free Audit →"
            />
          </div>
        </div>
      </section>

      {/* SECTION 2: BEFORE VS AFTER + VISUAL */}
      <section className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0E1014]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              WHY SPEED &amp; CLARITY WIN CUSTOMERS
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-tight">
              Your ads and SEO can only work as fast as the page people land on.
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
                alt="Engineer crafting sub-second conversion websites on dual monitors"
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
              BUILT FOR REVENUE, NOT VANITY
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-[#F8F8F5]">
              When a new website pays for itself fastest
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {LIVE_BUILDS.map((site) => (
              <div
                key={site.slug}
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
                  <Link
                    href={`/results/${site.slug}`}
                    className="text-[#D4F542] hover:underline font-semibold"
                  >
                    Read Case Study →
                  </Link>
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

          {/* Speed & Ownership Guarantee */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-[#D4F542]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#D4F542]/10 border border-[#D4F542]/40 flex items-center justify-center text-[#D4F542] shrink-0">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs uppercase tracking-widest text-[#D4F542] font-semibold">
                  95+ SPEED &amp; 100% FULL-OWNERSHIP GUARANTEE
                </span>
                <p className="text-sm sm:text-base text-[#F8F8F5]/90 leading-relaxed">
                  Every launch passes Google&apos;s 95+ mobile speed benchmark and hands over 100% ownership of your site—or we tune it free until it does.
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
              <span>Want this site to rank #1 on Google &amp; ChatGPT?</span>
            </div>
            <Link
              href="/services/seo"
              className="font-mono text-xs text-[#D4F542] hover:underline font-semibold shrink-0"
            >
              Pair it with our SEO Packages →
            </Link>
          </div>
        </div>
      </section>

      <ServiceRelatedStrip serviceType="web-development" />
    </div>
  );
}
