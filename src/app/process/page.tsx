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
  title: "How We Work — Discovery, Foundations, Monthly Growth & Review",
  description:
    "How Technavia Technology works with clients across recurring Search Growth Partnerships (SEO, AEO & GEO) and separately scoped Website Development or AI Automation projects.",
  alternates: {
    canonical: "https://technaviatechnology.com/process",
  },
  openGraph: {
    title: "How We Work | Technavia Technology",
    description:
      "Our collaborative delivery rhythm: discovery and prioritization, technical foundations, monthly search growth execution, and transparent review.",
    url: "https://technaviatechnology.com/process",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — How We Work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How We Work | Technavia Technology",
    description:
      "How Technavia delivers monthly Search Growth Partnerships alongside separately scoped Website Development and AI Automation projects.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

export default function ProcessPage() {
  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "How We Work", item: "/process" },
        ]}
      />
      {/* Hero */}
      <SubpageHero
        pageName="HOW WE WORK"
        titleLine1="How we partner"
        titleLine2="for lasting growth."
        highlightLine2={true}
        subtitle="Technavia pairs structured monthly Search Growth Partnerships (SEO, AEO & GEO) with separately scoped Website Development and AI Workflow projects—aligned cleanly around your business goals."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/book" }}
        secondaryCta={{ label: "Explore Our Services", href: "/services" }}
        backgroundImage="/images/case-studies/night_pipeline.webp"
        wireframeNumber="05"
        statusPills={[
          { text: "DISCOVERY & PRIORITIES", variant: "brass" },
          { text: "FOUNDATIONS & EXECUTION", variant: "ghost" },
          { text: "MONTHLY SEARCH & ITERATION", variant: "outline" },
        ]}
      />

      {/* Interactive Process Widget */}
      <ProcessWidget />

      {/* Stage by Stage Detailed Roadmap */}
      <section className="py-24 px-6 md:px-8 lg:px-14 max-w-[1280px] mx-auto w-full flex flex-col gap-12">
        <div className="flex flex-col gap-3">
          <SectionLabel>Stage by stage</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-tight font-semibold text-white">
            How each stage fits together.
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
