"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Gauge, Layers, Maximize2, X, Sparkles } from "lucide-react";
import type { LighthouseReportSnapshot, WebFeatureBreakdown } from "@/lib/data";

function scoreTone(score: number) {
  if (score >= 90) {
    return {
      stroke: "#D4F542",
      text: "text-[#D4F542]",
      bg: "bg-[#D4F542]/10 border-[#D4F542]/30",
      label: "Fast",
    };
  }
  if (score >= 50) {
    return {
      stroke: "#FBBF24",
      text: "text-amber-300",
      bg: "bg-amber-400/10 border-amber-400/30",
      label: "Moderate",
    };
  }
  return {
    stroke: "#F87171",
    text: "text-red-400",
    bg: "bg-red-500/10 border-red-400/30",
    label: "Needs Work",
  };
}

function LighthouseDial({ label, score }: { label: string; score: number }) {
  const tone = scoreTone(score);
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference;

  return (
    <div className="p-4 rounded-2xl bg-[#0B0D10] border border-white/[0.08] flex flex-col items-center justify-center gap-2.5 text-center">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 72 72" aria-hidden="true">
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="5.5"
          />
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="none"
            stroke={tone.stroke}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <span className={`absolute text-xl font-tight font-bold ${tone.text}`}>
          {score}
        </span>
      </div>
      <span className="text-[11px] font-mono uppercase tracking-wider text-white/85 font-semibold">
        {label}
      </span>
    </div>
  );
}

export function WebDevShowcasePanel({
  client,
  lighthouse,
  features,
}: {
  client: string;
  lighthouse?: LighthouseReportSnapshot;
  features?: WebFeatureBreakdown[];
}) {
  const [strategy, setStrategy] = useState<"desktop" | "mobile">("desktop");
  const [lightbox, setLightbox] = useState<WebFeatureBreakdown | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const activeScores =
    strategy === "mobile" && lighthouse?.mobile ? lighthouse.mobile : lighthouse?.desktop;

  return (
    <div className="flex flex-col gap-10">
      {/* 1. Audited Google Lighthouse Performance Panel */}
      {lighthouse && activeScores && (
        <article className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-white/[0.12] flex flex-col gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
                <Gauge className="w-4 h-4" aria-hidden="true" />
                <span>GOOGLE LIGHTHOUSE AUDIT · LIVE VERIFIED</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-tight font-bold text-[#F8F8F5]">
                Core Web Vitals &amp; Technical Performance
              </h2>
              <span className="text-[11px] font-mono text-[#A8B0BC]">
                Audited host: {lighthouse.urlLabel}
              </span>
            </div>

            {lighthouse.mobile && (
              <div
                className="inline-flex items-center p-1 rounded-full bg-[#0B0D10] border border-white/[0.1]"
                role="tablist"
                aria-label="Lighthouse audit viewport strategy"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={strategy === "desktop"}
                  onClick={() => setStrategy("desktop")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    strategy === "desktop"
                      ? "bg-[#D4F542] text-[#0B0D10] font-bold"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Desktop
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={strategy === "mobile"}
                  onClick={() => setStrategy("mobile")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    strategy === "mobile"
                      ? "bg-[#D4F542] text-[#0B0D10] font-bold"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Mobile
                </button>
              </div>
            )}
          </div>

          {/* 4 Lighthouse Category Radial Gauges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <LighthouseDial label="Performance" score={activeScores.performance} />
            <LighthouseDial label="Accessibility" score={activeScores.accessibility} />
            <LighthouseDial label="Best Practices" score={activeScores.bestPractices} />
            <LighthouseDial label="SEO" score={activeScores.seo} />
          </div>

          {/* Lab Web Vitals Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/[0.08] flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8B0BC]">
                First Contentful Paint
              </span>
              <span className="text-base sm:text-lg font-tight font-bold text-[#F8F8F5]">
                {activeScores.fcp}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/[0.08] flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8B0BC]">
                Largest Contentful Paint
              </span>
              <span className="text-base sm:text-lg font-tight font-bold text-[#F8F8F5]">
                {activeScores.lcp}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/[0.08] flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8B0BC]">
                Total Blocking Time
              </span>
              <span className="text-base sm:text-lg font-tight font-bold text-[#D4F542]">
                {activeScores.tbt}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0B0D10] border border-white/[0.08] flex flex-col gap-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8B0BC]">
                Layout Shift (CLS)
              </span>
              <span className="text-base sm:text-lg font-tight font-bold text-[#D4F542]">
                {activeScores.cls}
              </span>
            </div>
          </div>

          <p className="text-xs font-sans text-[#A8B0BC] leading-relaxed border-t border-white/[0.08] pt-3">
            {lighthouse.note}
          </p>
        </article>
      )}

      {/* 2. Engineered UI/UX Feature Breakdowns */}
      {features && features.length > 0 && (
        <article className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-white/[0.12] flex flex-col gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
          <div className="flex flex-col gap-1.5 pb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#7DD3FC] font-semibold">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>UI/UX ARCHITECTURE &amp; DESIGN CRAFT</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-tight font-bold text-[#F8F8F5]">
              Standout Features Designed for {client}
            </h2>
            <p className="text-xs sm:text-sm text-[#A8B0BC] font-sans">
              Real production sections captured directly from the live build to demonstrate information hierarchy, conversion clarity, and interface craft.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {features.map((feat, idx) => (
              <figure
                key={feat.id}
                className="rounded-2xl overflow-hidden bg-[#0B0D10] border border-white/[0.1] flex flex-col"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#0E1116] border-b border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#7DD3FC] font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
                      FEATURE 0{idx + 1} · {feat.uxTag}
                    </span>
                    <span className="text-xs sm:text-sm font-tight font-semibold text-[#F8F8F5]">
                      {feat.title}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightbox(feat)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.06] hover:bg-[#D4F542] text-white hover:text-[#0B0D10] font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                    aria-label={`Inspect ${feat.title} fullscreen`}
                  >
                    <Maximize2 className="w-3 h-3" aria-hidden="true" />
                    <span>Inspect UI</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLightbox(feat)}
                  className="relative w-full aspect-[16/10] bg-[#0B0D10] overflow-hidden cursor-zoom-in block group"
                  aria-label={`Expand ${feat.title} screenshot`}
                >
                  <Image
                    src={feat.src}
                    alt={feat.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 820px"
                    decoding="async"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>

                <figcaption className="px-4 sm:px-5 py-3.5 bg-[#0E1116] border-t border-white/[0.08] flex items-start gap-2.5 text-xs sm:text-sm font-sans text-[#A8B0BC] leading-relaxed">
                  <Sparkles className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <strong className="text-[#F8F8F5] font-semibold">Design Rationale: </strong>
                    <span>{feat.rationale}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </article>
      )}

      {/* Lightbox Modal for Feature Inspection */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden bg-[#14161A] border border-white/20 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 bg-[#0B0D10] border-b border-white/10">
              <span className="text-xs font-mono text-[#7DD3FC] font-semibold uppercase tracking-wider truncate">
                {lightbox.uxTag} · {lightbox.title}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg bg-white/[0.08] hover:bg-[#D4F542] text-white hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close UI inspection modal"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative w-full aspect-[16/10] bg-[#0B0D10]">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-[#0E1116] border-t border-white/10 text-xs sm:text-sm text-[#A8B0BC] font-sans">
              <strong className="text-[#F8F8F5] font-semibold">Design Rationale: </strong>
              {lightbox.rationale}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
