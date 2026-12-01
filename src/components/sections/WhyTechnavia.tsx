"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function WhyTechnavia() {
  return (
    <section className="relative w-full bg-[#0B0D10] text-[#F8F8F5] py-20 md:py-28 px-6 md:px-8 lg:px-14 border-t border-white/[0.08]">
      <div className="max-w-[1340px] mx-auto w-full flex flex-col gap-10 lg:gap-12">
        {/* Top 2-Column: Pitch Headline + Engineering Architecture HUD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Eyebrow + Big Punchy Statement */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542]" />
              <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#D4F542] font-semibold">
                THE PROBLEM WE SOLVE
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-[52px] xl:text-[56px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.08] max-w-[660px]">
              A great business hidden on page 3 is{" "}
              <span className="text-[#D4F542]">
                a showroom with no signboard on the highway.
              </span>
            </h2>

            <p className="text-sm sm:text-base text-white/75 font-sans max-w-xl leading-relaxed mt-1">
              Most websites sit unseen on Google while ChatGPT recommends louder competitors—and warm leads wait hours for a reply. Technavia Technology puts you #1 where buyers search, plus builds the fast site and automated follow-up to close them.
            </p>
          </div>

          {/* Right Column: Dark-Tech Architecture HUD Card */}
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[540px] min-h-[330px] sm:aspect-[16/11] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#0E1116] shadow-2xl p-4 sm:p-6 flex flex-col justify-between group">
              {/* Studio Architectural Depth Layer */}
              <Image
                src="/images/office/seo-studio.webp"
                alt="Senior search strategist workstation inside Technavia Technology dark studio"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                loading="lazy"
                decoding="async"
                className="object-cover object-center opacity-25 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0B0D10]/90 via-[#0E1116]/80 to-[#0B0D10]/95 pointer-events-none" />

              {/* Glowing Accent Ring */}
              <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#D4F542]/10 blur-3xl pointer-events-none" />

              {/* Top HUD Telemetry - single line nowrap with pulsing active indicator */}
              <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-mono pb-1 border-b border-white/[0.06]">
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] animate-pulse shrink-0" />
                  <span className="text-white/85 font-medium text-[10.5px] sm:text-xs whitespace-nowrap">ENGINEERING BUS ONLINE</span>
                </div>
                <span className="text-[#A8B0BC] uppercase tracking-widest text-[9px] sm:text-[10px] shrink-0 whitespace-nowrap">NEXT.JS · GEO · N8N</span>
              </div>

              {/* Center Architecture Blueprint Nodes - Responsive Grid for Mobile (Stacked) and Tablet/Desktop (3-Col) */}
              <div className="relative z-10 my-auto grid grid-cols-1 sm:grid-cols-3 gap-3 py-3 sm:py-4">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-[#D4F542]">01 · SPEED</span>
                  <span className="text-sm font-tight font-bold text-white whitespace-nowrap">&lt; 1.0s LCP</span>
                  <span className="text-[11px] font-sans text-white/50 leading-tight">Edge Pre-rendered</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-[#D4F542]/30 flex flex-col gap-1 shadow-[0_0_20px_rgba(212,245,66,0.1)]">
                  <span className="text-[10px] font-mono text-[#D4F542]">02 · ENTITY</span>
                  <span className="text-sm font-tight font-bold text-white whitespace-nowrap">AEO / GEO</span>
                  <span className="text-[11px] font-sans text-white/50 leading-tight">ChatGPT & Perplexity</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] flex flex-col gap-1">
                  <span className="text-[10px] font-mono text-[#D4F542]">03 · OPS</span>
                  <span className="text-sm font-tight font-bold text-white whitespace-nowrap">&lt; 60s Lead</span>
                  <span className="text-[11px] font-sans text-white/50 leading-tight">CRM Synced</span>
                </div>
              </div>

              {/* Floating Pill on photo: 100/100 CORE WEB VITALS */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.08]">
                <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-[#0B0D10]/90 border border-white/[0.16] backdrop-blur-md">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542] shadow-[0_0_10px_#D4F542]" />
                  <span className="text-[11px] sm:text-xs font-mono tracking-wider uppercase text-white/90 whitespace-nowrap">
                    <strong className="text-[#D4F542] font-semibold mr-1">95+</strong>
                    CORE WEB VITALS
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-mono text-white/50 uppercase whitespace-nowrap">21-DAY SPRINT (5D WEB + 16D SEO)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Stat Metrics Row - Tighter Desktop Padding */}
        <div className="w-full pt-2">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Stat 1: 21 Days */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                01
              </span>
              <div className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                21 Days
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                5 days for website + 16 days for SEO (21 days total)
              </p>
            </div>

            {/* Stat 2: < 1.0s */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                02
              </span>
              <div className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                &lt; 1.0s
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                Mobile load speed target (Core Web Vitals green)
              </p>
            </div>

            {/* Stat 3: < 60 sec */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                03
              </span>
              <div className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                &lt; 60 sec
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                Automated lead response & CRM qualification
              </p>
            </div>

            {/* Stat 4: 2 Hours */}
            <div className="flex flex-col border-t border-white/[0.14] pt-4">
              <span className="text-xs font-mono text-[#D4F542] font-semibold mb-3">
                04
              </span>
              <div className="text-3xl sm:text-5xl lg:text-[54px] font-tight font-semibold tracking-tight text-[#F8F8F5] leading-none mb-2">
                2 Hours
              </div>
              <p className="text-xs sm:text-sm text-white/60 font-sans tracking-normal leading-snug">
                Total founder input required—done-for-you build
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
