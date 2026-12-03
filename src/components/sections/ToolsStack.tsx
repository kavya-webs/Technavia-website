"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { SectionLabel } from "../ui/SectionLabel";
import { Button } from "../ui/Button";

interface ToolCardData {
  id: string;
  num: string;
  category: string;
  name: string;
  description: string;
  connectsTo: string;
  meta: string;
}

const LEFT_TOOLS: ToolCardData[] = [
  {
    id: "architecture",
    num: "01",
    category: "WEBSITES",
    name: "Modern Web Frameworks",
    description:
      "Clean, responsive frontends built for usability, fast rendering, and straightforward team editing.",
    connectsTo: "Next.js, TypeScript, CMS Platforms",
    meta: "WEB DEVELOPMENT • PROJECT SCOPED",
  },
  {
    id: "search",
    num: "03",
    category: "SEARCH SEO",
    name: "Technical SEO & Schema",
    description:
      "Crawlable site structures, search-intent architecture, and JSON-LD structured data applied where helpful.",
    connectsTo: "Search Console, Analytics, Schema.org",
    meta: "SEARCH VISIBILITY • MONTHLY PARTNERSHIP",
  },
  {
    id: "reasoning",
    num: "05",
    category: "AI TESTING",
    name: "Consistent AI Prompt Benchmarking",
    description:
      "Periodic prompt-set checks across leading AI assistants to observe brand mentions and citations honestly over time.",
    connectsTo: "ChatGPT, Gemini, Perplexity",
    meta: "GEO MONITORING • BENCHMARKING",
  },
];

const RIGHT_TOOLS: ToolCardData[] = [
  {
    id: "visibility",
    num: "02",
    category: "AEO CLARITY",
    name: "Answer & Entity Structure",
    description:
      "Question-led content blocks and aligned business profiles making your expertise easy to summarize accurately.",
    connectsTo: "FAQ Hubs, Entity Profiles, Citations",
    meta: "ANSWER ENGINE OPTIMIZATION",
  },
  {
    id: "automation",
    num: "04",
    category: "AUTOMATION",
    name: "Workflow & CRM Connectors",
    description:
      "Practical enquiry routing, CRM syncing, and automated notifications wired around tools your business already uses.",
    connectsTo: "n8n, Webhooks, CRMs & Mailboxes",
    meta: "LEAD WORKFLOWS • PROJECT SCOPED",
  },
  {
    id: "knowledge",
    num: "06",
    category: "MEASUREMENT",
    name: "Analytics & Conversion Tracking",
    description:
      "Practical tracking of search impressions, core web vitals, and real visitor enquiries without vanity noise.",
    connectsTo: "GA4, Search Console, Event Logs",
    meta: "REPORTING • TRANSPARENT REVIEW",
  },
];

interface WirePath {
  id: string;
  d: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay: string;
}

