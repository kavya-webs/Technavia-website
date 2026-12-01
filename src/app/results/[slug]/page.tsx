import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BookSection } from "@/components/sections/BookSection";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { CaseStudyStickySidebar } from "@/components/results/CaseStudyStickySidebar";
import { EvidenceScreenshotFrame } from "@/components/results/EvidenceScreenshotFrame";
import { CaseStudyTrustSection } from "@/components/results/CaseStudyTrustSection";
import { RESULTS, ARTICLES, FAQS } from "@/lib/data";

export function generateStaticParams() {
  return RESULTS.map((r) => ({ slug: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = RESULTS.find((r) => r.id === slug);
  if (!res) return { title: "Result Not Found" };

  const ogTitle = `${res.client}: ${res.metric} ${res.metricSub} | Technavia Technology Case Study`;
  const description = `${res.headline} Built with ${res.workflowUsed} for ${res.industry} achieving ${res.metricSub}.`;

  return {
    title: `${res.client}: ${res.metric} ${res.metricSub}`,
    description,
    alternates: {
      canonical: `https://technaviatechnology.com/results/${slug}`,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: `https://technaviatechnology.com/results/${slug}`,
      type: "article",
      images: [
        {
          url: res.previewImg.startsWith("http")
            ? res.previewImg
            : `https://technaviatechnology.com${res.previewImg}`,
          alt: `${res.client} Live Preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [
        res.previewImg.startsWith("http")
          ? res.previewImg
          : `https://technaviatechnology.com${res.previewImg}`,
      ],
    },
  };
}

const RESULT_SERVICE_MAP: Record<
  string,
  Array<{ label: string; href: string }>
> = {
  seravolve: [
    {
      label: "Explore Web Development →",
      href: "/services/web-development",
    },
    {
      label: "Explore SEO & AI Search Packages →",
      href: "/services/seo",
    },
  ],
  "cosmo-solor": [
    {
      label: "Explore SEO & AI Search Visibility →",
      href: "/services/seo",
    },
    {
      label: "Explore Web Development →",
      href: "/services/web-development",
    },
  ],
  "tg-media": [
    {
      label: "Explore Custom AI Automations →",
      href: "/services/ai-automations",
    },
    {
      label: "Explore Web Development →",
      href: "/services/web-development",
    },
  ],
};

export default async function ResultDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const res = RESULTS.find((r) => r.id === slug);

  if (!res) {
    notFound();
  }

  const serviceLinks =
    RESULT_SERVICE_MAP[res.id] || RESULT_SERVICE_MAP.seravolve;
  const otherResults = RESULTS.filter((r) => r.id !== res.id);
  const relatedArticles = ARTICLES.filter((a) =>
    res.relatedArticleSlugs.includes(a.slug)
  );
  const relatedFaqs = res.relatedFaqIndices
    .map((idx) => FAQS[idx])
    .filter(Boolean);

  return (
    <div className="flex flex-col w-full pt-[100px] bg-[#0B0D10] text-[#F8F8F5]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", item: "/" },
          { name: "Results", item: "/results" },
          { name: res.client, item: `/results/${res.id}` },
        ]}
      />
      <FaqJsonLd
        pageUrl={`https://technaviatechnology.com/results/${res.id}`}
        faqs={relatedFaqs}
      />

      {/* Hero Header */}
      <section className="py-16 md:py-24 px-6 md:px-14 border-b border-white/[0.08] max-w-[1280px] mx-auto w-full">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-white/50 mb-6 uppercase tracking-wider"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/results" className="hover:text-white transition-colors">
            Results
          </Link>
          <span>/</span>
          <Link href="/case-studies" className="hover:text-white transition-colors">
            Case Studies
          </Link>
          <span>/</span>
          <span className="text-[#D4F542]">{res.client}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="text-xs font-mono text-[#D4F542] uppercase tracking-widest font-semibold">
              CASE STUDY {res.num} / 03 · {res.packageUsed}
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-tight font-semibold text-[#F8F8F5] tracking-tight leading-[0.98] mt-3">
              Case Study: {res.client}
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-white/85 font-tight font-medium max-w-2xl leading-relaxed">
              {res.headline}
            </p>

            {/* Spec Highlights */}
            <div className="flex flex-wrap gap-2 pt-4">
              {res.highlights?.map((h, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full bg-[#14161A] border border-[#2A2F38] text-xs font-mono text-white/80"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#D4F542] hover:bg-[#e1fa6c] text-[#0B0D10] font-tight font-semibold text-sm uppercase tracking-wider transition-all shadow-[0_0_16px_rgba(212,245,66,0.3)]"
            >
              {res.ctaText}
            </a>
            <Button href="/results" variant="ghost">
              All results
            </Button>
          </div>
        </div>
      </section>

      {/* Main Sticky Scorecard + Right Proof Narrative */}
      <section className="py-16 md:py-24 px-6 md:px-14 max-w-[1280px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Sticky Scorecard (~33%) */}
          <div className="lg:col-span-4 w-full lg:sticky lg:top-24">
            <CaseStudyStickySidebar res={res} />
          </div>

          {/* Right Interleaved Narrative & Proof Screenshots (~67%) */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            {/* 1. Live Production HUD Browser Showcase */}
            <div className="rounded-3xl overflow-hidden bg-[#14161A] border border-[#2A2F38] shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#0B0D10] border-b border-[#2A2F38]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/80" />
                  <span className="ml-2 text-[11px] font-mono text-white/55 hidden sm:inline">
                    {res.badge}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 border border-white/10 text-[11px] font-mono text-white/80 max-w-[240px] truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4F542] animate-pulse shrink-0" />
                  <span className="truncate">{res.url.replace(/^https?:\/\//, "")}</span>
                </div>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1 rounded-full bg-[#D4F542] text-[#0B0D10] font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-[#e1fa6c] transition-colors"
                >
                  {res.ctaText}
                </a>
              </div>

              <div className="relative aspect-[16/9] w-full bg-black/50 overflow-hidden">
                <Image
                  src={res.previewImg}
                  alt={`${res.client} Live Production Build`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 840px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>

            {/* 2. Overview Card */}
            <article className="p-7 sm:p-9 rounded-3xl bg-[#14161A] border border-white/[0.1] flex flex-col gap-4">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D4F542]/30">
                <h2 className="text-xl sm:text-2xl font-tight font-bold uppercase tracking-wide text-[#F8F8F5]">
                  01 · Overview
                </h2>
                <span className="text-[11px] font-mono text-[#A8B0BC] uppercase tracking-wider">
                  {res.locationScope}
                </span>
              </div>
              <p className="text-sm sm:text-base text-white/80 font-sans leading-relaxed">
                {res.overview}
              </p>
            </article>

            {/* 3. Challenge Card */}
            <article className="p-7 sm:p-9 rounded-3xl bg-[#14161A] border border-white/[0.1] flex flex-col gap-5">
              <div className="pb-3 border-b border-[#D4F542]/30">
                <h2 className="text-xl sm:text-2xl font-tight font-bold uppercase tracking-wide text-[#F8F8F5]">
                  02 · The Challenge
                </h2>
              </div>
              <p className="text-sm sm:text-base text-white/80 font-sans leading-relaxed">
                {res.before}
              </p>
              <ul className="grid grid-cols-1 gap-3 pt-1">
                {res.challenges.map((c) => (
                  <li
                    key={c.label}
                    className="p-4 rounded-2xl bg-[#0B0D10]/80 border border-white/[0.07] flex items-start gap-3"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs sm:text-sm font-sans leading-relaxed">
                      <strong className="text-[#F8F8F5] font-semibold">{c.label}: </strong>
                      <span className="text-[#A8B0BC]">{c.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            {/* 4. Day-0 Baseline Screenshot Slot (White Blank Canvas Ready for Real Capture) */}
            <EvidenceScreenshotFrame slot={res.baselineScreenshot} domain={res.url} />

            {/* 5. Initial Audit Insights (Day-0 Diagnostics) */}
            <article className="p-7 sm:p-9 rounded-3xl bg-[#14161A] border border-white/[0.1] flex flex-col gap-5">
              <div className="pb-3 border-b border-[#D4F542]/30">
                <h2 className="text-xl sm:text-2xl font-tight font-bold uppercase tracking-wide text-[#F8F8F5]">
                  03 · Initial Audit Insights (Day-0 Report)
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {res.auditInsights.map((insight) => (
                  <div
                    key={insight.label}
                    className="p-4 rounded-2xl bg-[#0B0D10]/70 border border-white/[0.07] flex flex-col gap-1.5"
                  >
                    <span className="text-xs font-mono uppercase tracking-wider text-[#D4F542] font-semibold">
                      {insight.label}
                    </span>
                    <p className="text-xs sm:text-sm text-white/75 font-sans leading-relaxed">
                      {insight.detail}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* 6. Architecture & Execution Strategy */}
            <article className="p-7 sm:p-9 rounded-3xl bg-[#14161A] border border-white/[0.1] flex flex-col gap-6">
              <div className="pb-3 border-b border-[#D4F542]/30">
                <h2 className="text-xl sm:text-2xl font-tight font-bold uppercase tracking-wide text-[#F8F8F5]">
                  04 · Architecture &amp; Execution Strategy
                </h2>
              </div>

              <div className="flex flex-col gap-5">
                {res.strategyPhases.map((phase) => (
                  <div
                    key={phase.phase}
                    className="p-5 sm:p-6 rounded-2xl bg-[#0B0D10]/85 border border-white/[0.08] flex flex-col gap-4"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-[#D4F542] text-[#0B0D10] font-mono text-[11px] font-bold uppercase tracking-wider">
                        {phase.phase}
                      </span>
                      <h3 className="text-base sm:text-lg font-tight font-semibold text-[#F8F8F5]">
                        {phase.title}
                      </h3>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {phase.items.map((item) => (
                        <li
                          key={item.label}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-sans leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div>
                            <strong className="text-[#F8F8F5] font-semibold">{item.label}: </strong>
                            <span className="text-[#A8B0BC]">{item.detail}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>

            {/* 7. After / Live Outcome Screenshot Slot (White Blank Canvas Ready for Real Capture) */}
            <EvidenceScreenshotFrame slot={res.outcomeScreenshot} domain={res.url} />

            {/* 8. Results Achieved Breakdown */}
            <article className="p-7 sm:p-9 rounded-3xl bg-[#14161A] border border-[#D4F542]/30 flex flex-col gap-5 shadow-[0_0_30px_rgba(212,245,66,0.06)]">
              <div className="pb-3 border-b border-[#D4F542]/30 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl sm:text-2xl font-tight font-bold uppercase tracking-wide text-[#F8F8F5]">
                  05 · Results Achieved
                </h2>
                <span className="text-xs font-mono font-semibold text-[#D4F542]">
                  {res.metric} · {res.metricSub}
                </span>
              </div>

              <p className="text-sm sm:text-base text-white/85 font-sans leading-relaxed">
                {res.after}
              </p>

              <div className="flex flex-col gap-5 pt-1">
                {res.resultsAchieved.map((group) => (
                  <div key={group.category} className="flex flex-col gap-3">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
                      {group.category}
                    </span>
                    <div className="grid grid-cols-1 gap-2.5">
                      {group.items.map((item) => (
                        <div
                          key={item.label}
                          className="p-4 rounded-2xl bg-[#0B0D10] border border-white/[0.08] flex items-start gap-3"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#D4F542] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <div className="text-xs sm:text-sm font-sans leading-relaxed">
                            <strong className="text-[#F8F8F5] font-semibold">{item.label}: </strong>
                            <span className="text-[#A8B0BC]">{item.detail}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* 9. Client Testimonial */}
            <article className="p-7 sm:p-10 rounded-3xl bg-[#14161A] border border-white/[0.12] flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/[0.08]">
                <span className="text-xs font-mono uppercase tracking-widest text-[#D4F542] font-semibold">
                  06 · Client Testimonial
                </span>
                <span className="text-[11px] font-mono text-white/50">VERIFIED DEPLOYMENT</span>
              </div>
              <blockquote className="text-xl sm:text-3xl font-tight font-semibold text-white leading-snug">
                &ldquo;{res.quote.text}&rdquo;
              </blockquote>
              <div className="text-xs font-mono text-white/65">
                <strong className="text-white font-semibold">{res.quote.author}</strong> · {res.quote.role}
              </div>
            </article>

            {/* 10. Executive Summary + Service Stack Attribution */}
            <article className="p-7 sm:p-9 rounded-3xl bg-[#14161A] border border-white/[0.12] flex flex-col gap-6">
              <div className="pb-3 border-b border-[#D4F542]/30">
                <h2 className="text-xl sm:text-2xl font-tight font-bold uppercase tracking-wide text-[#F8F8F5]">
                  07 · Summary &amp; Stack Deployed
                </h2>
              </div>
              <p className="text-sm sm:text-base text-white/80 font-sans leading-relaxed">
                {res.summaryText}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {serviceLinks.map((srv) => (
                  <Link
                    key={srv.href}
                    href={srv.href}
                    className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-[#D4F542] border border-white/[0.12] text-xs font-mono font-semibold text-[#D4F542] hover:text-[#0B0D10] transition-colors"
                  >
                    {srv.label}
                  </Link>
                ))}
                <Link
                  href="/process"
                  className="px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.1] text-xs font-mono text-white/85 hover:text-white transition-colors"
                >
                  See Our 21-Day Build Process →
                </Link>
              </div>
            </article>

            <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.08] text-xs font-mono text-white/50 leading-relaxed">
              Client mirrors are self-hosted with permission to preserve domain privacy while letting you inspect live engineering speed and UI quality.
            </div>
          </div>
        </div>
      </section>

      {/* Post-Dossier Verification, Other Case Studies, FAQs & Related Blueprints */}
      <CaseStudyTrustSection
        otherResults={otherResults}
        faqs={relatedFaqs}
        articles={relatedArticles}
      />

      {/* Book Call Form */}
      <BookSection />
    </div>
  );
}
