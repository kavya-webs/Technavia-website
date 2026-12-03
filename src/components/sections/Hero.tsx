"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../ui/Button";
import { LitDot } from "../ui/LitDot";
import { TopAuditMicroForm } from "../forms/TopAuditMicroForm";

export function Hero() {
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
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsInsideHero(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[100svh] flex flex-col justify-end pt-[104px] md:pt-[118px] pb-10 md:pb-12 px-6 md:px-14 overflow-hidden bg-[#0B0D10] cursor-none"
    >
      {/* Background Architectural Twilight Studio Office */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src="/images/office/hero-office.webp"
          alt="Technavia Technology dark walnut and steel-framed engineering studio at twilight"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center scale-105 opacity-95"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/92 via-[#0B0D10]/55 to-[#0B0D10]/25 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/35 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B0D10]/85 to-transparent pointer-events-none" />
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
          SEARCH GROWTH &middot; WEBSITES &middot; AI
        </div>
      )}

      {/* Main Two-Column Hero Content: Left Headline + Right Growth Goals Micro-Form */}
      <div className="relative z-20 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pointer-events-none">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col gap-4 pointer-events-auto">
          <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] w-fit">
            <LitDot />
            <span className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.12em] text-[#F8F8F5]/90 font-medium">
              SEARCH VISIBILITY &middot; BETTER WEBSITES &middot; SMARTER GROWTH SYSTEMS
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.04]">
            Get found in search. Earn trust in{" "}
            <span className="text-[#D4F542]">AI answers</span>. Turn more visits into enquiries.
          </h1>

          <p className="text-sm sm:text-base text-[#F8F8F5]/80 font-normal max-w-2xl leading-relaxed font-sans">
            Technavia Technology is a digital growth partner helping businesses grow online through recurring Search Growth Partnerships (SEO, AEO &amp; GEO), supported by conversion-focused Website Development and practical AI &amp; Workflow Automation.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="/book" variant="quiet">
              Discuss Your Growth Goals
            </Button>
            <Button href="#case-studies" variant="ghost" hasArrow={false} hasLamp={true} className="!h-[42px] !text-[12.5px]">
              View Our Work ↓
            </Button>
            <Link
              href="/services"
              className="text-[12px] font-mono text-white/75 hover:text-[#D4F542] transition-colors uppercase tracking-wider flex items-center gap-1 px-2 py-1"
            >
              Explore Our Services →
            </Link>
            <Link
              href="/pricing"
              className="text-[12px] font-mono text-[#D4F542] hover:underline transition-colors uppercase tracking-wider flex items-center gap-1 px-2 py-1"
            >
              View Pricing →
            </Link>
          </div>
        </div>

        {/* Right Column: Top Enquiry Micro-Form */}
        <div className="lg:col-span-5 pointer-events-auto w-full max-w-md lg:max-w-none mx-auto">
          <TopAuditMicroForm
            headline="Discuss Your Growth Goals"
            subhead="Share your details and optional website URL. We'll review your search visibility, website experience, and priorities directly."
            serviceName="Search Growth Partnership (SEO, AEO & GEO)"
            sourcePage="/"
            submitLabel="Discuss Your Growth Goals →"
          />
        </div>
      </div>
    </section>
  );
}
