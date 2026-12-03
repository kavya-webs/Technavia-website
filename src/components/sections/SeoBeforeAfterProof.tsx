"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Maximize2, X, TrendingUp } from "lucide-react";

interface ProofMetricRow {
  label: string;
  before: string;
  after: string;
}

interface SeoProofEntry {
  id: string;
  client: string;
  tabLabel: string;
  domainNote: string;
  beforeDate: string;
  afterDate: string;
  beforeImg: string;
  afterImg: string;
  summary: string;
  metrics: ProofMetricRow[];
  seoCaseStudyHref: string;
  webCaseStudyHref: string;
}

const SEO_PROOF_ENTRIES: SeoProofEntry[] = [
  {
    id: "seravolve",
    client: "Seravolve",
    tabLabel: "Seravolve · June → Oct 2026",
    domainNote: "seravolve.com · D2C Skincare (Started from zero)",
    beforeDate: "June 2026 · Before",
    afterDate: "October 2026 · After",
    beforeImg: "/images/case-studies/seravolve-ahrefs-before.webp",
    afterImg: "/images/case-studies/seravolve-ahrefs-after.webp",
    summary:
      "Seravolve came to Technavia in June 2026 with no website and no SEO footprint. By October 2026, Ahrefs recorded DR 32, 1.2K organic keywords, and 1.5K monthly organic visits.",
    metrics: [
      { label: "Domain Rating", before: "4.3", after: "32" },
      { label: "Referring Domains", before: "17", after: "2K" },
      { label: "Organic Keywords", before: "1", after: "1.2K" },
      { label: "Monthly Traffic", before: "0", after: "1.5K" },
    ],
    seoCaseStudyHref: "/results/seravolve-seo",
    webCaseStudyHref: "/results/seravolve",
  },
  {
    id: "tg-media",
    client: "TGmedia",
    tabLabel: "TGmedia · Zero to 13.4K Traffic",
    domainNote: "Protected Domain (Redacted Ahrefs Proof · Started June 2026)",
    beforeDate: "June 2026 · Before",
    afterDate: "Post-Growth · After",
    beforeImg: "/images/case-studies/tgmedia-ahrefs-before.webp",
    afterImg: "/images/case-studies/tgmedia-ahrefs-after.webp",
    summary:
      "Started in June with no website and no SEO (DR 0, 0 keywords). Scaled to DR 29, 1.9K referring domains, 1.3K ranking keywords (39 in Top 3), and 13.4K monthly visits.",
    metrics: [
      { label: "Domain Rating", before: "0", after: "29" },
      { label: "Referring Domains", before: "8", after: "1.9K" },
      { label: "Organic Keywords", before: "0", after: "1.3K (39 Top 3)" },
      { label: "Monthly Traffic", before: "0", after: "13.4K" },
    ],
    seoCaseStudyHref: "/results/tg-media-seo",
    webCaseStudyHref: "/results/tg-media",
  },
];

