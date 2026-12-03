"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { ServiceBookingForm } from "@/components/forms/ServiceBookingForm";

interface PartnershipPillar {
  id: string;
  badge: string;
  title: string;
  audience: string;
  positioning: string;
  highlights: string[];
  ctaLabel: string;
  formOption: string;
  featured?: boolean;
}

const PARTNERSHIP_PILLARS: PartnershipPillar[] = [
  {
    id: "seo-foundations",
    badge: "PILLAR 01 · TRADITIONAL & TECHNICAL SEO",
    title: "Technical Health & Search Intent",
    audience: "Google Search Visibility",
    positioning:
      "Strengthen how search engines crawl, understand, and match your website to genuine buyer searches across your core markets.",
    highlights: [
      "Technical SEO audits, indexation hygiene & speed improvements",
      "Keyword & search-intent research focused on commercial queries",
      "Competitor gap analysis & priority page structure",
      "On-page optimization, clear headings & internal linking",
      "Analytics, conversion review & monthly progress tracking",
    ],
    ctaLabel: "Discuss Your Growth Goals",
    formOption: "Established Business Website",
  },
  {
    id: "aeo-geo",
    badge: "PILLAR 02 · AEO & GEO VISIBILITY",
    title: "AI Search & Entity Clarity",
    audience: "ChatGPT, Gemini & Perplexity Context",
    positioning:
      "Make it clear who your business serves, what you offer, and why buyers trust you across direct answer engines and generative summaries.",
    highlights: [
      "AEO question-led content blocks & FAQ structure",
      "GEO brand & entity consistency across site and key profiles",
      "Appropriate Schema.org structured data implementation",
      "Consistent prompt-set testing monitored over time",
      "Honest guidance without artificial ranking promises",
    ],
    ctaLabel: "Discuss Your Growth Goals",
    formOption: "E-Commerce Store",
    featured: true,
  },
  {
    id: "authority-growth",
    badge: "PILLAR 03 · AUTHORITY & CONTENT GROWTH",
    title: "Content, Backlinks & Iteration",
    audience: "Customized Monthly Scope",
    positioning:
      "Ongoing strategy calibrated each month around your market competition, website state, target regions, and business priorities.",
    highlights: [
      "Relevant, ethical backlink acquisition & authority building",
      "Content roadmap & service/category page improvements",
      "Multi-market or regional search expansion as needed",
      "Monthly reporting tied to leads, enquiries & visibility",
      "Optional coordination with web dev or automation projects",
    ],
    ctaLabel: "Discuss Your Growth Goals",
    formOption: "Multi-Location or Regional",
  },
];

export function SeoPackagesAndForm() {
  const [selectedFocus, setSelectedFocus] = useState<string>("Established Business Website");

  const handleSelectFocus = (option: string) => {
    setSelectedFocus(option);
    const el = document.getElementById("service-book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Flagship Monthly Search Growth Partnership Scope (#seo-packages) */}
      <section
        id="seo-packages"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 text-center max-w-3xl mx-auto">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              SEARCH GROWTH PARTNERSHIP · FROM ₹25,000 / MONTH
            </span>
            <h2 className="text-3xl sm:text-5xl font-tight font-semibold tracking-[-0.03em] text-[#F8F8F5] leading-[1.06]">
              Focused monthly SEO, AEO &amp; GEO calibrated to your business goals.
            </h2>
            <p className="text-sm sm:text-base text-[#A8B0BC] font-sans leading-relaxed">
              Our flagship monthly plans—Search Visibility (₹25,000/month) and Growth &amp; Conversion (₹35,000/month)—deliver structured technical execution, AEO, GEO, and transparent monthly reporting tailored to your agreed scope.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {PARTNERSHIP_PILLARS.map((pkg) => {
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
                    onClick={() => handleSelectFocus(pkg.formOption)}
                    className={`w-full min-h-[48px] px-5 py-3 rounded-xl font-tight font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isFeatured
                        ? "bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] shadow-[0_0_24px_rgba(212,245,66,0.3)]"
                        : "bg-white/[0.07] hover:bg-[#D4F542] text-[#F8F8F5] hover:text-[#0B0D10] border border-white/[0.14] hover:border-[#D4F542]"
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Separately Scoped Supporting Services Note */}
          <div className="rounded-2xl bg-[#14161A]/60 border border-white/[0.08] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#A8B0BC]">
            <span>
              Want transparent monthly pricing or custom project scoping?{" "}
              <strong className="text-[#F8F8F5] font-medium">Search Visibility starts at ₹25,000/month and Growth &amp; Conversion at ₹35,000/month.</strong>
            </span>
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs shrink-0">
              <Link href="/pricing" className="text-[#D4F542] hover:underline font-semibold">
                View Full Pricing →
              </Link>
              <Link href="/services/web-development" className="text-white/80 hover:text-[#D4F542]">
                Website Development →
              </Link>
              <Link href="/services/ai-automations" className="text-white/80 hover:text-[#D4F542]">
                AI Automation →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized 2-Step Partnership Brief Form */}
      <section
        id="service-book"
        className="py-20 md:py-28 px-6 md:px-10 lg:px-16 bg-[#0B0D10] border-b border-white/[0.08]"
      >
        <div className="max-w-[1280px] mx-auto">
          <ServiceBookingForm serviceType="seo" preselectedOption={selectedFocus} />
        </div>
      </section>
    </>
  );
}

export default SeoPackagesAndForm;
