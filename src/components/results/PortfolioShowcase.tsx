"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";

type PortfolioCategory = "All" | "Website Development" | "SEO";

interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  tags: Exclude<PortfolioCategory, "All">[];
  industry: string;
  metric: string;
  summary: string;
  previewImg: string;
  liveUrl?: string;
  caseStudyHref?: string;
  seoStudyHref?: string;
  isComingSoon?: boolean;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "seravolve",
    title: "Seravolve",
    category: "Website Development",
    tags: ["Website Development", "SEO"],
    industry: "PRODUCTION BUILD · D2C SKINCARE",
    metric: "Lighthouse 92 Perf / 92 SEO · DR 32 · 1.2K KW",
    summary:
      "Built from zero into a Shopify skincare store with a 3-step skin quiz, accompanied by June–Oct 2026 SEO scaling to 1.5K monthly traffic.",
    previewImg: "/images/results/seravolve.webp",
    liveUrl: "https://seravolve.com/",
    caseStudyHref: "/results/seravolve",
    seoStudyHref: "/results/seravolve-seo",
  },
  {
    id: "tg-media",
    title: "TGmedia",
    category: "Website Development",
    tags: ["Website Development", "SEO"],
    industry: "HOSTED MIRROR · MARKETING AGENCY",
    metric: "Lighthouse 96 Perf / 100 SEO · DR 29 · 13.4K Visits",
    summary:
      "Built from zero into an editorial Next.js agency site paired with SEO scaling from DR 0 to DR 29 and 1.3K keywords (client domain protected).",
    previewImg: "/images/results/tg_media.webp",
    liveUrl: "https://marketing-agency-neon.vercel.app/",
    caseStudyHref: "/results/tg-media",
    seoStudyHref: "/results/tg-media-seo",
  },
  {
    id: "cosmo-solor",
    title: "CosmoSolar",
    category: "Website Development",
    tags: ["Website Development"],
    industry: "HOSTED MIRROR · RENEWABLE ENERGY",
    metric: "Lighthouse 95 Desktop / 90 Mobile · 100 SEO · 0 CLS",
    summary:
      "July 2026 Next.js website build structuring residential and commercial solar solutions cleanly (real domain private; hosted mirror authorized).",
    previewImg: "/images/results/cosmo_solor.webp",
    liveUrl: "https://concept-cosmoenergy.vercel.app/",
    caseStudyHref: "/results/cosmo-solor",
  },
  {
    id: "express-glow-car-wash",
    title: "Express Glow Car Wash",
    category: "Website Development",
    tags: ["Website Development"],
    industry: "LIVE BUILD · CAR CARE (UAE)",
    metric: "160 ms TTFB · 660 ms Load · 21 Requests",
    summary:
      "Eco-friendly car wash and valet service website in the UAE with parking wash service breakdowns, before/after showcase, and contact enquiry flow.",
    previewImg: "/images/results/express_glow_car_wash.webp",
    liveUrl: "https://glow-car-wash.vercel.app/",
  },
];

const FILTERS: PortfolioCategory[] = ["All", "Website Development", "SEO"];

export function PortfolioShowcase() {
  const [filter, setFilter] = useState<PortfolioCategory>("All");

  const visibleItems =
    filter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.tags.includes(filter));

  return (
    <div className="flex flex-col gap-10">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2.5">
        {FILTERS.map((tab) => {
          const active = filter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              aria-pressed={active}
              className={`min-h-[44px] px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all border cursor-pointer ${
                active
                  ? "bg-[#D4F542] text-[#0B0D10] border-[#D4F542] font-semibold shadow-[0_0_16px_rgba(212,245,66,0.22)]"
                  : "bg-[#14161A] text-[#A8B0BC] border-white/[0.1] hover:text-[#F8F8F5] hover:border-white/[0.22]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Obsidian HUD Browser Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="rounded-3xl bg-[#14161A] border border-white/[0.12] overflow-hidden flex flex-col justify-between group hover:border-[#D4F542]/45 transition-all shadow-[0_24px_50px_rgba(0,0,0,0.5)]"
          >
            <div className="flex flex-col">
              {/* Browser HUD Frame Header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#0B0D10] border-b border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80" />
                </div>
                <span className="font-mono text-[10px] text-[#A8B0BC] truncate max-w-[160px]">
                  {item.liveUrl ? item.liveUrl.replace("https://", "") : "private-staging.build"}
                </span>
                <span className="text-[9.5px] font-mono uppercase px-2 py-0.5 rounded bg-[#D4F542]/10 border border-[#D4F542]/30 text-[#D4F542] font-semibold">
                  {item.isComingSoon ? "SOON" : "LIVE"}
                </span>
              </div>

              {/* Screenshot Preview */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08]">
                <Image
                  src={item.previewImg}
                  alt={`${item.title} website preview`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Project Body */}
              <div className="p-6 flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono uppercase tracking-wider font-semibold ${
                        t === "SEO"
                          ? "bg-[#D4F542] text-[#0B0D10] border-[#D4F542]"
                          : "bg-[#38BDF8]/15 text-[#7DD3FC] border-[#38BDF8]/40"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-widest text-[#A8B0BC] font-semibold">
                  {item.industry}
                </span>
                <h2 className="text-2xl font-tight font-semibold text-[#F8F8F5]">{item.title}</h2>
                <div className="text-xs font-mono text-[#F8F8F5]/90 bg-[#0B0D10]/70 px-3 py-1.5 rounded-lg border border-white/[0.08]">
                  {item.metric}
                </div>
                <p className="text-sm text-[#A8B0BC] font-sans leading-relaxed">{item.summary}</p>
              </div>
            </div>

            {/* Footer Action Row */}
            <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
              {item.isComingSoon ? (
                <Link
                  href="/book"
                  className="text-[#D4F542] hover:underline font-semibold inline-flex items-center gap-1.5"
                >
                  <span>Request Private Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <div className="flex flex-wrap items-center gap-3">
                    {item.caseStudyHref && (
                      <Link
                        href={item.caseStudyHref}
                        className="text-[#D4F542] hover:underline font-semibold"
                      >
                        Web Case Study →
                      </Link>
                    )}
                    {item.seoStudyHref && (
                      <Link
                        href={item.seoStudyHref}
                        className="text-[#F8F8F5]/80 hover:text-[#D4F542] font-semibold"
                      >
                        SEO Proof →
                      </Link>
                    )}
                    {!item.caseStudyHref && !item.seoStudyHref && (
                      <span className="text-[#A8B0BC]">Website Build</span>
                    )}
                  </div>
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F8F8F5]/80 hover:text-[#D4F542] inline-flex items-center gap-1"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Discussion CTA */}
      <div className="rounded-3xl bg-[#14161A] border border-[#D4F542]/35 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>SEARCH GROWTH &amp; WEB SYSTEMS</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
            Want your website structured to earn stronger search visibility and enquiries?
          </h3>
          <p className="text-sm text-[#A8B0BC] font-sans">
            Share your business goals and website URL for a straightforward conversation about where to focus first.
          </p>
        </div>

        <Link
          href="/services/seo#service-book"
          className="min-h-[48px] px-7 py-3.5 rounded-xl bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-tight font-semibold text-sm inline-flex items-center gap-2 shrink-0 shadow-[0_0_24px_rgba(212,245,66,0.3)] transition-colors"
        >
          <span>Discuss Your Growth Goals</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default PortfolioShowcase;
