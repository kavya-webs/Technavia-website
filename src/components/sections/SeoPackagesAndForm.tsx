"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ServiceBookingForm } from "@/components/forms/ServiceBookingForm";

interface SeoPackageTier {
  id: "Basic SEO" | "Advanced SEO" | "Enterprise SEO";
  badge: string;
  title: string;
  audience: string;
  positioning: string;
  highlights: string[];
  ctaLabel: string;
  featured?: boolean;
}

const SEO_PACKAGES: SeoPackageTier[] = [
  {
    id: "Basic SEO",
    badge: "TIER 01 · FOUNDATION",
    title: "Basic SEO",
    audience: "For Small & Local Businesses",
    positioning:
      "Stop being invisible in your local market and start getting steady free inquiries from Google.",
    highlights: [
      "Complete website SEO health & speed fix",
      "Google Business Profile & local search setup",
      "Core service / product page optimization",
      "Basic AI Search (ChatGPT & Gemini) readiness",
      "Clear monthly progress summary",
    ],
    ctaLabel: "Book Free Basic SEO Audit →",
  },
  {
    id: "Advanced SEO",
    badge: "MOST POPULAR",
    title: "Advanced SEO",
    audience: "For E-Commerce & High-Competition Businesses",
    positioning:
      "Outrank aggressive competitors on Google AND become the brand ChatGPT & Perplexity recommend.",
    highlights: [
      "Everything in Basic SEO included",
      "Full e-commerce, category & buyer-intent SEO",
      "Complete AI Search (ChatGPT, Gemini & Perplexity) optimization",
      "Direct competitor gap breakdown",
      "Conversion-focused content & FAQ hubs + live ranking tracking",
    ],
    ctaLabel: "Book Free Advanced SEO Audit →",
    featured: true,
  },
  {
    id: "Enterprise SEO",
    badge: "TIER 03 · SCALE",
    title: "Enterprise SEO",
    audience: "For Multi-Location & Established Companies",
    positioning:
      "Dominate multiple cities, regions, or national categories with a dedicated search & AI visibility engine.",
    highlights: [
      "Everything in Advanced SEO included",
      "Multi-location & national search architecture",
      "Full brand Entity Authority & off-site reputation signals",
      "Executive AI visibility monitoring across 50+ buyer prompts",
      "Custom technical integrations & priority roadmap",
    ],
    ctaLabel: "Book Enterprise Strategy Call →",
  },
];

export function SeoPackagesAndForm() {
  const [selectedPackage, setSelectedPackage] = useState<string>("Advanced SEO");

  const handleSelectPackage = (pkgName: SeoPackageTier["id"]) => {
    setSelectedPackage(pkgName);
    const el = document.getElementById("service-book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 3-Tier Package Comparison (#seo-packages) */}
      <section
        id="seo-packages"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 text-center max-w-3xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              3 CLEAR SEO &amp; AI VISIBILITY PACKAGES
            </span>
            <h2 className="text-3xl sm:text-5xl font-tight font-semibold tracking-[-0.03em] text-[#F8F8F5] leading-[1.06]">
              Pick the growth engine that fits where your business is today.
            </h2>
            <p className="text-sm sm:text-base text-[#A8B0BC] font-sans leading-relaxed">
              Every plan includes 100% ownership of your content and schema, zero long-term lock-in, and a live before-and-after benchmark.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {SEO_PACKAGES.map((pkg) => {
              const isFeatured = Boolean(pkg.featured);
              return (
                <div
                  key={pkg.id}
                  className={`relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-7 transition-all ${
                    isFeatured
                      ? "bg-[#14161A] border-2 border-[#D4F542] shadow-[0_0_40px_rgba(212,245,66,0.16)]"
                      : "bg-[#14161A]/85 border border-white/[0.12] hover:border-white/[0.25]"
                  }`}
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                      <span
                        className={`px-3 py-1 rounded-full font-mono text-[10.5px] font-semibold uppercase tracking-wider ${
                          isFeatured
                            ? "bg-[#D4F542] text-[#0B0D10]"
                            : "bg-white/[0.06] text-[#A8B0BC] border border-white/[0.1]"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      {isFeatured && (
                        <Sparkles className="w-4 h-4 text-[#D4F542] shrink-0" aria-hidden="true" />
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-[#F8F8F5]">
                        {pkg.title}
                      </h3>
                      <p className="text-xs font-mono uppercase tracking-wider text-[#D4F542]">
                        {pkg.audience}
                      </p>
                    </div>

                    <p className="text-sm text-[#F2F3EE]/85 font-sans leading-relaxed">
                      {pkg.positioning}
                    </p>

                    <ul className="flex flex-col gap-3 pt-2 border-t border-white/[0.06]">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F8F8F5]/85 font-sans leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.id)}
                    className={`w-full min-h-[48px] px-5 py-3 rounded-xl font-tight font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isFeatured
                        ? "bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] shadow-[0_0_24px_rgba(212,245,66,0.3)]"
                        : "bg-white/[0.07] hover:bg-[#D4F542] text-[#F8F8F5] hover:text-[#0B0D10] border border-white/[0.14] hover:border-[#D4F542]"
                    }`}
                  >
                    <span>{pkg.ctaLabel.replace(/\s*→$/, "")}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Subtle supporting services note */}
          <div className="rounded-2xl bg-[#14161A]/60 border border-white/[0.08] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#A8B0BC]">
            <span>
              Need a faster website to rank or an AI system to follow up on the leads we bring you?{" "}
              <strong className="text-[#F8F8F5] font-medium">We build those too.</strong>
            </span>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs shrink-0">
              <Link href="/services/web-development" className="text-[#D4F542] hover:underline">
                Web Development →
              </Link>
              <Link href="/services/ai-automations" className="text-[#D4F542] hover:underline">
                Custom AI Automations →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized 2-Step Bottom Audit Form */}
      <section
        id="service-book"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 bg-[#0B0D10] border-b border-white/[0.08]"
      >
        <div className="max-w-[1280px] mx-auto">
          <ServiceBookingForm serviceType="seo" preselectedOption={selectedPackage} />
        </div>
      </section>
    </>
  );
}

export default SeoPackagesAndForm;