export function SeoBeforeAfterProof({
  eyebrow = "BEFORE & AFTER SEO PROOF · AHREFS VERIFIED",
  heading = "Verified organic search trajectories—started from zero.",
  bgClass = "bg-[#0E1014]",
}: {
  eyebrow?: string;
  heading?: string;
  bgClass?: string;
}) {
  const [activeId, setActiveId] = useState<string>(SEO_PROOF_ENTRIES[0].id);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; badge: string } | null>(
    null
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  const current =
    SEO_PROOF_ENTRIES.find((entry) => entry.id === activeId) || SEO_PROOF_ENTRIES[0];

  return (
    <section
      className={`relative w-full ${bgClass} text-[#F8F8F5] py-20 md:py-28 px-5 sm:px-8 lg:px-14 border-t border-white/[0.08]`}
    >
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
        {/* Header + Client Switcher Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
                {eyebrow}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-tight font-semibold tracking-[-0.03em] text-[#F8F8F5] leading-[1.06]">
              {heading}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Select client Before and After Ahrefs proof"
          >
            {SEO_PROOF_ENTRIES.map((entry) => {
              const active = entry.id === current.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(entry.id)}
                  className={`min-h-[44px] px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                    active
                      ? "bg-[#D4F542] text-[#0B0D10] border-[#D4F542] font-semibold shadow-[0_0_16px_rgba(212,245,66,0.22)]"
                      : "bg-[#14161A] text-[#A8B0BC] border-white/[0.12] hover:text-[#F8F8F5] hover:border-white/[0.25]"
                  }`}
                >
                  {entry.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Card Container */}
        <div className="rounded-3xl bg-[#14161A] border border-white/[0.12] p-6 sm:p-8 flex flex-col gap-8 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          {/* Top Context & 4-Stat Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div className="flex flex-col gap-2 max-w-xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#D4F542] text-[#0B0D10] font-mono text-[10px] font-bold uppercase tracking-wider">
                  SEO PROOF
                </span>
                <span className="text-xs font-mono text-[#A8B0BC]">{current.domainNote}</span>
              </div>
              <p className="text-sm sm:text-base text-[#F8F8F5]/85 font-sans leading-relaxed">
                {current.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
              {current.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3 rounded-2xl bg-[#0B0D10] border border-white/[0.08] flex flex-col gap-1 min-w-[125px]"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8B0BC]">
                    {m.label}
                  </span>
                  <div className="flex items-baseline gap-1.5 font-tight font-bold">
                    <span className="text-xs text-white/45 line-through">{m.before}</span>
                    <span className="text-sm sm:text-base text-[#D4F542]">{m.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Side-by-Side Before & After Screenshots */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* BEFORE */}
            <figure className="rounded-2xl overflow-hidden bg-[#0B0D10] border border-white/[0.1] flex flex-col">
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#0B0D10] border-b border-white/[0.08]">
                <span className="px-2.5 py-0.5 rounded-full bg-red-500/15 border border-red-400/35 text-red-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                  BEFORE · {current.beforeDate}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: current.beforeImg,
                      alt: `${current.client} Ahrefs Before Snapshot`,
                      badge: `BEFORE · ${current.beforeDate}`,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[10.5px] font-mono text-white/70 hover:text-[#D4F542] cursor-pointer transition-colors"
                >
                  <Maximize2 className="w-3 h-3" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: current.beforeImg,
                    alt: `${current.client} Ahrefs Before Snapshot`,
                    badge: `BEFORE · ${current.beforeDate}`,
                  })
                }
                className="relative aspect-[3/1] w-full bg-[#F7F8FA] overflow-hidden cursor-zoom-in block"
                aria-label={`Zoom ${current.client} before screenshot`}
              >
                <Image
                  src={current.beforeImg}
                  alt={`${current.client} Ahrefs Before (${current.beforeDate})`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  loading="lazy"
                  className="object-contain object-center"
                />
              </button>
            </figure>

            {/* AFTER */}
            <figure className="rounded-2xl overflow-hidden bg-[#0B0D10] border border-[#D4F542]/40 flex flex-col shadow-[0_0_24px_rgba(212,245,66,0.08)]">
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-[#0B0D10] border-b border-white/[0.08]">
                <span className="px-2.5 py-0.5 rounded-full bg-[#D4F542] text-[#0B0D10] font-mono text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" aria-hidden="true" />
                  AFTER · {current.afterDate}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: current.afterImg,
                      alt: `${current.client} Ahrefs After Snapshot`,
                      badge: `AFTER · ${current.afterDate}`,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[10.5px] font-mono text-white/70 hover:text-[#D4F542] cursor-pointer transition-colors"
                >
                  <Maximize2 className="w-3 h-3" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: current.afterImg,
                    alt: `${current.client} Ahrefs After Snapshot`,
                    badge: `AFTER · ${current.afterDate}`,
                  })
                }
                className="relative aspect-[3/1] w-full bg-[#F7F8FA] overflow-hidden cursor-zoom-in block"
                aria-label={`Zoom ${current.client} after screenshot`}
              >
                <Image
                  src={current.afterImg}
                  alt={`${current.client} Ahrefs After (${current.afterDate})`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  loading="lazy"
                  className="object-contain object-center"
                />
              </button>
            </figure>
          </div>

          {/* Bottom Case Study Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/[0.08]">
            <span className="text-xs font-mono text-[#A8B0BC]">
              Click either Ahrefs capture to inspect full metrics. Client confidential domains are redacted.
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={current.seoCaseStudyHref}
                className="px-5 py-2.5 rounded-full bg-[#D4F542] hover:bg-[#e1fb6e] text-[#0B0D10] font-mono text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Read {current.client} SEO Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href={current.webCaseStudyHref}
                className="px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-mono text-[#F8F8F5] uppercase tracking-wider transition-colors"
              >
                Web Dev Build →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden bg-[#14161A] border border-white/20 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 bg-[#0B0D10] border-b border-white/10">
              <span className="text-xs font-mono text-[#D4F542] font-semibold uppercase tracking-wider">
                {lightbox.badge}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 rounded-lg bg-white/[0.08] hover:bg-[#D4F542] text-white hover:text-[#0B0D10] transition-colors cursor-pointer"
                aria-label="Close screenshot preview"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative w-full aspect-[3/1] bg-[#F7F8FA]">
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default SeoBeforeAfterProof;
