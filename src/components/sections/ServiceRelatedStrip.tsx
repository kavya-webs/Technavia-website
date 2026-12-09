"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";

export type ServiceGuideKey = "seo" | "web-development" | "ai-automations";

interface RelatedLinkItem {
  label: string;
  tag: string;
  href: string;
}

const SERVICE_RELATED_LINKS: Record<ServiceGuideKey, RelatedLinkItem[]> = {
  seo: [
    {
      tag: "SEO VS AI VISIBILITY",
      label: "Compare traditional SEO and AI visibility side by side",
      href: "/blogs/seo-vs-ai-visibility",
    },
    {
      tag: "ENTITY CLARITY",
      label: "Entity SEO: Increase Brand Visibility With Connected Schema",
      href: "/blogs/entity-graph-optimization-geo",
    },
    {
      tag: "AUDIT CHECKLIST",
      label: "Run Our 7-Point SEO & AI Visibility Audit Checklist",
      href: "/blogs/seo-and-ai-visibility-strategy-checklist",
    },
  ],
  "web-development": [
    {
      tag: "SPEED & UX",
      label: "Why Core Web Vitals and clarity matter for mobile visitor conversion",
      href: "/blogs/core-web-vitals-100-guide",
    },
    {
      tag: "PORTFOLIO",
      label: "Inspect Live Production & Interactive Concept Builds",
      href: "/portfolio",
    },
    {
      tag: "SEARCH GROWTH",
      label: "Explore Our Monthly Search Growth Partnership (SEO, AEO & GEO)",
      href: "/services/seo",
    },
  ],
  "ai-automations": [
    {
      tag: "LEAD HANDLING",
      label: "Why timely enquiry routing prevents warm leads from slipping away",
      href: "/blogs/automating-b2b-lead-pipeline",
    },
    {
      tag: "WORKFLOW SYSTEMS",
      label: "Designing resilient CRM & intake automations with clear error logging",
      href: "/blogs/autonomous-crm-sync-agents",
    },
    {
      tag: "HOW WE WORK",
      label: "See How Search Growth Connects With Web & Workflow Projects",
      href: "/process",
    },
  ],
};

function AdModeDetector({ onAdChange }: { onAdChange: (isAd: boolean) => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const hasAdParam =
      searchParams.get("ad") === "1" || Boolean(searchParams.get("utm_source"));
    onAdChange(hasAdParam);
  }, [searchParams, onAdChange]);

  return null;
}

/**
 * Compact 3-link internal cluster strip rendered directly below #service-book on service pages.
 */
export function ServiceRelatedStrip({ serviceType }: { serviceType: ServiceGuideKey }) {
  const [isAdMode, setIsAdMode] = useState(false);
  const links = SERVICE_RELATED_LINKS[serviceType];

  if (isAdMode) {
    return null;
  }

  return (
    <section
      aria-label="Related Guides and Process"
      className="py-10 md:py-12 px-6 md:px-10 lg:px-16 border-b border-white/[0.08] bg-[#0B0D10]"
    >
      <Suspense fallback={null}>
        <AdModeDetector onAdChange={setIsAdMode} />
      </Suspense>

      <div className="max-w-[1280px] mx-auto flex flex-col gap-5">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#A8B0BC]">
          <BookOpen className="w-3.5 h-3.5 text-[#D4F542]" />
          <span>NEXT STEPS &amp; RELATED GUIDES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="p-4 sm:p-5 rounded-2xl bg-[#14161A]/80 border border-white/[0.08] hover:border-[#D4F542]/50 hover:bg-[#14161A] transition-all flex flex-col justify-between gap-3 group"
            >
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                {item.tag}
              </span>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm sm:text-base font-tight font-medium text-[#F8F8F5] group-hover:text-[#D4F542] transition-colors leading-snug">
                  {item.label}
                </h3>
                <ArrowRight className="w-4 h-4 text-[#A8B0BC] group-hover:text-[#D4F542] group-hover:translate-x-1 transition-all shrink-0 mt-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceRelatedStrip;
