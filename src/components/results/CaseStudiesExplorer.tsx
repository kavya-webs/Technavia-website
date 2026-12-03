"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";
import { RESULTS, type CaseStudyCategory } from "@/lib/data";

type CaseFilter = "All" | CaseStudyCategory;

const FILTER_CATEGORIES: CaseFilter[] = ["All", "SEO", "WEBSITE DEVELOPMENT"];

export function getCategoryPillClasses(category: CaseStudyCategory): string {
  switch (category) {
    case "SEO":
      return "bg-[#D4F542] text-[#0B0D10] border-[#D4F542] hover:bg-[#e1fb6e]";
    case "WEBSITE DEVELOPMENT":
      return "bg-[#38BDF8]/15 text-[#7DD3FC] border-[#38BDF8]/45 hover:bg-[#38BDF8]/25";
    case "BUSINESS AUTOMATION":
      return "bg-amber-400/15 text-amber-300 border-amber-400/45 hover:bg-amber-400/25";
  }
}

export function CaseStudiesExplorer() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");

  const resolvedInitial: CaseFilter =
    initialParam === "SEO" || initialParam === "WEBSITE DEVELOPMENT"
      ? initialParam
      : "All";

  const [activeCategory, setActiveCategory] = useState<CaseFilter>(resolvedInitial);

  useEffect(() => {
    if (initialParam === "SEO" || initialParam === "WEBSITE DEVELOPMENT") {
      setActiveCategory(initialParam);
    } else if (initialParam === "All") {
      setActiveCategory("All");
    }
  }, [initialParam]);

  const filtered =
    activeCategory === "All"
      ? RESULTS
      : RESULTS.filter((item) => item.category === activeCategory);

  const countFor = (cat: CaseFilter) =>
    cat === "All" ? RESULTS.length : RESULTS.filter((r) => r.category === cat).length;

  return (
    <div className="flex flex-col gap-10">
      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter case studies by service category">
          {FILTER_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={active}
                className={`min-h-[44px] px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all border cursor-pointer inline-flex items-center gap-2 ${
                  active
                    ? "bg-[#D4F542] text-[#0B0D10] border-[#D4F542] font-semibold shadow-[0_0_16px_rgba(212,245,66,0.22)]"
                    : "bg-[#14161A] text-[#A8B0BC] border-white/[0.1] hover:text-[#F8F8F5] hover:border-white/[0.22]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    active ? "bg-black/15 text-[#0B0D10]" : "bg-white/[0.07] text-white/70"
                  }`}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono text-[#A8B0BC]">
          Showing {filtered.length} {filtered.length === 1 ? "case study" : "case studies"}
        </span>
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filtered.map((item) => {
          const isSeo = item.category === "SEO";
          return (
            <article
              key={item.id}
              className="rounded-3xl bg-[#14161A] border border-white/[0.1] overflow-hidden flex flex-col justify-between group hover:border-[#D4F542]/45 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              <div className="flex flex-col">
                <div
                  className={`relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] ${
                    isSeo ? "bg-[#F7F8FA]" : "bg-[#0B0D10]"
                  }`}
                >
                  <Image
                    src={item.previewImg}
                    alt={`${item.client} — ${item.category} Case Study`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      isSeo ? "object-contain p-2" : "object-cover object-top"
                    }`}
                  />
                  {/* Service Category Pill Button */}
                  <button
                    type="button"
                    onClick={() => setActiveCategory(item.category)}
                    title={`Filter ${item.category} case studies`}
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full border text-[10.5px] font-mono uppercase tracking-wider font-bold cursor-pointer transition-colors shadow-md ${getCategoryPillClasses(
                      item.category
                    )}`}
                  >
                    {item.category}
                  </button>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#A8B0BC]">
                        {item.industry} · {item.timeframe}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveCategory(item.category)}
                        className={`px-2.5 py-0.5 rounded-full border text-[10px] font-mono uppercase tracking-wider font-semibold cursor-pointer transition-colors ${getCategoryPillClasses(
                          item.category
                        )}`}
                      >
                        {item.category}
                      </button>
                    </div>
                    <h2 className="text-xl font-tight font-semibold text-[#F8F8F5] leading-snug">
                      {item.client}: {item.headline}
                    </h2>
                  </div>

                  <div className="flex flex-col gap-2.5 text-xs sm:text-sm font-sans">
                    <div className="p-3 rounded-xl bg-[#0B0D10]/70 border border-white/[0.06]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-red-400 block mb-1">
                        Before / Starting Point
                      </span>
                      <p className="text-[#A8B0BC] leading-relaxed">{item.before}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-[#0B0D10]/70 border border-white/[0.06]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#D4F542] block mb-1">
                        Outcome &amp; Measured Impact
                      </span>
                      <p className="text-[#F8F8F5]/90 leading-relaxed">{item.after}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-white/[0.08] bg-[#0B0D10]/40 flex items-center justify-between gap-3">
                <div className="flex flex-col">
                  <span className="font-mono text-sm font-bold text-[#D4F542]">
                    {item.metric}
                  </span>
                  <span className="font-mono text-[10px] text-[#A8B0BC] uppercase tracking-wider">
                    {item.metricSub}
                  </span>
                </div>
                <Link
                  href={`/results/${item.id}`}
                  className="font-mono text-xs font-semibold text-[#F8F8F5] hover:text-[#D4F542] shrink-0 transition-colors"
                >
                  Full Case Study →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Guided Discussion CTA */}
      <div className="rounded-3xl bg-[#14161A] border border-[#D4F542]/35 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>READY TO PLAN YOUR NEXT STEP?</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
            Review your search visibility, website experience, and enquiry flow.
          </h3>
          <p className="text-sm text-[#A8B0BC] font-sans">
            Share your business goals and website URL for a straightforward conversation about where Search Growth or Website Development fits best.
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

export default CaseStudiesExplorer;
