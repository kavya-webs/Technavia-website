import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, TrendingUp } from "lucide-react";
import type { ResultItem } from "@/lib/data";

export function CaseStudyStickySidebar({ res }: { res: ResultItem }) {
  return (
    <aside className="rounded-3xl bg-[#14161A] border border-white/[0.12] p-5 sm:p-6 flex flex-col gap-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
      {/* Header */}
      <div className="pb-3 border-b border-dashed border-[#D4F542]/35 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href={`/case-studies?category=${encodeURIComponent(res.category)}`}
            className={`px-3 py-1 rounded-full border text-[10.5px] font-mono uppercase tracking-wider font-bold w-fit transition-colors ${
              res.category === "SEO"
                ? "bg-[#D4F542] text-[#0B0D10] border-[#D4F542]"
                : "bg-[#38BDF8]/15 text-[#7DD3FC] border-[#38BDF8]/45"
            }`}
          >
            {res.category}
          </Link>
          <span className="text-[10.5px] font-mono text-[#A8B0BC] uppercase tracking-wider">
            {res.timeframe}
          </span>
        </div>
        <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#D4F542] font-semibold block">
          {res.packageUsed}
        </span>
        <h2 className="text-xl sm:text-2xl font-tight font-bold text-[#F8F8F5] tracking-tight">
          {res.client}
        </h2>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#A8B0BC]">
          <span>{res.industry}</span>
          <span>·</span>
          <span>{res.engagementScope}</span>
        </div>
      </div>

      {/* Baseline Challenges Summary */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-white/80">
          Challenges:
        </span>
        <div className="flex flex-col gap-2">
          {res.challenges.map((c) => (
            <div
              key={c.label}
              className="p-3 rounded-xl bg-[#0B0D10]/85 border border-white/[0.08] text-xs font-sans leading-snug"
            >
              <strong className="text-[#F8F8F5] font-semibold">{c.label}: </strong>
              <span className="text-[#A8B0BC]">{c.detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Results Scorecard (2x2 compact grid so sticky fits comfortably in 900px desktop viewports) */}
      <div className="flex flex-col gap-2.5 pt-2 border-t border-white/[0.08]">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-white/80">
            Key Focus &amp; Outcomes:
          </span>
          <TrendingUp className="w-4 h-4 text-[#D4F542]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {res.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="p-3.5 rounded-2xl bg-[#0B0D10] border border-[#D4F542]/25 hover:border-[#D4F542]/55 transition-colors flex flex-col gap-1"
            >
              <span className="text-xl sm:text-2xl font-tight font-extrabold text-[#D4F542] tracking-tight leading-none">
                {kpi.metric}
              </span>
              <span className="text-[11px] font-mono text-white/80 leading-tight mt-0.5">
                {kpi.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2 pt-2 border-t border-white/[0.08]">
        <Link
          href="/services/seo#service-book"
          className="w-full min-h-[46px] px-5 py-3 rounded-xl bg-[#D4F542] hover:bg-[#e3fb6e] text-[#0B0D10] font-tight font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-[0_0_20px_rgba(212,245,66,0.22)]"
        >
          <span>Discuss Your Growth Goals</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>

        <a
          href={res.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[42px] px-4 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-mono text-white/85 hover:text-[#D4F542] flex items-center justify-center gap-2 transition-colors"
        >
          <span>{res.ctaText.replace(" ↗", "")}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