export function ToolsStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [wires, setWires] = useState<WirePath[]>([]);

  useEffect(() => {
    const computeWires = () => {
      if (!containerRef.current || !hubRef.current) return;
      if (window.innerWidth < 1024) {
        setWires([]);
        return;
      }

      const cRect = containerRef.current.getBoundingClientRect();
      const hRect = hubRef.current.getBoundingClientRect();

      const hubLeftX = hRect.left - cRect.left;
      const hubRightX = hRect.right - cRect.left;
      const hubTopY = hRect.top - cRect.top + hRect.height * 0.22;
      const hubMidY = hRect.top - cRect.top + hRect.height * 0.5;
      const hubBotY = hRect.top - cRect.top + hRect.height * 0.78;

      const newWires: WirePath[] = [];

      // Left cards (01 CRM, 03 Inbox, 05 Docs)
      LEFT_TOOLS.forEach((tool, i) => {
        const cardEl = cardRefs.current[tool.id];
        if (!cardEl) return;
        const cardRect = cardEl.getBoundingClientRect();

        const endX = cardRect.right - cRect.left;
        const endY = cardRect.top - cRect.top + cardRect.height * 0.5;

        const startX = hubLeftX;
        const startY = i === 0 ? hubTopY : i === 1 ? hubMidY : hubBotY;

        const dx = startX - endX;
        const d =
          i === 1
            ? `M ${startX} ${startY} L ${endX} ${endY}`
            : `M ${startX} ${startY} C ${startX - dx * 0.45} ${startY}, ${
                endX + dx * 0.45
              } ${endY}, ${endX} ${endY}`;

        newWires.push({
          id: tool.id,
          d,
          startX,
          startY,
          endX,
          endY,
          delay: `${i * 0.45}s`,
        });
      });

      // Right cards (02 Invoicing, 04 Helpdesk, 06 Reporting)
      RIGHT_TOOLS.forEach((tool, i) => {
        const cardEl = cardRefs.current[tool.id];
        if (!cardEl) return;
        const cardRect = cardEl.getBoundingClientRect();

        const endX = cardRect.left - cRect.left;
        const endY = cardRect.top - cRect.top + cardRect.height * 0.5;

        const startX = hubRightX;
        const startY = i === 0 ? hubTopY : i === 1 ? hubMidY : hubBotY;

        const dx = endX - startX;
        const d =
          i === 1
            ? `M ${startX} ${startY} L ${endX} ${endY}`
            : `M ${startX} ${startY} C ${startX + dx * 0.45} ${startY}, ${
                endX - dx * 0.45
              } ${endY}, ${endX} ${endY}`;

        newWires.push({
          id: tool.id,
          d,
          startX,
          startY,
          endX,
          endY,
          delay: `${(i + 3) * 0.4}s`,
        });
      });

      setWires(newWires);
    };

    computeWires();
    window.addEventListener("resize", computeWires);
    const observer = new ResizeObserver(computeWires);
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      window.removeEventListener("resize", computeWires);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="relative w-full bg-[#0B0D10] text-[#F8F8F5] py-24 md:py-36 px-6 md:px-14 border-t border-white/[0.08] overflow-hidden">
      {/* Background Visual: Lightweight Animated Server Room Corridor GIF */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/office/server-room-under-the-hood.gif"
          alt="Enterprise dark server corridor with live telemetry rack status indicators"
          fill
          unoptimized
          sizes="100vw"
          loading="lazy"
          decoding="async"
          className="object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D10]/90 via-[#0B0D10]/35 to-[#0B0D10]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/85 via-transparent to-[#0B0D10]/85" />
      </div>

      <div className="relative z-10 max-w-[1340px] mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <SectionLabel>CAPABILITIES &amp; TOOLING</SectionLabel>
            <h2 className="text-3xl sm:text-5xl lg:text-[68px] font-tight font-semibold tracking-[-0.04em] text-[#F8F8F5] leading-[1.02]">
              Practical search &amp; web stack, <br />
              <span className="text-[#D4F542]">matched to your goals.</span>
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-5 max-w-md">
            <p className="text-base text-white/60 leading-relaxed font-sans md:text-right">
              We use search analytics, structured data, clean web architecture, and workflow tools selectively based on what your business already runs and where growth is constrained.
            </p>
            <Button href="/book" variant="ghost" hasArrow={false} hasLamp={true} className="!h-[42px] !text-xs">
              Discuss Your Growth Goals
            </Button>
          </div>
        </div>

        {/* Interactive Stack Map - 3 Columns with Horizontal Hub Rectangle & Animated Travelling Glowing Balls */}
        <div ref={containerRef} className="relative w-full my-6">
          {/* Dynamic SVG Overlay for Connecting Lines and Traveling Glowing Balls - Strictly z-0 behind cards */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible hidden lg:block"
            aria-hidden="true"
          >
            <defs>
              <filter id="ball-glow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {wires.map((w) => (
              <g key={w.id}>
                {/* Connecting thin green wire */}
                <path
                  d={w.d}
                  fill="none"
                  stroke="#D4F542"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                />

                {/* Connection dot at card */}
                <circle
                  cx={w.endX}
                  cy={w.endY}
                  r="3.5"
                  fill="#D4F542"
                  className="drop-shadow-[0_0_8px_#D4F542]"
                />

                {/* Connection dot at center hub */}
                <circle
                  cx={w.startX}
                  cy={w.startY}
                  r="2.5"
                  fill="#D4F542"
                  fillOpacity="0.8"
                />

                {/* Small green glowing ball traveling endlessly from center box to respected card */}
                <circle r="4" fill="#D4F542" filter="url(#ball-glow)">
                  <animateMotion
                    dur="2.8s"
                    repeatCount="indefinite"
                    path={w.d}
                    begin={w.delay}
                  />
                </circle>
              </g>
            ))}
          </svg>

          {/* Grid Layout: Left 3 Cards | Center Rectangle Hub | Right 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Center Hub on Mobile & Tablet: Shown prominently at top; On Desktop: centered in col-span-4 */}
            <div className="md:col-span-2 lg:col-span-4 flex items-center justify-center py-4 lg:py-6 order-first lg:order-2">
              <div
                ref={hubRef}
                className="relative z-10 w-full max-w-[340px] h-[155px] sm:h-[165px] rounded-2xl bg-[#0B0D10]/95 border border-[#D4F542] shadow-[0_0_28px_rgba(212,245,66,0.25)] flex flex-col items-center justify-center p-6 text-center backdrop-blur-2xl"
              >
                {/* Glowing neon green center bulb */}
                <span className="relative flex items-center justify-center mb-2.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#D4F542] shadow-[0_0_12px_#D4F542,0_0_24px_rgba(212,245,66,0.85)]" />
                  <span className="absolute -inset-1.5 rounded-full border border-[#D4F542] animate-ping opacity-60" />
                </span>

                <div className="text-3xl sm:text-[34px] font-tight font-bold text-white tracking-tight leading-none mb-1">
                  TECHNAVIA
                </div>

                <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4F542] font-semibold">
                  NAVIGATING THE FUTURE OF TECHNOLOGY
                </span>
              </div>
            </div>

            {/* Left Column (01 Architecture, 03 Search, 05 Reasoning) */}
            <div className="md:col-span-1 lg:col-span-4 lg:order-1 flex flex-col gap-6">
              {LEFT_TOOLS.map((tool) => (
                <div
                  key={tool.id}
                  ref={(el) => {
                    cardRefs.current[tool.id] = el;
                  }}
                  className="relative z-10 p-6 sm:p-7 rounded-2xl bg-[#14161A] border border-white/[0.12] hover:border-white/30 transition-all duration-300 backdrop-blur-md shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className="text-[#D4F542] font-semibold">{tool.num}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] text-white/80 text-[10px] uppercase tracking-wider">
                        {tool.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-tight font-semibold text-white tracking-tight mb-2">
                      {tool.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed mb-4">
                      {tool.description}
                    </p>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold mb-1">
                      CONNECTS TO
                    </div>
                    <div className="text-xs font-mono text-white/90">
                      {tool.connectsTo}
                    </div>
                    <div className="text-[10px] font-mono text-[#A8B0BC] uppercase tracking-wider mt-3 pt-3 border-t border-white/[0.08]">
                      {tool.meta}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column (02 Visibility, 04 Automation, 06 Knowledge) */}
            <div className="md:col-span-1 lg:col-span-4 lg:order-3 flex flex-col gap-6">
              {RIGHT_TOOLS.map((tool) => (
                <div
                  key={tool.id}
                  ref={(el) => {
                    cardRefs.current[tool.id] = el;
                  }}
                  className="relative z-10 p-6 sm:p-7 rounded-2xl bg-[#14161A] border border-white/[0.12] hover:border-white/30 transition-all duration-300 backdrop-blur-md shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span className="text-[#D4F542] font-semibold">{tool.num}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.08] text-white/80 text-[10px] uppercase tracking-wider">
                        {tool.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-tight font-semibold text-white tracking-tight mb-2">
                      {tool.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed mb-4">
                      {tool.description}
                    </p>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#D4F542] font-semibold mb-1">
                      CONNECTS TO
                    </div>
                    <div className="text-xs font-mono text-white/90">
                      {tool.connectsTo}
                    </div>
                    <div className="text-[10px] font-mono text-[#A8B0BC] uppercase tracking-wider mt-3 pt-3 border-t border-white/[0.08]">
                      {tool.meta}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
