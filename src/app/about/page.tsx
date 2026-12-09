import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd, WebPageJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "About Technavia Technology | Surat Search & Web",
  },
  description:
    "Technavia Technology is a Surat, India digital partner helping businesses improve Google SEO, AI visibility, website conversion, and workflows.",
  alternates: {
    canonical: "https://technaviatechnology.com/about",
  },
  openGraph: {
    title: "About Technavia Technology — Search Growth, Websites & AI Systems",
    description:
      "Based in Surat, India, Technavia helps businesses get found in Google search, build trust in AI answers (AEO & GEO), and turn more visits into enquiries.",
    url: "https://technaviatechnology.com/about",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "About Technavia Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Technavia Technology — Search Growth, Websites & AI Systems",
    description:
      "Surat-based digital growth partner helping businesses improve search visibility, website experience, and lead handling.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "About", item: "/about" },
        ]}
      />
      <WebPageJsonLd
        url="https://technaviatechnology.com/about"
        name="About Technavia Technology | Surat Search & Web"
        description="Technavia Technology is a Surat, India digital partner helping businesses improve Google SEO, AI visibility, website conversion, and workflows."
        pageType="AboutPage"
      />
      {/* Hero */}
      <SubpageHero
        pageName="ABOUT"
        titleLine1="Search visibility,"
        titleLine2="built to last."
        highlightLine2={true}
        subtitle="Technavia Technology helps businesses get found in Google search, present trustworthy information to AI answers, and convert more visits into enquiries."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/book" }}
        secondaryCta={{ label: "Explore Search Growth", href: "/services/seo" }}
        backgroundImage="/images/office/consultation-boardroom.webp"
        wireframeNumber="04"
        statusPills={[
          { text: "SEO · AEO · GEO FIRST", variant: "brass" },
          { text: "SURAT, GUJARAT HQ", variant: "ghost" },
          { text: "100% ASSET OWNERSHIP", variant: "outline" },
          { text: "INDIA & INTERNATIONAL", variant: "ghost" },
        ]}
      />

      {/* The Story & Principles */}
      <section className="py-24 px-6 md:px-8 lg:px-14 max-w-[1280px] mx-auto w-full flex flex-col gap-20">
        {/* Story Block with Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-white/[0.1] pt-12">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono text-[#D4F542] uppercase tracking-wider font-semibold">
                Why Technavia Exists
              </span>
              <h2 className="text-3xl sm:text-5xl font-tight font-semibold text-white tracking-tight leading-[1.05]">
                Good businesses should not stay hard to find online.
              </h2>
            </div>
            <div className="flex flex-col gap-5 text-base sm:text-lg text-white/80 leading-relaxed font-sans">
              <p>
                Technavia Technology started around a common pattern: capable businesses with strong offline reputations were missing out online because their websites were unclear, invisible for high-intent searches, and poorly structured for modern search and AI discovery.
              </p>
              <p>
                Today, we work as one unified digital growth and technology partner across India and international markets—leading with our monthly Search Growth Partnership (SEO, AEO &amp; GEO), supported by Website Development &amp; Optimization and AI &amp; Workflow Automation when needed.
              </p>
              <p>
                We explain every recommendation in plain business English, avoid short-term gimmicks, and ensure every domain, website, content asset, and workflow belongs 100% to your business.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <figure className="relative w-full max-w-[500px] aspect-[4/3] rounded-3xl overflow-hidden border border-white/[0.12] shadow-2xl group">
              <img
                src="/images/case-studies/night_pipeline.webp"
                alt="Technavia Technology team collaborating on search visibility and website strategy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              {/* Floating Pill on photo */}
              <figcaption className="absolute bottom-5 left-5 flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0B0D10]/85 border border-white/[0.16] backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D4F542] shadow-[0_0_10px_#D4F542]" />
                <span className="text-xs font-mono tracking-wider uppercase text-white/90">
                  <strong className="text-[#D4F542] font-semibold mr-1.5">SURAT, INDIA</strong>
                  · SERVING GLOBAL CLIENTS
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* 3 Core Principles */}
        <div className="flex flex-col gap-8 border-t border-white/[0.1] pt-16">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono text-[#D4F542] uppercase tracking-wider font-semibold">
              Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-tight font-semibold text-white">
              How we approach long-term digital growth.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.12] hover:border-white/25 flex flex-col justify-between gap-6 backdrop-blur-md overflow-hidden group">
              <div className="flex items-center justify-between">
                <span
                  className="text-6xl sm:text-7xl font-tight font-extralight tracking-tighter select-none pointer-events-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.22)",
                    color: "transparent",
                  }}
                >
                  01
                </span>
                <span className="w-2 h-2 rounded-full bg-[#D4F542]" />
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <h4 className="text-2xl font-tight font-semibold text-white">Clear Business English</h4>
                <p className="text-sm text-white/70 leading-relaxed font-sans">
                  We explain SEO, AEO, GEO, websites, and automation in language business owners understand—not agency jargon designed to obscure real progress.
                </p>
              </div>
            </div>

            <div className="relative p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.12] hover:border-white/25 flex flex-col justify-between gap-6 backdrop-blur-md overflow-hidden group">
              <div className="flex items-center justify-between">
                <span
                  className="text-6xl sm:text-7xl font-tight font-extralight tracking-tighter select-none pointer-events-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.22)",
                    color: "transparent",
                  }}
                >
                  02
                </span>
                <span className="w-2 h-2 rounded-full bg-[#D4F542]" />
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <h4 className="text-2xl font-tight font-semibold text-white">Commercial Fit First</h4>
                <p className="text-sm text-white/70 leading-relaxed font-sans">
                  Scope is matched to your competition, current website, market, and priorities rather than forcing everyone into fixed tiers or bundled rebuilds.
                </p>
              </div>
            </div>

            <div className="relative p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.12] hover:border-white/25 flex flex-col justify-between gap-6 backdrop-blur-md overflow-hidden group">
              <div className="flex items-center justify-between">
                <span
                  className="text-6xl sm:text-7xl font-tight font-extralight tracking-tighter select-none pointer-events-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.22)",
                    color: "transparent",
                  }}
                >
                  03
                </span>
                <span className="w-2 h-2 rounded-full bg-[#D4F542]" />
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <h4 className="text-2xl font-tight font-semibold text-white">Honest Measurement</h4>
                <p className="text-sm text-white/70 leading-relaxed font-sans">
                  No guaranteed ranking promises. We report real search performance, enquiries, and consistent AI prompt checks while refining strategy month by month.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Core Capabilities Row */}
        <div className="border-t border-white/[0.1] pt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Capability 1 */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                01
              </span>
              <div className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                SEO
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                Search intent, technical health &amp; ethical authority
              </p>
            </div>

            {/* Capability 2 */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                02
              </span>
              <div className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                AEO
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                Direct answers aligned with customer questions
              </p>
            </div>

            {/* Capability 3 */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                03
              </span>
              <div className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                GEO
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                Brand entity clarity &amp; consistent AI prompt checks
              </p>
            </div>

            {/* Capability 4 */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                04
              </span>
              <div className="text-2xl sm:text-4xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                Web &amp; AI
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                Project-scoped websites &amp; workflow automation
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews & Book Call */}
      <ReviewsSection />
      <BookSection />
    </div>
  );
}
