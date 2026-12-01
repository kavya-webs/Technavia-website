import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProcessSection as ProcessWidget } from "@/components/sections/ProcessSection";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { PROCESS_STEPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "21-Day Process (5-Day Web + 16-Day SEO) — From Audit to Launch",
  description:
    "5 days for website + 16 days for SEO (21 days total). Our 5-stage sprint methodology: from rapid 5-day Next.js build to deep technical SEO, LLM citation graphs, and AI pipeline automation.",
  alternates: {
    canonical: "https://technaviatechnology.com/process",
  },
  openGraph: {
    title: "21-Day Process (5-Day Web + 16-Day SEO) — From Audit to Launch | Technavia Technology",
    description:
      "5 days for website + 16 days for SEO (21 days total). Our 5-stage sprint methodology: from rapid 5-day Next.js build to deep technical SEO, LLM citation graphs, and AI pipeline automation.",
    url: "https://technaviatechnology.com/process",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — 21-Day Engineering Process (5-Day Web + 16-Day SEO)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "21-Day Process (5-Day Web + 16-Day SEO) — From Audit to Launch | Technavia Technology",
    description:
      "5 days for website + 16 days for SEO (21 days total). Our 5-stage sprint methodology: from rapid 5-day Next.js build to deep technical SEO, LLM citation graphs, and AI pipeline automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function ProcessPage() {
  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Process", item: "/process" },
        ]}
      />
      {/* Hero */}
      <SubpageHero
        pageName="PROCESS"
        titleLine1="From invisible"
        titleLine2="to #1 recommended."
        highlightLine2={true}
        subtitle="Our 21-day sprint puts your business on page 1 of Google and inside ChatGPT recommendations—plus tunes page speed and automated follow-up with zero wasted time."
        primaryCta={{ label: "Get Free 5-Min Audit", href: "/book" }}
        secondaryCta={{ label: "Explore 3 SEO Packages", href: "/services/seo" }}
        backgroundImage="/images/case-studies/night_pipeline.webp"
        wireframeNumber="05"
        statusPills={[
          { text: "21-DAY SEARCH SPRINT", variant: "brass" },
          { text: "GOOGLE + CHATGPT + PERPLEXITY", variant: "ghost" },
          { text: "< 2H CLIENT TIME NEEDED", variant: "outline" },
        ]}
      />

      {/* Interactive Process Widget */}
      <ProcessWidget />

      {/* Week by Week Detailed Roadmap */}
      <section className="py-24 px-6 md:px-8 lg:px-14 max-w-[1280px] mx-auto w-full flex flex-col gap-12">
        <div className="flex flex-col gap-3">
          <SectionLabel>Week by week</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-tight font-semibold text-white">
            What each week needs from you.
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.1] border-y border-white/[0.1]">
          {PROCESS_STEPS.map((s) => (
            <div key={s.step} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-3 flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <span
                    className="text-4xl sm:text-5xl font-tight font-extralight tracking-tighter select-none pointer-events-none"
                    style={{
                      WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.22)",
                      color: "transparent",
                    }}
                  >
                    {s.step}
                  </span>
                  <span className="text-xs font-mono text-[#D4F542]">{s.week}</span>
                </div>
                <span className="text-2xl sm:text-3xl font-tight font-semibold text-white mt-1">
                  Step {s.step} · {s.title}
                </span>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-3">
                <h4 className="text-xl font-tight font-semibold text-white/90">{s.headline}</h4>
                <p className="text-sm text-white/70 leading-relaxed font-sans">{s.description}</p>
              </div>

              <div className="lg:col-span-3 p-4 rounded-xl bg-zinc-900/60 border border-white/[0.08] text-xs font-mono text-white/60">
                <span className="text-[#D4F542] uppercase block mb-1">Your role:</span>
                {s.clientRole}
              </div>
            </div>
          ))}
        </div>
      </section>

      <BookSection />
    </div>
  );
}
