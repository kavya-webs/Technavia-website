"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { LitDot } from "../ui/LitDot";
import { TopAuditMicroForm } from "../forms/TopAuditMicroForm";

interface HeroPin {
  id: string;
  time: string;
  event: string;
  title: string;
  desc: string;
  href: string;
  left: string;
  top: string;
  side: "r" | "l";
  lampX: number;
  lampY: number;
}

// 4 interactive SEO-first pins arranged cleanly in the upper-right sky
const HERO_PINS: HeroPin[] = [
  {
    id: "seo-flagship",
    time: "#1 SEO",
    event: "GOOGLE + CHATGPT & PERPLEXITY VISIBILITY",
    title: "SEO & AI Search Visibility",
    desc: "Flagship service with Basic, Advanced & Enterprise packages so buyers pick you first.",
    href: "/services/seo",
    left: "92%",
    top: "12%",
    side: "l",
    lampX: 92,
    lampY: 0,
  },
  {
    id: "seo-packages",
    time: "3 TIERS",
    event: "BASIC · ADVANCED · ENTERPRISE PACKAGES",
    title: "Compare 3 Clear SEO Packages",
    desc: "Choose Local Basic SEO, Competitive Advanced SEO, or Multi-Location Enterprise.",
    href: "/services/seo#seo-packages",
    left: "86%",
    top: "21%",
    side: "l",
    lampX: 86,
    lampY: 0,
  },
  {
    id: "web-dev",
    time: "SUPPORT",
    event: "SUB-SECOND CONVERSION WEBSITES",
    title: "Web Development",
    desc: "Fast, mobile-first stores and websites engineered ready to rank and convert clicks.",
    href: "/services/web-development",
    left: "93%",
    top: "30%",
    side: "l",
    lampX: 93,
    lampY: 0,
  },
  {
    id: "ai-automations",
    time: "< 60s",
    event: "INSTANT LEAD FOLLOW-UP & CRM SYNC",
    title: "Custom AI Automations",
    desc: "Capture, qualify, and follow up with every lead your SEO & ads bring in.",
    href: "/services/ai-automations",
    left: "87%",
    top: "39%",
    side: "l",
    lampX: 87,
    lampY: 0,
  },
];

