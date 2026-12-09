"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "../ui/Button";
import { TechnaviaLogo } from "../ui/TechnaviaLogo";

export function Footer() {
  const [logoHovered, setLogoHovered] = useState(false);
  const pathname = usePathname();

  if (pathname?.startsWith("/lp")) {
    return null;
  }

  return (
    <footer className="relative w-full bg-[#07080A] text-[#F8F8F5] flex flex-col justify-between pt-16 pb-12 px-6 md:px-8 lg:px-14 z-20 border-t border-white/[0.08]">
      <div className="max-w-[1280px] w-full mx-auto flex flex-col justify-between gap-12">
        {/* Top Row: Headline & Navigation Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Headline & CTA */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-tight font-semibold tracking-[-0.04em] text-[#F8F8F5] leading-[0.98]">
                Get found in search. <br />
                <span className="text-[#D4F542]">Earn trust in AI answers.</span>
              </h2>

              <div>
                <Button href="/book" variant="solid">
                  Discuss Your Growth Goals
                </Button>
              </div>
            </div>

            {/* Right Links Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {/* Col 1: Services */}
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#A8B0BC] border-b border-white/[0.08] pb-2">
                  SERVICES
                </span>
                <ul className="flex flex-col gap-2.5 text-sm font-medium text-white/80 font-sans">
                  <li>
                    <Link
                      href="/services"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      All Services
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/pricing"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/seo"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Search Growth Partnership
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/web-development"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Website Development
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/ai-automations"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      AI &amp; Workflow Automation
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 2: Company */}
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#A8B0BC] border-b border-white/[0.08] pb-2">
                  COMPANY &amp; WORK
                </span>
                <ul className="flex flex-col gap-2.5 text-sm font-medium text-white/80 font-sans">
                  <li>
                    <Link
                      href="/results"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Selected Work
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/case-studies"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Case Studies
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/portfolio"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/process"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      How We Work
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/tools"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Tools &amp; Stack
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/industries"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Industries
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blogs"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Insights &amp; Guides
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/faq"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Col 3: Contact */}
              <div className="col-span-2 sm:col-span-1 flex flex-col gap-3">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#A8B0BC] border-b border-white/[0.08] pb-2">
                  CONTACT
                </span>
                <div className="flex flex-col gap-2.5 text-sm text-white/80 font-sans">
                  <a
                    href="mailto:inquiry@technaviatechnology.com"
                    className="hover:text-[#D4F542] transition-colors whitespace-nowrap font-medium"
                  >
                    inquiry@technaviatechnology.com
                  </a>
                  <a
                    href="tel:+917048617190"
                    className="text-xs font-mono text-white/75 hover:text-[#D4F542] transition-colors whitespace-nowrap"
                  >
                    +91 7048617190
                  </a>
                  <span className="text-xs font-mono text-white/50">
                    Surat, Gujarat, India (IST / UTC+5:30)
                  </span>
                  <div className="flex items-center gap-3 pt-2 text-xs font-mono font-bold tracking-wider uppercase text-white/70">
                    <a
                      href="https://www.instagram.com/technavia/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      INSTAGRAM
                    </a>
                    <span>·</span>
                    <a
                      href="https://www.pinterest.com/technaviatechnology/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#D4F542] transition-colors"
                    >
                      PINTEREST
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Giant Row: Giant TECHNAVIA Logo Card with Green Slide Hover + Telemetry Widget */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch my-auto">
            {/* Giant Logo Card with sliding green block hover effect */}
            <div
              onMouseEnter={() => setLogoHovered(true)}
              onMouseLeave={() => setLogoHovered(false)}
              onClick={() => setLogoHovered(!logoHovered)}
              className="lg:col-span-8 relative overflow-hidden rounded-[24px] sm:rounded-[36px] border border-white/[0.12] bg-[#0E1116] px-5 sm:px-8 lg:px-12 py-5 sm:py-7 lg:py-8 flex items-center cursor-pointer select-none group"
            >
              {/* Base Layer: White text & Lime 6-node network icon */}
              <div className="flex items-center select-none py-1 sm:py-2">
                <TechnaviaLogo
                  variant="horizontal"
                  symbolSize={42}
                  wordmarkHeight={26}
                  className="max-w-full sm:hidden"
                />
                <TechnaviaLogo
                  variant="horizontal"
                  symbolSize={58}
                  wordmarkHeight={38}
                  className="max-w-full hidden sm:flex"
                />
              </div>

              {/* Sliding Neon Lime Green Box Overlay Layer */}
              <motion.div
                className="absolute inset-0 bg-[#D4F542] flex items-center px-5 sm:px-8 lg:px-12 py-5 sm:py-7 lg:py-8 overflow-hidden pointer-events-none"
                initial={false}
                animate={{
                  clipPath: logoHovered
                    ? "inset(0% 0% 0% 0%)"
                    : "inset(0% 100% 0% 0%)",
                }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center select-none py-1 sm:py-2">
                  <TechnaviaLogo
                    variant="horizontal"
                    symbolSize={42}
                    wordmarkHeight={26}
                    symbolColor="#000000"
                    wordmarkColor="#000000"
                    className="max-w-full sm:hidden"
                  />
                  <TechnaviaLogo
                    variant="horizontal"
                    symbolSize={58}
                    wordmarkHeight={38}
                    symbolColor="#000000"
                    wordmarkColor="#000000"
                    className="max-w-full hidden sm:flex"
                  />
                </div>
              </motion.div>
            </div>

            {/* Live Operational Status Widget Card */}
            <div className="lg:col-span-4 relative rounded-[28px] sm:rounded-[36px] overflow-hidden border border-white/[0.12] bg-[#0E1116] flex flex-col justify-between p-6 min-h-[140px] sm:min-h-[160px]">
              {/* Dark-Tech Circuit / Grid Background Pattern */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="footer-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="#D4F542" />
                      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#footer-grid)" />
                </svg>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/60 to-transparent pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-white/50">
                <span className="uppercase tracking-widest text-[10px]">TECHNAVIA DESK</span>
                <span className="text-[#D4F542] text-[10px] font-bold tracking-wider">SURAT, INDIA HQ</span>
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs font-mono pt-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D4F542] shadow-[0_0_10px_#D4F542] animate-pulse" />
                  <span className="text-white font-medium">
                    India &amp; International Clients
                  </span>
                </div>
                <span className="text-[#D4F542] text-[11px] font-bold tracking-wider hidden sm:inline">
                  SEARCH · WEB · AI
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/[0.08] text-xs font-mono text-white/50">
            <div className="flex flex-wrap items-center gap-6">
              <span>© 2026 Technavia Technology</span>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/cookies" className="hover:text-white transition-colors">
                Cookies
              </Link>
            </div>

            <div className="text-[#A8B0BC] uppercase tracking-widest text-[11px]">
              SEARCH VISIBILITY · BETTER WEBSITES · SMARTER GROWTH SYSTEMS
            </div>
          </div>
        </div>
    </footer>
  );
}
