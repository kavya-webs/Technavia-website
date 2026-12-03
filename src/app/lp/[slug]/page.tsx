import React, { Suspense } from "react";
import { Metadata } from "next";
import { TechnaviaLogo } from "@/components/ui/TechnaviaLogo";
import { BookForm } from "@/app/book/BookForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `Growth Partnership Overview (${slug})`,
    description:
      "Search Growth Partnerships (SEO, AEO & GEO) supported by conversion-focused websites and practical workflow automation.",
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export function generateStaticParams() {
  return [{ slug: "demo-icp" }];
}

export default async function PaidLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F8F8F5] flex flex-col justify-between selection:bg-[#D4F542] selection:text-black">
      {/* Distraction-Free Header */}
      <header className="w-full h-20 px-6 md:px-14 flex items-center justify-between border-b border-white/[0.08] bg-[#0B0D10]/90 backdrop-blur-md sticky top-0 z-30">
        <TechnaviaLogo variant="horizontal" symbolSize={28} wordmarkHeight={18} />
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-xs font-mono text-[#D4F542]">
          <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542] animate-pulse" />
          <span>SEARCH GROWTH · WEBSITES · AI</span>
        </div>
      </header>

      {/* Main Single-Funnel Content */}
      <main className="flex-1 max-w-[1100px] mx-auto w-full px-6 md:px-8 py-12 md:py-20 flex flex-col gap-16">
        {/* 1. Headline & Subhead */}
        <div className="flex flex-col gap-5 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] w-fit mx-auto">
            <span className="w-2 h-2 rounded-full bg-[#D4F542] shadow-[0_0_8px_#D4F542]" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
              TECHNAVIA TECHNOLOGY · ({slug.toUpperCase()})
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-tight font-semibold tracking-[-0.035em] text-[#F8F8F5] leading-[1.04]">
            Get found in search. Earn trust in <span className="text-[#D4F542]">AI answers</span>. Turn more visits into enquiries.
          </h1>

          <p className="text-base sm:text-lg text-white/70 font-sans leading-relaxed max-w-2xl mx-auto">
            Technavia Technology helps growing businesses strengthen Google SEO, AEO &amp; GEO clarity, website conversion, and inbound enquiry workflows—scoped honestly around your priorities.
          </p>
        </div>

        {/* 2. 3-Bullet Capability Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-[#0E1116] border border-white/[0.1] flex flex-col gap-2">
            <span className="text-xs font-mono text-[#D4F542] font-bold">01 · SEARCH GROWTH</span>
            <div className="text-xl font-tight font-bold text-white">SEO, AEO &amp; GEO</div>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              Technical health, intent-aligned content, ethical authority, and structured answers tested consistently over time.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0E1116] border border-white/[0.1] flex flex-col gap-2">
            <span className="text-xs font-mono text-[#D4F542] font-bold">02 · WEBSITES</span>
            <div className="text-xl font-tight font-bold text-white">Conversion &amp; Usability</div>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              Project-scoped websites engineered to explain your value clearly and perform smoothly on desktop and mobile.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0E1116] border border-white/[0.1] flex flex-col gap-2">
            <span className="text-xs font-mono text-[#D4F542] font-bold">03 · AUTOMATION</span>
            <div className="text-xl font-tight font-bold text-white">Lead &amp; CRM Workflows</div>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              Practical routing, notifications, and CRM syncing built around tools your business already uses.
            </p>
          </div>
        </div>

        {/* 3. Scope Overview */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0E1116] border border-[#D4F542]/30 flex flex-col gap-8 shadow-2xl">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
              CUSTOMIZED PARTNERSHIP ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-4xl font-tight font-semibold text-white">
              Focused growth support without rigid lock-in.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/85 font-sans">
            <div className="flex items-center gap-3">
              <span className="text-[#D4F542] font-bold">✓</span> Monthly SEO, AEO &amp; GEO scope tailored to competition
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#D4F542] font-bold">✓</span> Technical SEO, internal linking &amp; content strategy
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#D4F542] font-bold">✓</span> Entity alignment &amp; structured Schema.org data
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#D4F542] font-bold">✓</span> Separate Website Development &amp; Optimization when needed
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#D4F542] font-bold">✓</span> Separate AI &amp; Workflow Automation with optional support
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[#D4F542] font-bold">✓</span> Full ownership of published content, site &amp; workflows
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-black/60 border border-white/[0.1] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs font-mono text-white/80">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4F542] shadow-[0_0_10px_#D4F542]" />
              <span>
                <strong>Honest Standards:</strong> Clear priorities, realistic expectations, and monthly visibility reviews.
              </span>
            </div>
            <span className="text-[#D4F542] font-mono text-xs font-bold whitespace-nowrap hidden sm:inline">
              TRANSPARENT SCOPE
            </span>
          </div>
        </div>

        {/* 4. Single Inline Brief Form */}
        <div id="audit-form" className="flex flex-col gap-8 pt-4">
          <div className="text-center max-w-xl mx-auto flex flex-col gap-2">
            <h3 className="text-2xl sm:text-3xl font-tight font-semibold text-white">
              Discuss Your Growth Goals
            </h3>
            <p className="text-sm text-white/60 font-sans">
              Share your priorities and optional website URL. We&apos;ll review your search visibility, site experience, and recommended starting scope.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="py-12 text-center text-xs font-mono text-white/50 animate-pulse">
                INITIALIZING ENQUIRY FORM...
              </div>
            }
          >
            <BookForm />
          </Suspense>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full py-8 px-6 text-center border-t border-white/[0.08] text-xs font-mono text-white/40">
        <div>© 2026 Technavia Technology · SEARCH VISIBILITY · BETTER WEBSITES · SMARTER GROWTH SYSTEMS</div>
      </footer>
    </div>
  );
}