export function Hero() {
  const [activePin, setActivePin] = useState<string | null>(null);
  const [hoveredPin, setHoveredPin] = useState<string | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const [isInsideHero, setIsInsideHero] = useState<boolean>(false);
  const heroRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
    if (!isInsideHero) setIsInsideHero(true);
  };

  const handleMouseLeave = () => {
    setIsInsideHero(false);
    setCursorPos(null);
    setHoveredPin(null);
  };

  const displayedPinId = hoveredPin || activePin || "seo-flagship";
  const currentPin = HERO_PINS.find((p) => p.id === displayedPinId) || HERO_PINS[0];

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsInsideHero(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[100svh] flex flex-col justify-end pt-[104px] md:pt-[118px] pb-10 md:pb-12 px-6 md:px-14 overflow-hidden bg-[#0B0D10] cursor-none"
    >
      {/* Background Custom Nano Banana Dark-Obsidian Architecture */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src="/images/brand/hero-seo-ai.webp"
          alt="Dark obsidian architectural surfaces with subtle neon-lime orbital light lines"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center scale-105 opacity-90"
        />

        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(11,13,16,0.45)_75%,rgba(11,13,16,0.92)_100%)] pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B0D10]/85 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0D10] to-transparent pointer-events-none" />
      </div>

      {/* Custom Floating Lime Cursor Pill */}
      {isInsideHero && cursorPos && (
        <div
          className="fixed pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center px-4 py-1.5 rounded-full bg-[#D4F542] text-black font-mono text-[11px] font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(212,245,66,0.45),0_0_8px_rgba(212,245,66,0.6),0_4px_16px_rgba(0,0,0,0.4)] whitespace-nowrap will-change-transform"
          style={{
            left: cursorPos.x,
            top: cursorPos.y,
          }}
        >
          RANK #1 ON GOOGLE &amp; AI
        </div>
      )}

      {/* Animated SVG Electrical Cable connected to active pin */}
      <div className="absolute inset-x-0 top-[88px] bottom-0 pointer-events-none overflow-hidden z-10 hidden lg:block">
        <svg
          className="w-full h-full pointer-events-none overflow-hidden"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <motion.path
            key={displayedPinId}
            d={`M ${currentPin.lampX} ${currentPin.lampY} Q ${(currentPin.lampX + parseFloat(currentPin.left)) / 2 + (currentPin.side === "l" ? 3 : -3)} ${(currentPin.lampY + parseFloat(currentPin.top)) / 2 - 4} ${parseFloat(currentPin.left)} ${parseFloat(currentPin.top)}`}
            fill="none"
            stroke="#D4F542"
            strokeWidth="0.25"
            strokeDasharray="0.8 0.6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.9 }}
            transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </svg>
      </div>

      {/* Interactive Pins in Upper-Right Area */}
      <div className="absolute inset-0 z-30 pointer-events-none hidden xl:block">
        {HERO_PINS.map((pin) => {
          const isExpanded = hoveredPin === pin.id || activePin === pin.id;
          const isLeft = pin.side === "l";

          return (
            <div
              key={pin.id}
              data-testid={`hero-pin-${pin.id}`}
              style={{ left: pin.left, top: pin.top }}
              onMouseEnter={() => setHoveredPin(pin.id)}
              onMouseLeave={() => setHoveredPin(null)}
              onClick={() => setActivePin(activePin === pin.id ? null : pin.id)}
              className={`absolute pointer-events-auto flex items-center gap-2.5 -translate-y-1/2 transition-opacity duration-200 ${
                isLeft ? "flex-row-reverse -translate-x-[calc(100%-7px)]" : "flex-row -translate-x-[7px]"
              }`}
            >
              <div className="relative flex-shrink-0">
                <div
                  className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                    isExpanded
                      ? "bg-[#D4F542] shadow-[0_0_0_6px_rgba(212,245,66,0.25),0_0_20px_#D4F542]"
                      : "bg-white/70 shadow-[0_0_0_4px_rgba(255,255,255,0.12)] hover:bg-white hover:scale-110"
                  }`}
                />
                {isExpanded && (
                  <span className="absolute -inset-1.5 rounded-full border border-[#D4F542] animate-ping opacity-60" />
                )}
              </div>

              <div
                className={`flex flex-col rounded-xl transition-all duration-300 backdrop-blur-md overflow-hidden ${
                  isExpanded
                    ? "bg-[#0B0D10]/95 border border-[#D4F542]/70 p-3.5 shadow-[0_16px_36px_-10px_rgba(0,0,0,0.85)] min-w-[280px] max-w-[340px]"
                    : "bg-[#0B0D10]/80 border border-white/[0.18] px-3 py-1.5 hover:border-white/40 hover:bg-[#0B0D10]/90"
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-xs font-mono tracking-wider uppercase whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542] font-semibold">{pin.time}</span>
                    <span className={isExpanded ? "text-white font-medium text-[11px]" : "text-white/80 text-[11px]"}>
                      {pin.event}
                    </span>
                  </div>
                  {isExpanded && (
                    <span className="w-6 h-1 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] flex-shrink-0" />
                  )}
                </div>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="mt-3 pt-2.5 border-t border-white/[0.1] grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 items-center"
                  >
                    <span className="text-base font-tight font-semibold tracking-tight text-white leading-tight">
                      {pin.title}
                    </span>

                    <Link
                      href={pin.href}
                      className="row-span-2 w-8 h-8 rounded-full bg-[#D4F542] text-black grid place-items-center hover:scale-110 transition-transform shadow-[0_0_12px_rgba(212,245,66,0.35)]"
                      aria-label={pin.title}
                      title={`Open ${pin.title}`}
                    >
                      <svg
                        className="w-4 h-4 -rotate-45"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M13 5l7 7-7 7" />
                      </svg>
                    </Link>

                    <span className="text-xs text-white/70 leading-snug font-sans">{pin.desc}</span>
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Two-Column Hero Content: Left Headline + Right Audit Micro-Form */}
      <div className="relative z-20 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pointer-events-none">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-4 pointer-events-auto">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] w-fit">
            <LitDot />
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#F8F8F5]/90 font-medium">
              GOOGLE SEO &middot; CHATGPT &amp; AI SEARCH VISIBILITY &middot; GROWTH SYSTEMS
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[54px] xl:text-[58px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.03]">
            When buyers ask Google or ChatGPT who to hire, make sure they{" "}
            <span className="text-[#D4F542]">pick you</span>—not your competitor.
          </h1>

          <p className="text-sm sm:text-base text-[#F8F8F5]/80 font-normal max-w-2xl leading-relaxed font-sans">
            Technavia Technology is an SEO &amp; AI Search Visibility studio. We put your business at the top of Google and inside ChatGPT, Gemini, and Perplexity recommendations—and we also build high-speed websites and AI lead automations to convert every click.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="/services/seo#seo-packages" variant="quiet">
              Explore 3 SEO Packages
            </Button>
            <Button href="#case-studies" variant="ghost" hasArrow={false} hasLamp={true} className="!h-[42px] !text-[12.5px]">
              See Case Studies ↓
            </Button>
            <Link
              href="/services"
              className="text-[12px] font-mono text-white/75 hover:text-[#D4F542] transition-colors uppercase tracking-wider flex items-center gap-1 px-2 py-1"
            >
              All Services →
            </Link>
          </div>
        </div>

        {/* Right Column: Top Free 5-Min Audit Micro-Form */}
        <div className="lg:col-span-5 pointer-events-auto w-full max-w-md lg:max-w-none mx-auto">
          <TopAuditMicroForm
            headline="Get Your Free 5-Min Google & ChatGPT Audit"
            subhead="See why competitors show up first—and the exact fixes to win page 1 and AI recommendations."
            serviceName="SEO & AI Search Visibility"
            sourcePage="/"
            submitLabel="Send My Free Audit →"
          />
        </div>
      </div>
    </section>
  );
}
