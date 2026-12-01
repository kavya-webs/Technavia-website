"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { Button } from "../ui/Button";

interface CapabilityCard {
  id: string;
  num: string;
  roleLabel: string;
  title: string;
  href: string;
  ctaLabel: string;
  tagline: string;
  bullets: string[];
  tools: string[];
  metric: string;
  metricLabel: string;
  img: string;
  imgAlt: string;
  featured?: boolean;
}

const CAPABILITIES: CapabilityCard[] = [
  {
    id: "seo",
    num: "01",
    roleLabel: "FLAGSHIP SERVICE · 3 CLEAR PACKAGES",
    title: "SEO & AI Search Visibility",
    href: "/services/seo",
    ctaLabel: "Explore Basic, Advanced & Enterprise SEO",
    tagline:
      "Stop hiding on page 3 like a showroom with no signboard. We put you at #1 on Google and inside ChatGPT, Gemini & Perplexity recommendations—in Basic, Advanced & Enterprise tiers.",
    bullets: [
      "Basic SEO: Small & local businesses",
      "Advanced SEO: E-commerce & high competition",
      "Enterprise SEO: Multi-location & established brands",
    ],
    tools: ["Google SEO", "ChatGPT Search", "Perplexity"],
    metric: "#1 TARGET",
    metricLabel: "Google & AI Search",
    img: "/images/office/seo-studio.webp",
    imgAlt: "SEO and AI Search strategist reviewing live visibility growth telemetry",
    featured: true,
  },
  {
    id: "web-development",
    num: "02",
    roleLabel: "SUPPORTING GROWTH SERVICE",
    title: "Web Development",
    href: "/services/web-development",
    ctaLabel: "Explore Web Development",
    tagline:
      "Already running ads or SEO? Don't lose half your visitors on a slow site. We build fast, clear websites & e-commerce stores designed to pair cleanly with our SEO packages.",
    bullets: [
      "Conversion UI & clear sales messaging",
      "Opens in under 1 second on mobile",
      "100% ownership with zero monthly fees",
    ],
    tools: ["E-Commerce", "Business Sites", "Mobile First"],
    metric: "< 1.0s",
    metricLabel: "Mobile Speed",
    img: "/images/case-studies/insights_4.webp",
    imgAlt: "Software engineer crafting fast conversion web interfaces at dual monitors",
  },
  {
    id: "ai-automations",
    num: "03",
    roleLabel: "SUPPORTING GROWTH SERVICE",
    title: "Custom AI Automations",
    href: "/services/ai-automations",
    ctaLabel: "Explore AI Automations",
    tagline:
      "Once your SEO and ads bring in inquiries, make sure none go cold. Our AI workflows respond, qualify, and book B2B leads in under 60 seconds—with zero per-task Zapier fees.",
    bullets: [
      "Instant reply & booking under 60s",
      "Two-way CRM sync & rep briefings",
      "Hosted on infrastructure you own",
    ],
    tools: ["CRM Sync", "WhatsApp & Email", "Lead Triage"],
    metric: "< 60s",
    metricLabel: "Lead Response Time",
    img: "/images/case-studies/insights_3.webp",
    imgAlt: "Live B2B lead notification and automated CRM dashboard workflow",
  },
];

export function WorkflowsAccordion() {
  return (
    <section className="relative w-full bg-[#0B0D10] text-[#F8F8F5] pt-24 md:pt-32 pb-28 md:pb-36 overflow-visible border-t border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 lg:px-14 flex flex-col gap-16">
        {/* Top Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <SectionLabel>CORE GROWTH LINEUP</SectionLabel>
            <h2 className="text-3xl sm:text-5xl lg:text-[62px] font-tight font-semibold tracking-[-0.04em] text-[#F8F8F5] leading-[1.03]">
              Rank #1 on Google &amp; ChatGPT first.{" "}
              <span className="text-[#D4F542]">Convert every click after.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
            <p className="text-base text-white/75 leading-relaxed font-sans max-w-md lg:text-right">
              Need a faster site to rank or an AI system to follow up on the leads we bring you? We build those too.
            </p>
            <Button href="/services" variant="ghost" hasArrow={false} hasLamp={true}>
              Compare All Services →
            </Button>
          </div>
        </div>

        {/* 3-Column Open Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-4">
          {CAPABILITIES.map((cap) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className={`relative rounded-3xl overflow-hidden p-7 sm:p-8 flex flex-col justify-between group transition-all duration-300 shadow-[0_20px_45px_rgba(0,0,0,0.5)] ${
                cap.featured
                  ? "bg-[#14161A] border-2 border-[#D4F542]/70 shadow-[0_0_35px_rgba(212,245,66,0.12)]"
                  : "bg-[#0E1116] border border-white/[0.12] hover:border-[#D4F542]/40"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Card Top: Number + Metric Badge */}
              <div className="relative z-10 flex items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <span className="font-mono text-2xl font-semibold text-[#D4F542]">{cap.num}</span>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-white/90 whitespace-nowrap shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] shrink-0" />
                  <span className="font-semibold text-[#D4F542] whitespace-nowrap inline-block">
                    {cap.metric.replace(" ", "\u00A0")}
                  </span>
                  <span className="text-white/60 whitespace-nowrap inline-block">{cap.metricLabel}</span>
                </div>
              </div>

              {/* Card Visual Preview Strip */}
              <div className="relative z-10 mt-5 h-36 sm:h-40 w-full rounded-2xl overflow-hidden border border-white/[0.08] bg-zinc-900">
                <Image
                  src={cap.img}
                  alt={cap.imgAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  loading="lazy"
                  decoding="async"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/90 via-transparent to-transparent" />
              </div>

              {/* Card Body: Role Label, Title, Copy & Bullets */}
              <div className="relative z-10 flex-1 flex flex-col gap-3.5 py-5">
                <span className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#D4F542] font-semibold">
                  {cap.roleLabel}
                </span>

                <h3 className="text-2xl sm:text-3xl font-tight font-semibold tracking-tight text-[#F8F8F5] leading-tight">
                  {cap.title}
                </h3>

                <p className="text-sm text-white/75 font-sans leading-relaxed">{cap.tagline}</p>

                <div className="flex flex-col gap-2.5 pt-2">
                  {cap.bullets.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-white/85 font-sans">
                      <span className="w-4 h-4 rounded-full bg-[#D4F542]/15 text-[#D4F542] flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                        ✓
                      </span>
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Footer */}
              <div className="relative z-10 pt-5 border-t border-white/[0.08] flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {cap.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[10px] font-mono uppercase tracking-wider text-white/60 bg-white/[0.04] px-2 py-0.5 rounded border border-white/[0.06]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <Link
                  href={cap.href}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-[#D4F542] text-[#F8F8F5] hover:text-black border border-white/[0.1] hover:border-[#D4F542] font-mono text-xs font-semibold tracking-wider transition-all flex items-center justify-between group/cta"
                >
                  <span>{cap.ctaLabel} →</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default WorkflowsAccordion;
