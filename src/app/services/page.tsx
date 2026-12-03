import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { SubpageHero } from "@/components/sections/SubpageHero";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { BookSection } from "@/components/sections/BookSection";
import { ServiceJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Services — Search Growth Partnership, Websites & AI Automation",
  description:
    "Explore Technavia Technology's flagship monthly Search Growth Partnership (SEO, AEO & GEO), plus separately scoped Website Development & Optimization and AI & Workflow Automation.",
  alternates: {
    canonical: "https://technaviatechnology.com/services",
  },
  openGraph: {
    title: "Services — Search Growth Partnership, Websites & AI Automation | Technavia Technology",
    description:
      "Flagship monthly Search Growth Partnership combining SEO, AEO & GEO—plus separately scoped Website Development and AI & Workflow Automation.",
    url: "https://technaviatechnology.com/services",
    type: "website",
    images: [
      {
        url: "https://technaviatechnology.com/images/technavia/Banner-1.png",
        width: 1200,
        height: 630,
        alt: "Technavia Technology — Search Visibility, Websites & Growth Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services — Search Growth Partnership, Websites & AI Automation | Technavia Technology",
    description:
      "Monthly Search Growth Partnerships (SEO, AEO & GEO) plus separately scoped Website Development and AI & Workflow Automation.",
    images: ["https://technaviatechnology.com/images/technavia/Banner-1.png"],
  },
};

const SERVICES_DATA = [
  {
    id: "seo",
    num: "01",
    title: "Search Growth Partnership",
    tagline: "Flagship monthly SEO, AEO & GEO programme tailored to your market, competition, and website.",
    href: "/services/seo",
    ctaLabel: "Explore Search Growth Partnership",
    deliverables: [
      "Technical SEO, keyword intent & competitor gap strategy",
      "On-page optimization, content improvements & internal linking",
      "Ethical authority building & relevant backlink outreach",
      "AEO question hubs, GEO entity clarity & structured data",
      "Consistent AI prompt-set checks & monthly performance reviews",
    ],
    timeline: "Monthly Partnership · Flagship",
    metric: "SEO · AEO · GEO",
    metricLabel: "Core Growth Focus",
  },
  {
    id: "web-development",
    num: "02",
    title: "Website Development & Optimization",
    tagline: "Separately scoped project work for fast, mobile-usable websites engineered to explain and convert.",
    href: "/services/web-development",
    ctaLabel: "Explore Website Development",
    deliverables: [
      "Clear messaging hierarchy & conversion-focused UX flows",
      "Practical speed & Core Web Vitals optimization across mobile & desktop",
      "Search-friendly structure that supports ongoing SEO growth",
      "Clean handover documentation & team editing guidance",
      "Full client ownership of website code, domain & content",
    ],
    timeline: "Scoped Project · Supporting",
    metric: "SPEED & UX",
    metricLabel: "Conversion Focus",
  },
  {
    id: "ai-automations",
    num: "03",
    title: "AI & Workflow Automation",
    tagline: "Project-scoped lead routing, CRM syncing, and follow-up systems—with optional ongoing support.",
    href: "/services/ai-automations",
    ctaLabel: "Explore AI & Workflow Automation",
    deliverables: [
      "Prompt inbound enquiry notifications & structured intake routing",
      "Clean CRM updates, status syncing & lead tracking",
      "Practical triage workflows so enquiries don't get lost in inboxes",
      "Error logging & alerts wired into tools your team uses",
      "Separately scoped delivery with optional maintenance support",
    ],
    timeline: "Scoped Project · Supporting",
    metric: "OPS & CRM",
    metricLabel: "Workflow Clarity",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full bg-[#0B0D10] text-[#F8F8F5]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Services", item: "/services" },
        ]}
      />
      <ServiceJsonLd
        name="Technavia Technology Growth Services"
        description="Flagship monthly Search Growth Partnership (SEO, AEO & GEO) plus separately scoped Website Development & Optimization and AI & Workflow Automation."
        url="https://technaviatechnology.com/services"
        serviceType="SEO, AEO, GEO, Website Development & AI Automation"
      />

      {/* Subpage Hero */}
      <SubpageHero
        pageName="SERVICES"
        titleLine1="Search visibility first."
        titleLine2="Built to convert."
        highlightLine2={true}
        subtitle="Technavia leads with an ongoing Search Growth Partnership combining SEO, AEO, and GEO. When a stronger website or cleaner lead workflow makes sense, we scope Website Development and AI Automation separately to support your goals."
        primaryCta={{ label: "Discuss Your Growth Goals", href: "/book" }}
        secondaryCta={{ label: "See Search Growth Details", href: "/services/seo" }}
        backgroundImage="/images/office/hero-office.webp"
        wireframeNumber="03"
        statusPills={[
          { text: "SEARCH GROWTH PARTNERSHIP (MONTHLY)", variant: "brass" },
          { text: "WEBSITE DEVELOPMENT (PROJECT-SCOPED)", variant: "ghost" },
          { text: "AI & WORKFLOW AUTOMATION (PROJECT-SCOPED)", variant: "outline" },
        ]}
      />

      {/* Services Grid Section */}
      <section className="py-24 md:py-32 px-6 md:px-8 lg:px-14 max-w-[1280px] mx-auto w-full">
        <div className="flex flex-col gap-16">
          <div className="flex flex-col gap-4 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
              FOUR CONNECTED CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-tight font-semibold text-white tracking-tight leading-[1.05]">
              One unified growth partner—tailored cleanly to your priorities.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {SERVICES_DATA.map((srv) => (
              <div
                key={srv.id}
                className="rounded-3xl bg-[#0E1116] border border-white/[0.12] p-8 flex flex-col justify-between group hover:border-[#D4F542]/40 transition-all duration-300 shadow-[0_20px_45px_rgba(0,0,0,0.5)]"
              >
                <div className="flex flex-col gap-6">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08]">
                    <span className="font-mono text-2xl font-bold text-[#D4F542]">
                      {srv.num}
                    </span>
                    <div className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-white/90 whitespace-nowrap shrink-0">
                      <strong className="text-[#D4F542] mr-1 whitespace-nowrap">{srv.metric}</strong> <span className="whitespace-nowrap">{srv.metricLabel}</span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div className="flex flex-col gap-3">
                    <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-white leading-tight">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-white/70 font-sans leading-relaxed">
                      {srv.tagline}
                    </p>
                  </div>

                  {/* Deliverables List */}
                  <div className="flex flex-col gap-2.5 pt-4 border-t border-white/[0.08]">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                      CORE DELIVERABLES:
                    </span>
                    {srv.deliverables.map((del, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-white/85 font-sans">
                        <span className="w-4 h-4 rounded-full bg-[#D4F542]/15 text-[#D4F542] flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Link CTA */}
                <div className="pt-8 mt-6 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <span className="text-xs font-mono text-white/40">{srv.timeline}</span>
                  <Link
                    href={srv.href}
                    className="group/btn inline-flex items-center gap-2 text-xs font-mono text-[#D4F542] font-semibold tracking-wider hover:underline whitespace-nowrap"
                  >
                    <span>{srv.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      className="w-7 h-7 rounded-full bg-[#D4F542] text-black flex items-center justify-center font-bold text-xs group-hover/btn:translate-x-1 transition-transform"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Structure Section */}
      <section className="py-20 md:py-28 px-6 md:px-8 lg:px-14 border-t border-white/[0.08] bg-[#0E1116]/50">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
              HOW ENGAGEMENTS WORK
            </span>
            <h2 className="text-3xl sm:text-5xl font-tight font-semibold text-white tracking-tight leading-[1.05]">
              Clear commercial structure matched to your real priorities.
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-sans leading-relaxed">
              We separate ongoing search growth from one-off project builds so you never pay for work your business does not need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Model 1: Search Growth Partnership */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0B0D10] border border-[#D4F542]/35 flex flex-col justify-between gap-8 shadow-xl">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#D4F542] text-black font-mono font-bold text-xs uppercase tracking-wider">
                    FLAGSHIP MONTHLY OFFER
                  </span>
                  <span className="text-xs font-mono text-white/50">SEO · AEO · GEO</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-white">
                  Search Growth Partnership
                </h3>
                <p className="text-sm text-white/70 font-sans leading-relaxed">
                  Our recurring monthly partnership designed around your website, competition, market, and goals—bringing together traditional SEO, technical improvements, content strategy, ethical authority development, AEO, and GEO.
                </p>
                <div className="flex flex-col gap-2 pt-2 text-xs font-sans text-white/80">
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Technical SEO, keyword intent &amp; competitor gap analysis
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> On-page optimization, content planning &amp; internal linking
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> AEO &amp; GEO entity clarity, structured data &amp; consistent prompt checks
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Ethical backlink &amp; brand authority development
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Monthly search performance review &amp; strategy refinement
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-white/50 uppercase">MONTHLY PLANS</div>
                  <div className="text-lg font-tight font-bold text-white">From ₹25,000 / month</div>
                </div>
                <Link
                  href="/pricing"
                  className="px-6 py-3 rounded-full bg-[#D4F542] text-black font-tight font-semibold text-sm hover:scale-105 transition-transform whitespace-nowrap"
                >
                  View Pricing &amp; Plans
                </Link>
              </div>
            </div>

            {/* Model 2: Website & Automation Projects */}
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0B0D10] border border-white/[0.14] flex flex-col justify-between gap-8 shadow-xl">
              <div className="flex flex-col gap-5">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/[0.08] text-white/80 font-mono font-medium text-xs uppercase tracking-wider">
                    PROJECT-SCOPED WORK
                  </span>
                  <span className="text-xs font-mono text-white/50">WEB &amp; AUTOMATION</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-white">
                  Website Development &amp; AI Workflow Projects
                </h3>
                <p className="text-sm text-white/70 font-sans leading-relaxed">
                  Scoped separately as focused projects whenever a business needs a faster, clearer website to convert traffic, or practical workflow automation to route enquiries and update CRMs cleanly—with optional ongoing support.
                </p>
                <div className="flex flex-col gap-2 pt-2 text-xs font-sans text-white/80">
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Website redesigns, landing pages &amp; conversion improvements
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Search-friendly page structure &amp; Core Web Vitals tuning
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Enquiry routing, notification &amp; CRM workflow integration
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Clear handover documentation &amp; full client asset ownership
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#D4F542]">✓</span> Optional ongoing automation monitoring &amp; maintenance
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-white/50 uppercase">SCOPE MODEL</div>
                  <div className="text-lg font-tight font-bold text-white">Custom Budget by Requirements</div>
                </div>
                <Link
                  href="/pricing#custom-growth-systems"
                  className="px-6 py-3 rounded-full bg-white/[0.1] hover:bg-white text-white hover:text-black font-tight font-semibold text-sm transition-all whitespace-nowrap"
                >
                  Compare Custom Options →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work Methodology Section */}
      <ProcessSection />

      {/* Conversion Section */}
      <BookSection />
    </div>
  );
}
