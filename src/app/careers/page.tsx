import React from "react";
import { Metadata } from "next";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Careers — Search Strategists, Web Builders & Automation Talent",
  description:
    "Explore opportunities with Technavia Technology in Surat, India and remote roles across SEO, AEO/GEO strategy, conversion web development, and practical workflow automation.",
  alternates: {
    canonical: "https://technaviatechnology.com/careers",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Careers at Technavia Technology — Search, Web & AI Systems",
    description:
      "Work on practical search growth partnerships, clear conversion websites, and reliable workflow automation for Indian and global businesses.",
    url: "https://technaviatechnology.com/careers",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Careers & Opportunities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Technavia Technology",
    description:
      "Opportunities across SEO, AEO/GEO, web development, and business workflow automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

interface RoleItem {
  num: string;
  title: string;
  team: string;
  location: string;
  tags: string[];
  description: string;
  outcomes: string;
}

const ROLES: RoleItem[] = [
  {
    num: "01",
    title: "SEO, AEO & GEO Strategist",
    team: "Search Growth · Full-time",
    location: "Surat, India / Remote",
    tags: ["Technical SEO", "AEO & GEO", "Search Intent", "Content Strategy", "Analytics"],
    description:
      "Lead keyword research, technical audits, on-page structure, entity clarity, ethical outreach planning, and clear monthly search reporting for client partnerships.",
    outcomes:
      "Turn complex site issues and buyer questions into practical monthly execution roadmaps.",
  },
  {
    num: "02",
    title: "Web Developer (Conversion & Technical SEO)",
    team: "Web Development · Full-time",
    location: "Surat, India / Remote",
    tags: ["Next.js", "TypeScript", "Core Web Vitals", "CMS", "UI/UX"],
    description:
      "Build responsive, fast-loading websites and storefronts structured cleanly for user conversion, clear copy presentation, and technical search health.",
    outcomes:
      "Ship accessible, clean web builds that support search teams cleanly.",
  },
  {
    num: "03",
    title: "Workflow & Automation Specialist",
    team: "Growth Systems · Project / Full-time",
    location: "Surat, India / Remote",
    tags: ["n8n", "Webhooks", "CRM Integration", "Error Handling", "TypeScript"],
    description:
      "Connect website forms, notifications, email/WhatsApp handoffs, and CRMs cleanly—documenting integrations and alerts reliably.",
    outcomes:
      "Eliminate manual enquiry copy-pasting for client teams with transparent logging.",
  },
];

const PRINCIPLES = [
  {
    num: "01",
    title: "Plain-English Ownership",
    description:
      "Every deliverable is documented and explained without hiding behind obscure jargon.",
  },
  {
    num: "02",
    title: "Measured Execution",
    description:
      "We prefer consistent technical improvements and honest feedback over flashy one-week hacks.",
  },
  {
    num: "03",
    title: "Focused Collaboration",
    description:
      "Direct communication across search strategists, web builders, and client stakeholders keeps work moving cleanly.",
  },
];

export default function CareersPage() {
  return (
    <div className="flex flex-col w-full">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Careers", item: "/careers" },
        ]}
      />
      {/* Subpage Hero with Dusk Photography & Masked Split-Line Animation */}
      <SubpageHero
        pageName="Careers"
        parentCrumb={{ label: "About", href: "/about" }}
        titleLine1="Work you can"
        titleLine2="point at."
        subtitle="We build silent infrastructure for growing teams. Small headcount, high leverage, zero busywork."
        backgroundImage="/images/industries/agencies.webp"
        wireframeNumber="03"
        statusPills={[
          { text: "3 OPEN ROLES", variant: "brass" },
          { text: "REMOTE-FIRST · WORLDWIDE", variant: "ghost" },
          { text: "PRODUCTION FROM WEEK 1", variant: "outline" },
        ]}
      />

      {/* Open Roles Section with Interactive Cards */}
      <section className="py-20 md:py-28 px-6 md:px-14 max-w-[1280px] mx-auto w-full flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <SectionLabel>Open roles</SectionLabel>
            <h2 className="text-3xl sm:text-5xl font-tight font-semibold tracking-[-0.03em] text-[#F8F8F5]">
              Three roles open on the night shift.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 max-w-md font-sans leading-relaxed md:text-right">
            Competitive salary, profit share on running retainers, remote setup allowance and full
            autonomy on your schedule.
          </p>
        </div>

        {/* 3 Interactive Role Cards */}
        <div className="flex flex-col gap-6">
          {ROLES.map((role) => (
            <div
              key={role.num}
              className="relative rounded-3xl p-8 sm:p-10 bg-zinc-950/80 border border-white/[0.12] hover:border-[#D4F542]/50 backdrop-blur-xl shadow-[0_16px_40px_rgba(0,0,0,0.6)] flex flex-col lg:flex-row lg:items-center justify-between gap-8 transition-all duration-300 group overflow-hidden"
            >
              {/* Background Decorative Wireframe Numeral */}
              <div className="absolute right-6 sm:right-10 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-20 group-hover:opacity-35 transition-opacity">
                <span
                  className="text-8xl sm:text-9xl font-tight font-extralight tracking-tighter"
                  style={{
                    WebkitTextStroke: "1.5px rgba(255, 255, 255, 0.25)",
                    color: "transparent",
                  }}
                >
                  {role.num}
                </span>
              </div>

              {/* Role Details */}
              <div className="relative z-10 flex flex-col gap-4 max-w-2xl">
                {/* Meta Row */}
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-full bg-[#D4F542]/10 border border-[#D4F542]/30 text-[#D4F542] font-semibold">
                    ROLE {role.num}
                  </span>
                  <span className="text-white/60">{role.team}</span>
                  <span className="text-white/30">·</span>
                  <span className="text-white/60">{role.location}</span>
                </div>

                {/* Role Title */}
                <h3 className="text-2xl sm:text-4xl font-tight font-bold text-white group-hover:text-[#D4F542] transition-colors tracking-tight">
                  {role.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-white/70 leading-relaxed font-sans">
                  {role.description}
                </p>

                {/* Key Outcome */}
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-sans text-white/80 flex items-start gap-2">
                  <span className="text-[#D4F542] font-mono font-bold">Key mission:</span>
                  <span>{role.outcomes}</span>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {role.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs font-mono text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="relative z-10 flex lg:flex-col items-center lg:items-end justify-between lg:justify-center gap-4 flex-shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/[0.08]">
                <a
                  href={`mailto:inquiry@technaviatechnology.com?subject=Application:%20${encodeURIComponent(
                    role.title
                  )}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-black hover:bg-[#D4F542] font-tight font-bold text-xs uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(212,245,66,0.4)] whitespace-nowrap"
                >
                  <span>Apply for role</span>
                  <span className="text-sm font-bold">→</span>
                </a>
                <span className="text-[11px] font-mono text-[#A8B0BC]">Direct portfolio &amp; work review</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 md:py-24 px-6 md:px-14 max-w-[1280px] mx-auto w-full border-t border-white/[0.08] flex flex-col gap-12">
        <div className="flex flex-col gap-3">
          <SectionLabel>Culture & Engineering</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-tight font-semibold text-white">
            How the team builds.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRINCIPLES.map((item) => (
            <div
              key={item.num}
              className="p-8 rounded-3xl bg-zinc-950/70 border border-white/[0.1] backdrop-blur-md flex flex-col gap-4"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-[#D4F542]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542]" />
                <span>{item.num}</span>
              </div>
              <h4 className="text-2xl font-tight font-semibold text-white">{item.title}</h4>
              <p className="text-sm text-white/70 leading-relaxed font-sans">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Book Call Section */}
      <BookSection />
    </div>
  );
}
