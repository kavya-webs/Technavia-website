"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

type CaseCategory = "All" | "SEO & AI Search" | "Web Development" | "AI Automations";

interface CaseStudyScaffold {
  id: string;
  category: Exclude<CaseCategory, "All">;
  industry: string;
  title: string;
  problem: string;
  systemBuilt: string;
  resultMetric: string;
  img: string;
  href?: string;
  isTemplate?: boolean;
}

const CASE_STUDIES: CaseStudyScaffold[] = [
  {
    id: "cosmo-solor-seo",
    category: "SEO & AI Search",
    industry: "RENEWABLE ENERGY · COMMERCIAL SOLAR",
    title: "COSMO SOLOR: Page-One Rankings & Search Visibility Engine",
    problem:
      "Invisible in local and commercial Google searches, losing qualified property managers to larger incumbents.",
    systemBuilt:
      "Google SEO architecture, structured service entity graph, fast mobile delivery, and automated commercial quote routing.",
    resultMetric: "+185% Search Inquiry Surge · < 0.6s LCP",
    img: "/images/brand/seo-visibility-hud.webp",
    href: "/results/cosmo-solor",
  },
  {
    id: "seravolve-web",
    category: "Web Development",
    industry: "D2C SKINCARE · E-COMMERCE",
    title: "Seravolve: Sub-Second Quiz Storefront Turning Paid Clicks Into Orders",
    problem:
      "Heavy store pages loaded slowly on phones and caused 78% of mobile shoppers to bounce before checkout.",
    systemBuilt:
      "Conversion-focused storefront with interactive 3-step skincare quiz and routine builder loading in under 1 second.",
    resultMetric: "+64% Quiz-to-Checkout Conversion",
    img: "/images/brand/web-architecture-hud.webp",
    href: "/results/seravolve",
  },
  {
    id: "tg-media-ai",
    category: "AI Automations",
    industry: "B2B MARKETING AGENCY",
    title: "TG media: Automated 42-Second Inbound Lead Triage",
    problem:
      "Warm agency leads waited hours for manual email replies while competitors booked calls first.",
    systemBuilt:
      "Automated lead capture, company qualification, instant calendar routing, and conversion showcase.",
    resultMetric: "+310% Pipeline Engagement · 42s Response",
    img: "/images/brand/ai-automation-bus.webp",
    href: "/results/tg-media",
  },
  {
    id: "scaffold-seo-local",
    category: "SEO & AI Search",
    industry: "LOCAL & REGIONAL B2B SERVICES · UPCOMING SLOT",
    title: "Basic & Advanced SEO Blueprint — Local Market & ChatGPT Capture",
    problem:
      "[Client Industry / Revenue & Ranking Problem Slot — Ready for your next published SEO + AI Search case study.]",
    systemBuilt:
      "Google Business Profile dominance, buyer-intent service pages, and ChatGPT/Perplexity recommendation signals.",
    resultMetric: "Case Study Publishing Soon · View SEO Packages",
    img: "/images/brand/seo-visibility-hud.webp",
    href: "/services/seo",
    isTemplate: true,
  },
  {
    id: "scaffold-enterprise-seo",
    category: "SEO & AI Search",
    industry: "MULTI-LOCATION & E-COMMERCE · UPCOMING SLOT",
    title: "Enterprise SEO Blueprint — Multi-City Search & AI Authority",
    problem:
      "[Client Industry / Organic Revenue Gap Slot — Ready for your next Enterprise multi-location search breakdown.]",
    systemBuilt:
      "Enterprise technical hierarchy, 50+ buyer prompt monitoring, and verified off-site brand authority alignment.",
    resultMetric: "Request Private SEO Breakdown",
    img: "/images/brand/process-sprint-stage.webp",
    href: "/book?service=seo",
    isTemplate: true,
  },
];

const CATEGORIES: CaseCategory[] = ["All", "SEO & AI Search", "Web Development", "AI Automations"];

export function CaseStudiesExplorer() {
  const [activeCategory, setActiveCategory] = useState<CaseCategory>("All");

  const filtered =
    activeCategory === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeCategory);

  return (
    <div className="flex flex-col gap-10">
      {/* Category Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={active}
              className={`min-h-[44px] px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all border cursor-pointer ${
                active
                  ? "bg-[#D4F542] text-[#0B0D10] border-[#D4F542] font-semibold shadow-[0_0_16px_rgba(212,245,66,0.22)]"
                  : "bg-[#14161A] text-[#A8B0BC] border-white/[0.1] hover:text-[#F8F8F5] hover:border-white/[0.22]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-[#14161A] border border-white/[0.1] overflow-hidden flex flex-col justify-between group hover:border-[#D4F542]/45 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            <div className="flex flex-col">
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={1376}
                  height={768}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B0D10]/85 border border-[#D4F542]/35 text-[10px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                  {item.category}
                </span>
              </div>

              <div className="p-6 flex flex-col gap-4">
                <div>
                  <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#A8B0BC] block mb-1.5">
                    CLIENT INDUSTRY · {item.industry}
                  </span>
                  <h2 className="text-xl font-tight font-semibold text-[#F8F8F5] leading-snug">
                    {item.title}
                  </h2>
                </div>

                <div className="flex flex-col gap-2.5 text-xs sm:text-sm font-sans">
                  <div className="p-3 rounded-xl bg-[#0B0D10]/70 border border-white/[0.06]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-red-400 block mb-1">
                      Revenue / Ranking Problem
                    </span>
                    <p className="text-[#A8B0BC] leading-relaxed">{item.problem}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#0B0D10]/70 border border-white/[0.06]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4F542] block mb-1">
                      System Built
                    </span>
                    <p className="text-[#F8F8F5]/85 leading-relaxed">{item.systemBuilt}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0B0D10]/40 flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold text-[#D4F542]">
                {item.resultMetric}
              </span>
              {item.href && (
                <Link
                  href={item.href}
                  className="font-mono text-xs text-[#F8F8F5] hover:text-[#D4F542] shrink-0 transition-colors"
                >
                  {item.isTemplate ? "Explore →" : "Full Breakdown →"}
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Guided Free Audit CTA */}
      <div className="rounded-3xl bg-[#14161A] border border-[#D4F542]/35 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>WANT RESULTS LIKE THESE?</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
            Get a free 5-minute video audit of your Google &amp; ChatGPT visibility.
          </h3>
          <p className="text-sm text-[#A8B0BC] font-sans">
            See which competitors are taking your clicks today—and the exact roadmap to take that spot back.
          </p>
        </div>

        <Link
          href="/services/seo#service-book"
          className="min-h-[48px] px-7 py-3.5 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-tight font-semibold text-sm inline-flex items-center gap-2 shrink-0 shadow-[0_0_24px_rgba(212,245,66,0.3)] transition-colors"
        >
          <span>Get My Free 5-Min Audit</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default CaseStudiesExplorer;
