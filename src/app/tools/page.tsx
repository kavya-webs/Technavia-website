import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ToolsStack } from "@/components/sections/ToolsStack";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { TOOLS } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    absolute: "SEO Audit & AI Visibility Tool Stack | Technavia",
  },
  description:
    "Inspect the search consoles, web frameworks, structured data formats, and AI visibility audit workflows Technavia selects per engagement.",
  alternates: {
    canonical: "https://technaviatechnology.com/tools",
  },
  openGraph: {
    title: "Technology & Measurement Stack | Technavia Technology",
    description:
      "The web platforms, analytics, structured data, and automation tools Technavia uses selectively based on each client's business needs.",
    url: "https://technaviatechnology.com/tools",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Technology & Measurement Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology & Measurement Stack | Technavia Technology",
    description:
      "Web engineering, search analytics, structured data, and workflow tools matched to each client project.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function ToolsPage() {
  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Tools", item: "/tools" },
        ]}
      />
      {/* Hero */}
      <SubpageHero
        pageName="TOOLS"
        titleLine1="Selected tools,"
        titleLine2="matched to scope."
        highlightLine2={true}
        subtitle="We choose reliable web frameworks, search telemetry consoles, structured data formats, and workflow systems selectively—matched to what your business actually uses."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/book" }}
        secondaryCta={{ label: "How We Work", href: "/process" }}
        backgroundImage="/images/office/server-room-poster.webp"
        wireframeNumber="60"
        statusPills={[
          { text: "SEARCH & TELEMETRY", variant: "brass" },
          { text: "CLEAN WEB ARCHITECTURE", variant: "ghost" },
          { text: "PRACTICAL WORKFLOWS", variant: "outline" },
        ]}
      />

      {/* Detailed Tool Matrix */}
      <section className="py-24 px-6 md:px-14 max-w-[1280px] mx-auto w-full flex flex-col gap-12">
        <div className="flex flex-col gap-3">
          <SectionLabel>Core areas</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-tight font-semibold text-white">
            Platforms and tooling used selectively by scope.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TOOLS.map((tool) => (
            <div
              key={tool.id}
              className="relative p-8 sm:p-10 rounded-3xl bg-zinc-950/70 border border-white/[0.12] hover:border-white/25 backdrop-blur-md flex flex-col justify-between gap-6 transition-all group overflow-hidden"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span
                    className="text-5xl sm:text-6xl font-tight font-extralight tracking-tighter select-none pointer-events-none"
                    style={{
                      WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.22)",
                      color: "transparent",
                    }}
                  >
                    {tool.num}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-white/70 uppercase">
                    {tool.category}
                  </span>
                </div>
                <h3 className="text-3xl font-tight font-semibold text-white group-hover:text-[#D4F542] transition-colors">
                  {tool.name}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed font-sans">{tool.description}</p>
              </div>

              <div className="flex flex-col gap-2.5 pt-5 border-t border-white/[0.08]">
                <span className="text-[11px] font-mono text-[#D4F542] uppercase tracking-wider font-semibold">
                  Supported systems:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {tool.connectsTo.map((app) => (
                    <span
                      key={app}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/[0.06] text-white/90 border border-white/[0.08]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-white/40 pt-3 mt-1 border-t border-white/[0.04]">
                  <span>Used selectively by scope</span>
                  <span>Search · Web · Ops</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contextual Bridge to SEO/AI Visibility Services & Guides */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#14161A] border border-white/[0.1] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
              AUDIT &amp; VISIBILITY METHODOLOGY
            </span>
            <p className="text-sm sm:text-base text-[#A8B0BC] font-sans leading-relaxed">
              We use these diagnostic tools to run baseline SEO &amp; AI visibility audits, verify structured data, and benchmark buyer prompts across ChatGPT, Perplexity, and Gemini without guessing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/services/seo"
              className="px-5 py-2.5 rounded-xl bg-[#D4F542] text-[#0B0D10] font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#e1fa6c] transition-colors"
            >
              SEO &amp; AI Visibility Services →
            </Link>
            <Link
              href="/blogs/brand-tracking-chatgpt-perplexity-gemini"
              className="px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/[0.12] text-[#F8F8F5] hover:border-[#D4F542] font-mono text-xs uppercase tracking-wider transition-colors"
            >
              Brand Tracking Guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Embedded Connected Map */}
      <ToolsStack />
      <BookSection />
    </div>
  );
}
